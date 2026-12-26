import { COUNTRIES, EXAMPLE_PROFILES, OCCUPATIONS, SAFETY_RULES } from './data.js';
import { addComment, blockProfile, complimentiCount, createMoment, createNavigation, deleteComment, deleteMoment, normalize, popNavigation, pushNavigation, reportContent, sanitizeState, searchItems, toggleComplimenti, toggleReaction, validateMoment, visibleProfiles } from './core.js';
import { ACCOUNT_STORAGE_KEY, createAccountService } from './account.js';
import { createDataStore } from './store.js';
import { createMediaService, createStoryService } from './media.js';
import { createAgoraStreamingProvider, createLiveService } from './live.js';
import { FIREBASE_CONFIG, isFirebaseConfigured } from './firebase-config.js';
import { createBackendServices } from './firebase.js';

const STORAGE_KEY = 'mani-nel-mondo-v1';
const defaultState = { moments: [], reactedIds: [], comments: {}, reports: [], blockedIds: [], profile: {} };
let state = loadState();
let catalogMode = 'people';
let reportTarget = null;
let videoObjectUrl = null;
let currentView = 'feed';
let navigationStack = createNavigation('feed');
let applyingHistory = false;

const $ = selector => document.querySelector(selector);
const escapeHtml = value => String(value ?? '').replace(/[&<>'"]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]));

// Servizi della versione definitiva: account, archivio dati unico,
// video, storie e dirette. Si parte con gli adapter locali (sincroni);
// se il backend cloud si attiva, i riferimenti qui sotto vengono
// sostituiti con i servizi cloud (asincroni) appena sono pronti. Le
// schermate attendono sempre i servizi con await: con gli adapter
// locali il risultato non cambia, con Firestore le risposte arrivano
// dalla rete e vanno aspettate.
const localDataStore = createDataStore();
let accountService = createAccountService();
let mediaService = createMediaService(localDataStore);
let storyService = createStoryService(localDataStore);
let liveService = createLiveService(localDataStore, createAgoraStreamingProvider());

// Innesto cloud (Firebase): progetto «mani-nel-mondo» con Auth e
// Firestore attivi e configurazione vera in firebase-config.js. Se
// l'SDK si carica e il progetto risponde, i servizi locali vengono
// sostituiti da quelli cloud e le schermate si aggiornano; in ogni
// altro caso (rete assente, SDK non caricato) restano gli adapter
// locali e l'app funziona come oggi, solo sul dispositivo.
let cloudBackend = null;
if (isFirebaseConfigured(FIREBASE_CONFIG)) {
  createBackendServices({ config: FIREBASE_CONFIG })
    .then(backend => {
      cloudBackend = backend;
      if (backend && backend.mode === 'firebase') {
        accountService = backend.accountService;
        mediaService = backend.mediaService;
        storyService = backend.storyService;
        liveService = backend.liveService;
        renderAll();
      }
    })
    .catch(() => { cloudBackend = null; });
}
let selectedVideoFile = null;
let selectedStoryFile = null;
let selectedStoryDuration = null;
let activeStoryId = null;
const storyObjectUrls = new Map();

function currentAccountId() { return accountService.currentUser()?.id || 'locale'; }
function currentDisplayName() {
  const user = accountService.currentUser();
  return user?.name || state.profile?.name || 'Io';
}
function currentOccupation() {
  const user = accountService.currentUser();
  return user?.occupation || state.profile?.occupation || '';
}
function currentCountry() {
  const user = accountService.currentUser();
  return user?.country || state.profile?.country || '';
}

function loadState() {
  try { return sanitizeState(JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')); }
  catch { return sanitizeState(defaultState); }
}
function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
function toast(message) {
  const el = $('#toast'); el.textContent = message; el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2600);
}
function allMoments() {
  return [...state.moments, ...visibleProfiles(EXAMPLE_PROFILES, state).map(p => ({...p, title:p.story, localOnly:false}))]
    .sort((a,b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
}


function currentNavigationEntry() {
  return navigationStack[navigationStack.length - 1] || { view: 'feed', catalogMode: 'people', modal: null };
}

function updateBackButton() {
  const button = $('#back-button');
  if (!button) return;
  const canGoBack = navigationStack.length > 1 || $('#report-dialog')?.open;
  button.disabled = !canGoBack;
  button.setAttribute('aria-disabled', String(!canGoBack));
}

function applyNavigationEntry(entry) {
  currentView = entry.view || 'feed';
  catalogMode = entry.catalogMode || 'people';
  document.querySelectorAll('.bottom-nav button').forEach(btn => btn.classList.toggle('selected', btn.dataset.view === currentView));
  document.querySelectorAll('.view').forEach(view => view.classList.toggle('active', view.id === `view-${currentView}`));
  document.querySelectorAll('[data-catalog]').forEach(btn => btn.classList.toggle('selected', btn.dataset.catalog === catalogMode));
  const dialog = $('#report-dialog');
  if (entry.modal === 'report' && !dialog.open) dialog.showModal();
  if (!entry.modal && dialog.open) dialog.close();
  if (currentView === 'people') renderCatalog();
  updateBackButton();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function navigateTo(entry, { replace = false } = {}) {
  const nextEntry = {
    view: entry.view || currentView,
    catalogMode: entry.catalogMode || catalogMode,
    modal: entry.modal || null
  };
  if (replace) {
    navigationStack = [...navigationStack.slice(0, -1), nextEntry];
    history.replaceState({ maniNavigation: true, depth: navigationStack.length - 1, entry: nextEntry }, '', `#${nextEntry.view}`);
  } else {
    const before = navigationStack.length;
    navigationStack = pushNavigation(navigationStack, nextEntry);
    if (navigationStack.length > before) {
      history.pushState({ maniNavigation: true, depth: navigationStack.length - 1, entry: nextEntry }, '', `#${nextEntry.view}`);
    }
  }
  applyNavigationEntry(nextEntry);
}

function goBackInternal() {
  const dialog = $('#report-dialog');
  if (dialog.open && currentNavigationEntry().modal !== 'report') {
    dialog.close();
    updateBackButton();
    return true;
  }
  if (navigationStack.length <= 1) return false;
  applyingHistory = true;
  history.back();
  return true;
}

window.__maniHandleAndroidBack = () => goBackInternal();

window.addEventListener('popstate', event => {
  const result = popNavigation(navigationStack);
  navigationStack = result.stack;
  const entry = event.state?.maniNavigation && event.state.entry ? event.state.entry : result.entry;
  // Keep the internal stack aligned with the browser/Android history entry.
  if (event.state?.maniNavigation && Number.isInteger(event.state.depth)) {
    navigationStack = navigationStack.slice(0, event.state.depth + 1);
    if (navigationStack.length === event.state.depth) navigationStack.push(entry);
    else navigationStack[event.state.depth] = entry;
  }
  applyingHistory = false;
  applyNavigationEntry(entry);
});

function renderStats() {
  $('#stats').innerHTML = [
    `${OCCUPATIONS.length} mestieri in catalogo`,
    `${COUNTRIES.length} Paesi e territori`,
    'Altro mestiere sempre possibile',
    'Video reali solo dopo backend e moderazione'
  ].map(x => `<span>${escapeHtml(x)}</span>`).join('');
}

async function renderFeed() {
  const query = $('#feed-search').value;
  const moments = searchItems(allMoments(), query, ['name','occupation','country','city','scene','emotion','title','story']);
  const videos = await mediaService.listVideos();
  $('#feed').innerHTML = moments.length ? moments.map(moment => {
    const reacted = state.reactedIds.includes(moment.id);
    const count = Number(moment.reactions || 0) + (reacted ? 1 : 0);
    const complimenti = complimentiCount(moment, state);
    const complimented = (state.complimentiIds || []).includes(moment.id);
    const comments = state.comments[moment.id] || [];
    const videoRecord = moment.videoId ? videos.find(v => v.id === moment.videoId) || null : null;
    const videoUrl = videoRecord ? mediaService.playbackUrl(videoRecord) : null;
    return `<article class="moment reel">
      <div class="reel-media">
        ${videoUrl
          ? `<video controls playsinline preload="metadata" src="${escapeHtml(videoUrl)}"></video><span class="simulated">Video locale</span>`
          : `<div class="video-sim">
        ${moment.simulated ? '<span class="simulated">Profilo e video simulati</span>' : '<span class="simulated">Momento locale</span>'}
        <button class="play" data-play="${escapeHtml(moment.id)}" aria-label="Anteprima momento">▶</button>
        <div><h3>${escapeHtml(moment.title || moment.story)}</h3><p>${escapeHtml(moment.scene)} · ${escapeHtml(moment.emotion)}</p></div>
      </div>`}
        <div class="reel-caption">
          <strong>${escapeHtml(moment.name)} · ${escapeHtml(moment.occupation)}</strong>
          <p>${escapeHtml(moment.title || moment.story)}</p>
        </div>
        <div class="reel-rail">
          <button class="rail-complimenti ${complimented ? 'given' : ''}" data-complimenti="${escapeHtml(moment.id)}" aria-label="Fai i complimenti">👏<span>Complimenti</span><strong>${complimenti}</strong></button>
          <button data-react="${escapeHtml(moment.id)}">${reacted ? '❤️' : '🤍'}<span>Mi emoziona</span><strong>${count}</strong></button>
          <button data-share="${escapeHtml(moment.id)}">↗️<span>Condividi</span></button>
        </div>
      </div>
      <h3>${escapeHtml(moment.name)} · ${escapeHtml(moment.occupation)}</h3>
      <p>${escapeHtml(moment.story)}</p>
      <div class="meta"><span>${escapeHtml(moment.country)}</span>${moment.city ? `<span>${escapeHtml(moment.city)}</span>` : ''}<span>${escapeHtml(moment.emotion)}</span></div>
      <div class="actions">
        <button data-report="${escapeHtml(moment.id)}">Segnala</button>
        ${moment.simulated ? `<button data-block="${escapeHtml(moment.id)}">Blocca profilo</button>` : `<button data-delete-moment="${escapeHtml(moment.id)}">Elimina momento</button>`}
      </div>
      <div class="comments">
        <strong>Commenti locali</strong>
        ${comments.map(c => `<p class="comment">${escapeHtml(c.text)} <button type="button" data-delete-comment="${escapeHtml(c.id)}" data-moment-id="${escapeHtml(moment.id)}" aria-label="Elimina commento">Elimina</button></p>`).join('') || '<p class="muted">Nessun commento locale.</p>'}
        <form class="comment-form" data-comment-form="${escapeHtml(moment.id)}">
          <input name="comment" maxlength="280" placeholder="Scrivi un commento gentile" aria-label="Commento">
          <button class="secondary" type="submit">Invia</button>
        </form>
      </div>
    </article>`;
  }).join('') : '<div class="card">Nessun momento trovato. Prova un altro mestiere o Paese.</div>';

  document.querySelectorAll('[data-play]').forEach(btn => btn.addEventListener('click', () => toast('Anteprima simulata: i video reali richiedono backend, storage e moderazione.')));
  document.querySelectorAll('[data-react]').forEach(btn => btn.addEventListener('click', () => { state = toggleReaction(state, btn.dataset.react); saveState(); renderFeed(); }));
  document.querySelectorAll('[data-complimenti]').forEach(btn => btn.addEventListener('click', () => {
    const wasGiven = (state.complimentiIds || []).includes(btn.dataset.complimenti);
    state = toggleComplimenti(state, btn.dataset.complimenti); saveState(); renderFeed();
    toast(wasGiven ? 'Complimenti rimossi.' : '👏 Complimenti inviati!');
  }));
  document.querySelectorAll('[data-share]').forEach(btn => btn.addEventListener('click', async () => {
    const moment = allMoments().find(m => m.id === btn.dataset.share);
    const text = moment ? `${moment.name} · ${moment.occupation}: ${moment.title || moment.story} — Mani nel Mondo` : 'Mani nel Mondo';
    if (navigator.share) { try { await navigator.share({ title: 'Mani nel Mondo', text }); } catch { /* condivisione annullata */ } }
    else if (navigator.clipboard) { await navigator.clipboard.writeText(text).catch(() => {}); toast('Testo del momento copiato: incollalo dove vuoi.'); }
    else toast('Condivisione non disponibile su questo dispositivo.');
  }));
  document.querySelectorAll('[data-block]').forEach(btn => btn.addEventListener('click', () => { state = blockProfile(state, btn.dataset.block); saveState(); renderAll(); toast('Profilo demo bloccato su questo dispositivo.'); }));
  document.querySelectorAll('[data-report]').forEach(btn => btn.addEventListener('click', () => { reportTarget = btn.dataset.report; navigateTo({ view: currentView, catalogMode, modal: 'report' }); }));
  document.querySelectorAll('[data-comment-form]').forEach(form => form.addEventListener('submit', event => {
    event.preventDefault();
    const text = String(new FormData(form).get('comment') || '').trim();
    if (!text) { toast('Scrivi prima un commento.'); return; }
    state = addComment(state, form.dataset.commentForm, text);
    saveState(); renderFeed(); toast('Commento salvato localmente.');
  }));
  document.querySelectorAll('[data-delete-moment]').forEach(btn => btn.addEventListener('click', () => {
    if (!confirm('Eliminare questo momento locale?')) return;
    state = deleteMoment(state, btn.dataset.deleteMoment); saveState(); renderAll(); toast('Momento locale eliminato.');
  }));
  document.querySelectorAll('[data-delete-comment]').forEach(btn => btn.addEventListener('click', () => {
    state = deleteComment(state, btn.dataset.momentId, btn.dataset.deleteComment); saveState(); renderFeed(); toast('Commento eliminato.');
  }));
}

async function renderCatalog() {
  const query = $('#people-search').value;
  let html = '';
  if (catalogMode === 'people') {
    const people = searchItems(visibleProfiles(EXAMPLE_PROFILES, state), query, ['name','occupation','country','city','scene','emotion']);
    const me = currentAccountId();
    const followStates = new Map();
    for (const p of people) followStates.set(p.id, await liveService.isFollowing(me, p.id));
    html = people.map(p => `<div class="catalog-item"><strong>${escapeHtml(p.name)} · ${escapeHtml(p.occupation)}</strong><span>${escapeHtml(p.city)}, ${escapeHtml(p.country)} · profilo simulato</span><p>${escapeHtml(p.story)}</p><button data-follow="${escapeHtml(p.id)}">${followStates.get(p.id) ? '✓ Seguito · ricevi le notifiche dirette' : 'Segui · avvisami quando va in diretta'}</button> <button data-block="${escapeHtml(p.id)}">Blocca</button></div>`).join('');
  } else if (catalogMode === 'occupations') {
    const occupations = searchItems(OCCUPATIONS, query, ['name','category']);
    html = occupations.map(o => `<div class="catalog-item"><strong>${escapeHtml(o.name)}</strong><span>${escapeHtml(o.category)}</span></div>`).join('')
      + '<div class="catalog-item"><strong>Altro mestiere</strong><span>Scrivi qualsiasi professione del mondo, anche nuova o locale.</span></div>';
  } else {
    const countries = searchItems(COUNTRIES, query, ['name','code']);
    html = countries.map(c => `<div class="catalog-item"><strong>${escapeHtml(c.name)}</strong><span>Codice ${escapeHtml(c.code)}</span></div>`).join('');
  }
  $('#catalog').innerHTML = html || '<div class="card">Nessun risultato.</div>';
  document.querySelectorAll('#catalog [data-block]').forEach(btn => btn.addEventListener('click', () => { state = blockProfile(state, btn.dataset.block); saveState(); renderAll(); }));
  document.querySelectorAll('#catalog [data-follow]').forEach(btn => btn.addEventListener('click', async () => {
    const me = currentAccountId();
    if (await liveService.isFollowing(me, btn.dataset.follow)) { await liveService.unfollowColleague(me, btn.dataset.follow); toast('Non segui più questo collega.'); }
    else { await liveService.followColleague(me, btn.dataset.follow); toast('Collega seguito: ti avviso quando va in diretta.'); }
    renderCatalog();
  }));
}

function renderProfile() {
  const form = $('#profile-form');
  for (const [key, value] of Object.entries(state.profile || {})) if (form.elements[key]) form.elements[key].value = value;
  $('#report-count').textContent = state.reports.length;
  $('#blocked-count').textContent = state.blockedIds.length;
}

function simulatedStories() {
  // Storie di esempio dai profili simulati: dichiarate, con scadenza
  // sempre nelle prossime ore e visualizzazioni di esempio.
  return visibleProfiles(EXAMPLE_PROFILES, state).slice(0, 8).map((p, index) => ({
    id: `sim-story-${p.id}`,
    ownerId: p.id,
    ownerName: p.name,
    occupation: p.occupation,
    mediaType: 'video',
    caption: p.story,
    simulated: true,
    views: Array.from({ length: (Number(p.reactions || 0) % 40) + index + 3 }, (_, i) => `sim-${i}`)
  }));
}

async function renderStories() {
  const strip = $('#stories-strip');
  if (!strip) return;
  const mine = (await storyService.listActiveStories()).map(s => ({ ...s, simulated: false }));
  const stories = [...mine, ...simulatedStories()];
  const initials = name => String(name || '?').trim().split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
  strip.innerHTML = `
    <button class="story-ring mine" data-story-new="1" aria-label="Crea la tua storia">
      <span class="story-avatar add">＋</span><span class="story-name">La tua storia</span>
    </button>
    ${stories.map(s => `
    <button class="story-ring ${activeStoryId === s.id ? 'active' : ''}" data-story-open="${escapeHtml(s.id)}" aria-label="Storia di ${escapeHtml(s.ownerName)}">
      <span class="story-avatar">${escapeHtml(initials(s.ownerName))}</span>
      <span class="story-name">${escapeHtml(s.ownerName)}${s.simulated ? ' · sim.' : ''}</span>
    </button>`).join('')}
    <div id="story-viewer" class="story-viewer" hidden></div>`;
  strip.querySelector('[data-story-new]').addEventListener('click', () => navigateTo({ view: 'create', catalogMode, modal: null }));
  strip.querySelectorAll('[data-story-open]').forEach(btn => btn.addEventListener('click', () => openStory(btn.dataset.storyOpen, [...mine, ...simulatedStories()])));
}

async function openStory(storyId, stories) {
  const story = stories.find(s => s.id === storyId);
  const viewer = $('#story-viewer');
  if (!story || !viewer) return;
  activeStoryId = storyId;
  let viewCount;
  if (story.simulated) {
    viewCount = story.views.length;
  } else {
    const result = await storyService.viewStory(storyId, currentAccountId());
    viewCount = result.ok ? result.viewCount : storyService.storyViewCount(story);
  }
  const url = story.simulated ? null : storyService.storyUrl(story);
  const expires = story.expiresAt ? new Date(story.expiresAt) : null;
  viewer.hidden = false;
  viewer.innerHTML = `
    ${url
      ? (story.mediaType === 'foto'
        ? `<img src="${escapeHtml(url)}" alt="Foto della storia di ${escapeHtml(story.ownerName)}">`
        : `<video controls autoplay playsinline src="${escapeHtml(url)}"></video>`)
      : `<div class="video-sim story-sim"><span class="simulated">${story.simulated ? 'Storia simulata' : 'Anteprima non disponibile in questa sessione'}</span><div><h3>${escapeHtml(story.caption || '')}</h3></div></div>`}
    <div class="story-meta">
      <strong>${escapeHtml(story.ownerName)} · ${escapeHtml(story.occupation || '')}</strong>
      <span>👁 ${viewCount} visualizzazioni${expires ? ` · sparisce alle ${expires.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })} del ${expires.toLocaleDateString('it-IT')}` : ''}</span>
      ${story.caption ? `<p>${escapeHtml(story.caption)}</p>` : ''}
      <button class="secondary" data-story-close="1">Chiudi storia</button>
      ${story.simulated ? '' : `<button class="secondary" data-story-delete="${escapeHtml(story.id)}">Elimina storia</button>`}
    </div>`;
  viewer.querySelector('[data-story-close]').addEventListener('click', () => { activeStoryId = null; renderStories(); });
  viewer.querySelector('[data-story-delete]')?.addEventListener('click', async () => {
    await storyService.removeStory(storyId); activeStoryId = null; renderStories(); toast('Storia eliminata.');
  });
  renderStoriesSelection(storyId);
}

function renderStoriesSelection(storyId) {
  document.querySelectorAll('#stories-strip [data-story-open]').forEach(btn => btn.classList.toggle('active', btn.dataset.storyOpen === storyId));
}

function renderAccount() {
  const area = $('#account-area');
  if (!area) return;
  if (area.contains(document.activeElement) && document.activeElement.tagName === 'INPUT') return;
  const user = accountService.currentUser();
  if (!user) {
    area.innerHTML = `
      <p class="muted">Non hai ancora un account su questo dispositivo. Crealo per avere il tuo profilo: è la fondamenta della versione definitiva.</p>
      <div class="actions">
        <button class="primary" type="button" id="account-go-login">Accedi</button>
        <button class="secondary" type="button" id="account-go-register">Crea account</button>
      </div>`;
    $('#account-go-login').addEventListener('click', () => navigateTo({ view: 'login', catalogMode, modal: null }));
    $('#account-go-register').addEventListener('click', () => navigateTo({ view: 'register', catalogMode, modal: null }));
    return;
  }
  area.innerHTML = `
    <p><strong>${escapeHtml(user.name)}</strong> · ${escapeHtml(user.email)}<br>
    <span class="muted">${escapeHtml(user.occupation)} · ${escapeHtml(user.country)} · ${cloudBackend && cloudBackend.mode === 'firebase' ? 'account cloud Mani nel Mondo' : 'account locale su questo dispositivo'}</span></p>
    <form id="account-profile-form" class="form">
      <label>Nome visualizzato <input name="name" maxlength="60" value="${escapeHtml(user.name)}"></label>
      <label>Mestiere <input name="occupation" list="occupation-list" maxlength="80" value="${escapeHtml(user.occupation)}"></label>
      <label>Paese <input name="country" list="country-list" value="${escapeHtml(user.country)}"></label>
      <label>Presentazione <textarea name="bio" rows="3" maxlength="280">${escapeHtml(user.bio || '')}</textarea></label>
      <p id="account-error" class="error" role="alert"></p>
      <button class="primary" type="submit">Salva profilo account</button>
    </form>
    <div class="actions">
      <button class="secondary" type="button" id="account-logout">Esci dall’account</button>
      <button class="danger-button" type="button" id="account-delete">Cancella account</button>
    </div>`;
  $('#account-profile-form').addEventListener('submit', async event => {
    event.preventDefault();
    const patch = Object.fromEntries(new FormData(event.currentTarget));
    const result = await accountService.updateProfile(patch);
    $('#account-error').textContent = result.errors.join(' ');
    if (!result.ok) return;
    state.profile = { ...state.profile, name: result.user.name, occupation: result.user.occupation, country: result.user.country };
    saveState(); renderAll(); toast('Profilo account salvato.');
  });
  $('#account-logout').addEventListener('click', async () => { await accountService.logout(); renderAll(); toast('Sei uscito dall’account.'); });
  $('#account-delete').addEventListener('click', async () => {
    const cloud = cloudBackend && cloudBackend.mode === 'firebase';
    if (!confirm(cloud ? 'Cancellare il tuo account cloud Mani nel Mondo? Non si può annullare.' : 'Cancellare il tuo account locale da questo dispositivo?')) return;
    await accountService.deleteAccount(); renderAll(); toast(cloud ? 'Account cloud cancellato.' : 'Account locale cancellato.');
  });
}

async function renderNotifications() {
  const list = $('#notifications-list');
  if (!list) return;
  const me = currentAccountId();
  const notifications = await liveService.listNotifications(me);
  const unread = await liveService.unreadNotificationCount(me);
  const badge = $('#notification-badge');
  if (badge) { badge.hidden = unread === 0; badge.textContent = `${unread} nuove`; }
  list.innerHTML = notifications.length ? `
    ${notifications.map(n => `<p class="comment ${n.read ? '' : 'unread'}">${n.type === 'collega-in-diretta' ? '🔴 ' : ''}${escapeHtml(n.text)} <span class="muted">${new Date(n.createdAt).toLocaleString('it-IT')}</span></p>`).join('')}
    ${unread ? '<button class="secondary" type="button" id="notifications-read-all">Segna tutte come lette</button>' : ''}`
    : '<p class="muted">Nessuna notifica. Quando un collega che segui va in diretta, la trovi qui.</p>';
  list.querySelector('#notifications-read-all')?.addEventListener('click', async () => { await liveService.markAllNotificationsRead(me); renderNotifications(); });
}

async function renderLive() {
  const panel = $('#live-panel');
  if (!panel) return;
  const me = currentAccountId();
  const followers = (await liveService.listFollowers(me)).length;
  const active = await liveService.listLives('in-diretta');
  const mine = active.find(l => l.hostId === me) || active[0];
  if (!mine) {
    panel.innerHTML = `<div class="card"><p class="muted">Nessuna diretta in corso. I tuoi seguaci su questo dispositivo: <strong>${followers}</strong>. Quando vai in diretta, ricevono la notifica «collega in diretta».</p></div>`;
    return;
  }
  const comments = await liveService.listLiveComments(mine.id);
  panel.innerHTML = `
    <div class="card">
      <p><span class="live-badge">🔴 IN DIRETTA (simulata)</span></p>
      <h3>${escapeHtml(mine.title)}</h3>
      <p class="muted">${escapeHtml(mine.hostName)} · ${escapeHtml(mine.occupation)} · ${escapeHtml(mine.country)} · iniziata alle ${new Date(mine.startedAt).toLocaleTimeString('it-IT')}</p>
      <div class="comments">
        <strong>Commenti della diretta</strong>
        ${comments.map(c => `<p class="comment"><strong>${escapeHtml(c.authorName || 'Collega')}:</strong> ${escapeHtml(c.text)}</p>`).join('') || '<p class="muted">Nessun commento ancora.</p>'}
        <form class="comment-form" id="live-comment-form">
          <input name="comment" maxlength="1000" placeholder="Scrivi un commento alla diretta" aria-label="Commento alla diretta">
          <button class="secondary" type="submit">Invia</button>
        </form>
      </div>
      <div class="actions"><button class="danger-button" type="button" id="live-end">Termina diretta</button></div>
    </div>`;
  panel.querySelector('#live-comment-form').addEventListener('submit', async event => {
    event.preventDefault();
    const text = String(new FormData(event.currentTarget).get('comment') || '').trim();
    if (!text) return;
    const result = await liveService.addLiveComment(mine.id, { fromId: me, authorName: currentDisplayName(), text });
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    renderLive();
  });
  panel.querySelector('#live-end').addEventListener('click', async () => {
    await liveService.endLive(mine.id);
    renderLive(); toast('Diretta conclusa.');
  });
}

async function renderAll() {
  // Ogni schermata si aggiorna per conto suo: se una chiamata al
  // backend cloud fallisce (rete assente), le altre si aggiornano lo
  // stesso e l'app non si blocca.
  const steps = [renderStats, renderStories, renderFeed, renderCatalog, renderProfile, renderAccount, renderNotifications, renderLive];
  for (const step of steps) {
    try { await step(); } catch (error) { console.warn('Aggiornamento schermata non riuscito:', error); }
  }
}

function fillDatalists() {
  $('#occupation-list').innerHTML = OCCUPATIONS.map(o => `<option value="${escapeHtml(o.name)}">${escapeHtml(o.category)}</option>`).join('');
  $('#country-list').innerHTML = COUNTRIES.map(c => `<option value="${escapeHtml(c.name)}">${escapeHtml(c.code)}</option>`).join('');
  $('#safety-rules').innerHTML = SAFETY_RULES.map(rule => `<li>${escapeHtml(rule)}</li>`).join('');
}

document.querySelectorAll('.bottom-nav button').forEach(btn => btn.addEventListener('click', () => {
  if (btn.dataset.view === currentView && !$('#report-dialog').open) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  navigateTo({ view: btn.dataset.view, catalogMode, modal: null });
}));
document.querySelectorAll('[data-catalog]').forEach(btn => btn.addEventListener('click', () => {
  if (btn.dataset.catalog === catalogMode) return;
  navigateTo({ view: 'people', catalogMode: btn.dataset.catalog, modal: null });
}));
$('#back-button').addEventListener('click', () => { goBackInternal(); });
$('#report-cancel').addEventListener('click', () => { goBackInternal(); });
$('#report-dialog').addEventListener('cancel', event => {
  event.preventDefault();
  goBackInternal();
});
$('#report-dialog').addEventListener('click', event => {
  if (event.target === event.currentTarget) goBackInternal();
});
$('#feed-search').addEventListener('input', renderFeed);
$('#people-search').addEventListener('input', renderCatalog);

$('#video-input').addEventListener('change', event => {
  const file = event.target.files?.[0];
  selectedVideoFile = file || null;
  const preview = $('#video-preview');
  if (videoObjectUrl) URL.revokeObjectURL(videoObjectUrl);
  videoObjectUrl = null;
  preview.removeAttribute('src'); preview.load();
  if (!file) { preview.hidden = true; return; }
  if (!file.type.startsWith('video/')) {
    event.target.value = ''; preview.hidden = true;
    toast('Scegli un file video valido.'); return;
  }
  if (file.size > 200 * 1024 * 1024) {
    event.target.value = ''; preview.hidden = true;
    toast('Video troppo grande per l’anteprima locale: massimo 200 MB.'); return;
  }
  videoObjectUrl = URL.createObjectURL(file);
  preview.src = videoObjectUrl;
  preview.hidden = false;
  toast('Video in anteprima locale: non è stato caricato online.');
});

$('#moment-form').addEventListener('submit', async event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget));
  const occupation = String(data.otherOccupation || data.occupation || '').trim();
  const country = COUNTRIES.find(c => normalize(c.name) === normalize(data.country));
  const input = {...data, occupation, country: country?.name || data.country, countryCode: country?.code || '', rulesAccepted: data.rulesAccepted === 'on'};
  const errors = validateMoment(input);
  $('#form-error').textContent = errors.join(' ');
  if (errors.length) return;
  const moment = createMoment(input);
  if (selectedVideoFile && videoObjectUrl) {
    const registered = await mediaService.registerVideo(
      { title: input.title, ownerId: currentAccountId(), ownerName: input.name, occupation, country: input.country },
      { type: selectedVideoFile.type, size: selectedVideoFile.size }
    );
    if (registered.ok) {
      await mediaService.attachLocalBlob(registered.item.id, videoObjectUrl);
      moment.videoId = registered.item.id;
      videoObjectUrl = null; // l'URL passa al player del feed: non revocarlo
    }
  }
  selectedVideoFile = null;
  state.moments = [moment, ...state.moments];
  saveState(); event.currentTarget.reset(); $('#video-preview').hidden = true; if (videoObjectUrl) URL.revokeObjectURL(videoObjectUrl); videoObjectUrl = null; renderAll();
  navigateTo({ view: 'feed', catalogMode, modal: null });
  toast('Momento salvato localmente. Non è ancora pubblicato online.');
});

$('#profile-form').addEventListener('submit', event => {
  event.preventDefault();
  state.profile = Object.fromEntries(new FormData(event.currentTarget));
  saveState(); toast('Scheda salvata localmente.');
});
$('#unblock-all').addEventListener('click', () => { state.blockedIds = []; saveState(); renderAll(); toast('Profili demo sbloccati.'); });
$('#delete-local').addEventListener('click', async () => {
  if (!confirm('Cancellare tutti i dati locali di Mani nel Mondo su questo dispositivo?')) return;
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(ACCOUNT_STORAGE_KEY);
  // Cancella solo l'archivio LOCALE di questo dispositivo: i dati del
  // backend cloud non si toccano da questo pulsante.
  await localDataStore.clearAll();
  state = sanitizeState(defaultState);
  $('#moment-form').reset(); $('#profile-form').reset(); $('#feed-search').value = ''; $('#people-search').value = '';
  const preview = $('#video-preview'); preview.hidden = true; preview.removeAttribute('src'); preview.load();
  if (videoObjectUrl) URL.revokeObjectURL(videoObjectUrl); videoObjectUrl = null;
  renderAll(); toast('Dati locali cancellati.');
});
$('#report-submit').addEventListener('click', event => {
  event.preventDefault();
  state = reportContent(state, reportTarget, $('#report-reason').value);
  saveState(); renderProfile(); goBackInternal();
  toast('Segnalazione salvata localmente. Nel lancio reale dovrà arrivare alla moderazione.');
});

$('#go-register')?.addEventListener('click', () => navigateTo({ view: 'register', catalogMode, modal: null }));
$('#go-login')?.addEventListener('click', () => navigateTo({ view: 'login', catalogMode, modal: null }));

$('#login-form').addEventListener('submit', async event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget));
  const result = await accountService.login(data);
  $('#login-error').textContent = result.errors.join(' ');
  if (!result.ok) return;
  event.currentTarget.reset();
  state.profile = { ...state.profile, name: result.user.name, occupation: result.user.occupation, country: result.user.country };
  saveState(); renderAll();
  navigateTo({ view: 'profile', catalogMode, modal: null });
  toast(`Bentornato, ${result.user.name}!`);
});

