// CONFIGURAZIONE AGORA — provider streaming delle dirette (Blocco 3).
//
// Stato reale (2026-12-26): l'account Agora gratuito di Ivan ESISTE e
// il progetto «Mani nel Mondo» è stato creato nella Console Agora.
// Piano Free: 10.000 minuti di diretta gratuiti al mese, nessuna carta
// inserita. L'App ID qui sotto è quello ufficiale del progetto: è un
// valore pubblico di configurazione dell'app (identifica il progetto,
// come l'apiKey di Firebase), NON è una password.
//
// PUNTO TOKEN — dichiarato onestamente: nel progetto Agora è ATTIVO
// l'App Certificate, quindi l'autenticazione è «App ID + Token»: per
// entrare in un canale serve un token valido, senza token l'accesso
// viene rifiutato da Agora. Stato dei campi qui sotto:
//   - channel: segnaposto vuoto. Vuoto significa che il nome del
//     canale viene ricavato dall'identificativo della diretta
//     («mani-live-<id>»); si può fissare un nome qui per le prove.
//   - token: segnaposto vuoto. In produzione resta vuoto: i token li
//     serve il generatore (campo sotto). Si compila solo per prove
//     manuali con un token temporaneo da Console (vale 24 ore).
//   - tokenProviderUrl: segnaposto vuoto. È l'indirizzo del
//     generatore di token lato server: il generatore È PRONTO nel
//     codice (cartella «token-server/» di questo progetto, firma
//     AccessToken2 con la libreria ufficiale Agora, credenziali solo
//     da variabili d'ambiente) ma NON è ancora pubblicato: quando
//     verrà pubblicato su un hosting gratuito, qui andrà il suo
//     indirizzo (es. https://…/token) e le dirette vere partiranno
//     per tutti. Finché entrambi i campi token restano vuoti,
//     l'adapter Agora ripiega sull'adapter locale dichiarato
//     «locale-simulato»: nessun video viene trasmesso e la diretta
//     resta dichiarata simulata in app, mai nascosta.

export const AGORA_CONFIG_PLACEHOLDER = 'DA COMPILARE';

export const AGORA_CONFIG = {
  appId: 'ad25e8bb0aff416995caeb50874d6cec',
  channel: '',
  token: '',
  tokenProviderUrl: '',
  appCertificateEnabled: true
};

// ---------------------------------------------------------------------
// CONFIGURAZIONE DI PROVA — SOLO per la prima diretta vera di prova.
//
// Token TEMPORANEO generato dalla Console Agora il 2026-12-26 per il
// canale «mani-live-prova» e lo uid 1001 (token unico RTC+RTM,
// validità circa 24 ore dalla generazione: scade il 2026-12-27).
// NON è la configurazione definitiva e NON va usata in produzione:
// quella è AGORA_CONFIG qui sopra, con i token serviti dal generatore
// (tokenProviderUrl). Questa configurazione si passa a mano a
// createAgoraStreamingProvider solo per la prova; a prova conclusa,
// o a token scaduto, questo blocco va rimosso.
export const AGORA_PROVA_UID = 1001;

export const AGORA_PROVA_CONFIG = {
  appId: AGORA_CONFIG.appId,
  channel: 'mani-live-prova',
  token: '007eJxTYHBjrg7UX31d60OP7aVvSsuf2lY8j9tlHyLxyyncPbN740wFhsQUI9NUi6Qkg8S0NBNDM0tL0+TE1CRTAwtzkxSz5NTk97v0sxsCGRm6zH6wMDEwgiGIz8+Qm5iXqZuTWZaqW1CUX5bIwMAEl2RhMDQwMAQAWUkmhQ==',
  tokenProviderUrl: '',
  appCertificateEnabled: true
};

// Spettatore della prova (videocall di verifica con Ivan spettatore):
// per entrare nel canale come spettatore serve un SECONDO token
// temporaneo, generato dalla Console Agora per un altro uid (1002),
// stesso canale «mani-live-prova». Finché il campo token resta vuoto
// l'ingresso spettatore ripiega sul locale dichiarato
// «locale-simulato» con motivo «token-mancante»: la prova lato
// spettatore parte solo con questo token compilato.
export const AGORA_PROVA_VIEWER_UID = 1002;

export const AGORA_PROVA_VIEWER_CONFIG = {
  appId: AGORA_CONFIG.appId,
  channel: 'mani-live-prova',
  token: '007eJxTYEhw7LNktmdXf31DNu6y2uSNcnOr31TeneYsbNhTMHvGzVYFhsQUI9NUi6Qkg8S0NBNDM0tL0+TE1CRTAwtzkxSz5NTkt3v0sxsCGRkefpVmYWJgBEMQn58hNzEvUzcnsyxVt6AovyyRgYEJLsnCYGhgYAQA2Oglng==',
  tokenProviderUrl: '',
  appCertificateEnabled: true
};

// Solo l'App ID è indispensabile per dire che Agora è collegato: il
// token ha il suo stato separato (agoraConfigStatus), perché con il
// certificato attivo una diretta vera parte solo con un token valido.
export const AGORA_REQUIRED_FIELDS = ['appId'];

function agoraFieldReady(value) {
  return typeof value === 'string' && value.trim() !== '' && !value.includes(AGORA_CONFIG_PLACEHOLDER);
}

export function isAgoraConfigured(config) {
  const data = config && typeof config === 'object' ? config : {};
  return AGORA_REQUIRED_FIELDS.every(field => agoraFieldReady(data[field]));
}

// Come si ottiene il token con questa configurazione:
//   'provider'     → da tokenProviderUrl (generatore in token-server/);
//   'statico'      → dal campo token (token temporaneo da Console);
//   'non-richiesto'→ certificato spento, si entra con il solo App ID;
//   'mancante'     → certificato attivo ma nessun token disponibile:
//                    le dirette vere NON possono partire e l'adapter
//                    ripiega sul locale dichiarato simulato.
export function agoraTokenMode(config) {
  const data = config && typeof config === 'object' ? config : {};
  if (agoraFieldReady(data.tokenProviderUrl)) return 'provider';
  if (agoraFieldReady(data.token)) return 'statico';
  if (data.appCertificateEnabled === false) return 'non-richiesto';
  return 'mancante';
}

export function agoraConfigStatus(config) {
  const data = config && typeof config === 'object' ? config : {};
  const missing = AGORA_REQUIRED_FIELDS.filter(field => !agoraFieldReady(data[field]));
  return { configured: missing.length === 0, missing, tokenMode: agoraTokenMode(data) };
}