$('#register-form').addEventListener('submit', async event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget));
  const country = COUNTRIES.find(c => normalize(c.name) === normalize(data.country));
  const result = await accountService.register({ ...data, country: country?.name || data.country });
  $('#register-error').textContent = result.errors.join(' ');
  if (!result.ok) return;
  event.currentTarget.reset();
  state.profile = { ...state.profile, name: result.user.name, occupation: result.user.occupation, country: result.user.country };
  saveState(); renderAll();
  navigateTo({ view: 'profile', catalogMode, modal: null });
  toast(`Account creato: benvenuto, ${result.user.name}!`);
});

$('#live-form').addEventListener('submit', async event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget));
  const result = await liveService.startLive({
    title: data.title,
    hostId: currentAccountId(),
    hostName: currentDisplayName(),
    occupation: currentOccupation(),
    country: currentCountry()
  });
  $('#live-error').textContent = result.errors.join(' ');
  if (!result.ok) return;
  event.currentTarget.reset();
  renderLive();
  toast(result.notificationsSent
    ? `Diretta avviata (simulata): notifica inviata a ${result.notificationsSent} seguaci.`
    : 'Diretta avviata (simulata). Nessun seguace da avvisare su questo dispositivo.');
});

$('#story-file').addEventListener('change', event => {
  const file = event.target.files?.[0] || null;
  selectedStoryFile = file;
  selectedStoryDuration = null;
  const img = $('#story-preview-img');
  const vid = $('#story-preview-video');
  img.hidden = true; vid.hidden = true;
  if (storyObjectUrls.has('pending')) URL.revokeObjectURL(storyObjectUrls.get('pending'));
  storyObjectUrls.delete('pending');
  if (!file) return;
  const url = URL.createObjectURL(file);
  storyObjectUrls.set('pending', url);
  if (file.type.startsWith('image/')) { img.src = url; img.hidden = false; }
  else if (file.type.startsWith('video/')) {
    vid.src = url; vid.hidden = false;
    vid.onloadedmetadata = () => { selectedStoryDuration = vid.duration; };
  }
});

$('#story-form').addEventListener('submit', async event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget));
  if (!selectedStoryFile) { $('#story-error').textContent = 'Scegli prima una foto o un video breve.'; return; }
  const mediaType = selectedStoryFile.type.startsWith('image/') ? 'foto' : 'video';
  const result = await storyService.createStory(
    { ownerId: currentAccountId(), ownerName: currentDisplayName(), occupation: currentOccupation(), country: currentCountry(), mediaType, caption: data.caption },
    { type: selectedStoryFile.type, size: selectedStoryFile.size, durationSec: selectedStoryDuration ?? undefined }
  );
  $('#story-error').textContent = result.errors.join(' ');
  if (!result.ok) return;
  const url = storyObjectUrls.get('pending');
  if (url) { await storyService.attachLocalBlob(result.item.id, url); storyObjectUrls.delete('pending'); }
  selectedStoryFile = null; selectedStoryDuration = null;
  event.currentTarget.reset();
  $('#story-preview-img').hidden = true; $('#story-preview-video').hidden = true;
  renderAll();
  navigateTo({ view: 'feed', catalogMode, modal: null });
  toast('Storia pubblicata: sparirà tra 24 ore.');
});

fillDatalists();
history.replaceState({ maniNavigation: true, depth: 0, entry: currentNavigationEntry() }, '', '#feed');
renderAll();
applyNavigationEntry(currentNavigationEntry());
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
