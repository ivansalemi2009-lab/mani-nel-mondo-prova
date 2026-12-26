'use strict';
(() => {
const OCCUPATION_CATEGORIES = {
  'Industria e artigianato': ['Magazziniere','Metalmeccanico','Saldatore','Meccanico','Elettricista','Idraulico','Carpentiere','Muratore','Falegname','Tornitore','Fresatore','Operaio di produzione','Tecnico di manutenzione','Carrellista','Magazziniere farmaceutico','Addetto logistica','Imballatore','Controllo qualità','Artigiano','Ceramista','Fabbro','Tappezziere','Vetraio','Orafo'],
  'Trasporti e mare': ['Camionista','Autista','Tassista','Marinaio','Capitano di nave','Ufficiale di bordo','Pescatore','Pilota','Assistente di volo','Macchinista ferroviario','Conduttore autobus','Corriere','Fattorino','Operatore portuale','Gruista','Pilota di droni','Meccanico navale','Addetto aeroportuale','Controllore del traffico aereo','Magazziniere portuale'],
  'Salute e cura': ['Dottore','Dentista','Infermiere','Ostetrica','Fisioterapista','Farmacista','Veterinario','Psicologo','Operatore sociosanitario','Tecnico di laboratorio','Radiologo','Paramedico','Badante','Educatore','Assistente sociale','Nutrizionista','Optometrista','Logopedista','Chirurgo','Anestesista'],
  'Cibo e ospitalità': ['Cuoco','Pizzaiolo','Panettiere','Pasticciere','Barista','Cameriere','Sommelier','Macellaio','Pescivendolo','Gelataio','Barman','Receptionist','Guida turistica','Albergatore','Addetto alle pulizie','Sommelier dell’olio','Casaro','Birraio','Torrefattore','Street food vendor'],
  'Terra e natura': ['Contadino','Agricoltore','Allevatore','Pastore','Giardiniere','Forestale','Viticoltore','Olivicoltore','Apicoltore','Pescatore artigianale','Guardiaparco','Agronomo','Vivaista','Potatore','Trattorista','Raccoglitore','Mugnaio','Selvicoltore','Orticoltore','Addetto serre'],
  'Commercio e servizi': ['Benzinaio','Commesso','Commerciante','Parrucchiere','Barbiere','Estetista','Sarto','Calzolaio','Fiorista','Libraio','Edicolante','Cassiere','Magazziniere retail','Agente immobiliare','Assicuratore','Consulente','Addetto call center','Tecnico informatico','Programmatore','Designer'],
  'Sicurezza e istituzioni': ['Militare','Poliziotto','Carabiniere','Vigile del fuoco','Guardia giurata','Soccorritore','Operatore protezione civile','Doganiere','Agente penitenziario','Ispettore del lavoro','Maestro','Professore','Ricercatore','Bibliotecario','Archivista','Traduttore','Interprete','Giornalista','Fotografo','Videomaker'],
  'Arte, sport e cultura': ['Musicista','Cantante','Attore','Ballerino','Pittore','Scultore','Scrittore','Poeta','Regista','Animatore','Allenatore','Atleta','Arbitro','Istruttore di nuoto','Guida alpina','Artista di strada','Tatuatore','Illustratore','Grafico','Content creator'],
  'Casa, energia e ambiente': ['Installatore fotovoltaico','Tecnico caldaie','Frigorista','Spazzacamino','Operatore ecologico','Addetto riciclo','Tecnico eolico','Geometra','Architetto','Ingegnere civile','Ingegnere meccanico','Ingegnere elettrico','Chimico','Biologo','Meteorologo','Operatore depurazione','Manutentore ascensori','Serramentista','Imbianchino','Piastrellista'],
  'Altri lavori e nuove professioni': ['Imprenditore','Libero professionista','Studente lavoratore','Casalinga o casalingo','Pensionato attivo','Volontario','Caregiver familiare','Data analyst','Specialista intelligenza artificiale','Cybersecurity specialist','Community manager','E-commerce manager','Influencer','Streamer','Podcaster','Personal trainer','Coach','Consulente finanziario','Avvocato','Commercialista']
};

const OCCUPATIONS = Object.entries(OCCUPATION_CATEGORIES).flatMap(([category, names]) =>
  names.map(name => ({ name, category }))
);

const EXAMPLE_PROFILES = [
  {id:'ex-salvatore',name:'Salvatore',occupation:'Metalmeccanico',countryCode:'IT',country:'Italia',city:'Catania',scene:'Officina',emotion:'Orgoglio',story:'Un pezzo finito bene e mani stanche ma contente.',reactions:128,complimenti:76,simulated:true},
  {id:'ex-marco',name:'Marco',occupation:'Benzinaio',countryCode:'IT',country:'Italia',city:'Roma',scene:'Distributore',emotion:'Energia',story:'Il primo caffè dei clienti e la giornata che parte.',reactions:96,complimenti:57,simulated:true},
  {id:'ex-giulia',name:'Giulia',occupation:'Infermiere',countryCode:'IT',country:'Italia',city:'Livorno',scene:'Ospedale',emotion:'Cura',story:'Un sorriso prima del turno di notte.',reactions:184,complimenti:110,simulated:true},
  {id:'ex-yuki',name:'Yuki',occupation:'Cuoco',countryCode:'JP',country:'Giappone',city:'Osaka',scene:'Cucina',emotion:'Precisione',story:'Il rumore del coltello e il profumo del brodo.',reactions:231,complimenti:138,simulated:true},
  {id:'ex-diego',name:'Diego',occupation:'Magazziniere',countryCode:'AR',country:'Argentina',city:'Buenos Aires',scene:'Magazzino',emotion:'Squadra',story:'Ultimo pallet sistemato insieme ai colleghi.',reactions:143,complimenti:85,simulated:true},
  {id:'ex-fatima',name:'Fatima',occupation:'Ceramista',countryCode:'MA',country:'Marocco',city:'Marrakech',scene:'Laboratorio',emotion:'Calma',story:'La creta prende forma piano, come le giornate buone.',reactions:176,complimenti:105,simulated:true},
  {id:'ex-raj',name:'Raj',occupation:'Benzinaio',countryCode:'IN',country:'India',city:'Jaipur',scene:'Distributore',emotion:'Movimento',story:'Moto, colori e saluti veloci all’alba.',reactions:119,complimenti:71,simulated:true},
  {id:'ex-liwei',name:'Li Wei',occupation:'Tecnico di manutenzione',countryCode:'CN',country:'Cina',city:'Shenzhen',scene:'Fabbrica',emotion:'Concentrazione',story:'Una macchina ripartita dopo un controllo paziente.',reactions:154,complimenti:92,simulated:true},
  {id:'ex-emma',name:'Emma',occupation:'Capitano di nave',countryCode:'US',country:'Stati Uniti',city:'Seattle',scene:'Nave',emotion:'Libertà',story:'Il porto si allontana e comincia il turno in mare.',reactions:267,complimenti:160,simulated:true},
  {id:'ex-ana',name:'Ana',occupation:'Contadino',countryCode:'BR',country:'Brasile',city:'Minas Gerais',scene:'Campagna',emotion:'Radici',story:'La terra dopo la pioggia ha un odore speciale.',reactions:201,complimenti:120,simulated:true},
  {id:'ex-omar',name:'Omar',occupation:'Tassista',countryCode:'EG',country:'Egitto',city:'Il Cairo',scene:'Taxi',emotion:'Storie',story:'Ogni passeggero lascia una piccola storia.',reactions:112,complimenti:67,simulated:true},
  {id:'ex-nia',name:'Nia',occupation:'Dentista',countryCode:'KE',country:'Kenya',city:'Nairobi',scene:'Studio medico',emotion:'Fiducia',story:'Un bambino che smette di avere paura.',reactions:165,complimenti:99,simulated:true},
  {id:'ex-lars',name:'Lars',occupation:'Marinaio',countryCode:'NO',country:'Norvegia',city:'Bergen',scene:'Nave',emotion:'Vento',story:'Corde fredde, mare calmo e caffè caldo.',reactions:138,complimenti:82,simulated:true},
  {id:'ex-priya',name:'Priya',occupation:'Programmatore',countryCode:'IN',country:'India',city:'Bengaluru',scene:'Ufficio',emotion:'Idea',story:'Un errore risolto dopo ore di tentativi.',reactions:149,complimenti:89,simulated:true},
  {id:'ex-john',name:'John',occupation:'Camionista',countryCode:'US',country:'Stati Uniti',city:'Denver',scene:'Strada',emotion:'Viaggio',story:'Tramonto sulla statale e radio accesa.',reactions:188,complimenti:112,simulated:true},
  {id:'ex-amina',name:'Amina',occupation:'Militare',countryCode:'SN',country:'Senegal',city:'Dakar',scene:'Divisa',emotion:'Disciplina',story:'Allenamento all’alba con la squadra.',reactions:121,complimenti:72,simulated:true},
  {id:'ex-luca',name:'Luca',occupation:'Dottore',countryCode:'IT',country:'Italia',city:'Siracusa',scene:'Ospedale',emotion:'Responsabilità',story:'Ascoltare bene è la prima cura.',reactions:172,complimenti:103,simulated:true},
  {id:'ex-maria',name:'Maria',occupation:'Autista',countryCode:'ES',country:'Spagna',city:'Valencia',scene:'Strada',emotion:'Pazienza',story:'La città si sveglia dal parabrezza.',reactions:104,complimenti:62,simulated:true}
];

const SAFETY_RULES = [
  'Niente dati aziendali, clienti, documenti, targhe o schermi con informazioni riservate.',
  'Niente volti di colleghi, clienti o minori senza consenso valido.',
  'Niente riprese in azienda, ospedale, nave, caserma o luoghi sensibili senza permesso.',
  'Niente contenuti pericolosi, violenti, discriminatori, sessuali o illegali.',
  'Non mostrare indirizzo di casa, posizione in tempo reale o documenti personali.'
];

// 249 Paesi e territori ISO 3166-1 alpha-2, nomi italiani.
const COUNTRIES = [
  {
    "code": "AF",
    "name": "Afghanistan"
  },
  {
    "code": "AL",
    "name": "Albania"
  },
  {
    "code": "DZ",
    "name": "Algeria"
  },
  {
    "code": "AD",
    "name": "Andorra"
  },
  {
    "code": "AO",
    "name": "Angola"
  },
  {
    "code": "AI",
    "name": "Anguilla"
  },
  {
    "code": "AQ",
    "name": "Antartide"
  },
  {
    "code": "AG",
    "name": "Antigua e Barbuda"
  },
  {
    "code": "SA",
    "name": "Arabia Saudita"
  },
  {
    "code": "AR",
    "name": "Argentina"
  },
  {
    "code": "AM",
    "name": "Armenia"
  },
  {
    "code": "AW",
    "name": "Aruba"
  },
  {
    "code": "AU",
    "name": "Australia"
  },
  {
    "code": "AT",
    "name": "Austria"
  },
  {
    "code": "AZ",
    "name": "Azerbaigian"
  },
  {
    "code": "BS",
    "name": "Bahamas"
  },
  {
    "code": "BH",
    "name": "Bahrein"
  },
  {
    "code": "BD",
    "name": "Bangladesh"
  },
  {
    "code": "BB",
    "name": "Barbados"
  },
  {
    "code": "BE",
    "name": "Belgio"
  },
  {
    "code": "BZ",
    "name": "Belize"
  },
  {
    "code": "BJ",
    "name": "Benin"
  },
  {
    "code": "BM",
    "name": "Bermuda"
  },
  {
    "code": "BT",
    "name": "Bhutan"
  },
  {
    "code": "BY",
    "name": "Bielorussia"
  },
  {
    "code": "BO",
    "name": "Bolivia"
  },
  {
    "code": "BA",
    "name": "Bosnia ed Erzegovina"
  },
  {
    "code": "BW",
    "name": "Botswana"
  },
  {
    "code": "BR",
    "name": "Brasile"
  },
  {
    "code": "BN",
    "name": "Brunei"
  },
  {
    "code": "BG",
    "name": "Bulgaria"
  },
  {
    "code": "BF",
    "name": "Burkina Faso"
  },
  {
    "code": "BI",
    "name": "Burundi"
  },
  {
    "code": "KH",
    "name": "Cambogia"
  },
  {
    "code": "CM",
    "name": "Camerun"
  },
  {
    "code": "CA",
    "name": "Canada"
  },
  {
    "code": "CV",
    "name": "Capo Verde"
  },
  {
    "code": "BQ",
    "name": "Caraibi Olandesi"
  },
  {
    "code": "CZ",
    "name": "Cechia"
  },
  {
    "code": "TD",
    "name": "Ciad"
  },
  {
    "code": "CL",
    "name": "Cile"
  },
  {
    "code": "CN",
    "name": "Cina"
  },
  {
    "code": "CY",
    "name": "Cipro"
  },
  {
    "code": "VA",
    "name": "Città del Vaticano"
  },
  {
    "code": "CO",
    "name": "Colombia"
  },
  {
    "code": "KM",
    "name": "Comore"
  },
  {
    "code": "CD",
    "name": "Congo - Kinshasa"
  },
  {
    "code": "CG",
    "name": "Congo-Brazzaville"
  },
  {
    "code": "KP",
    "name": "Corea del Nord"
  },
  {
    "code": "KR",
    "name": "Corea del Sud"
  },
  {
    "code": "CI",
    "name": "Costa d’Avorio"
  },
  {
    "code": "CR",
    "name": "Costa Rica"
  },
  {
    "code": "HR",
    "name": "Croazia"
  },
  {
    "code": "CU",
    "name": "Cuba"
  },
  {
    "code": "CW",
    "name": "Curaçao"
  },
  {
    "code": "DK",
    "name": "Danimarca"
  },
  {
    "code": "DM",
    "name": "Dominica"
  },
  {
    "code": "EC",
    "name": "Ecuador"
  },
  {
    "code": "EG",
    "name": "Egitto"
  },
  {
    "code": "SV",
    "name": "El Salvador"
  },
  {
    "code": "AE",
    "name": "Emirati Arabi Uniti"
  },
  {
    "code": "ER",
    "name": "Eritrea"
  },
  {
    "code": "EE",
    "name": "Estonia"
  },
  {
    "code": "SZ",
    "name": "Eswatini"
  },
  {
    "code": "ET",
    "name": "Etiopia"
  },
  {
    "code": "FJ",
    "name": "Figi"
  },
  {
    "code": "PH",
    "name": "Filippine"
  },
  {
    "code": "FI",
    "name": "Finlandia"
  },
  {
    "code": "FR",
    "name": "Francia"
  },
  {
    "code": "GA",
    "name": "Gabon"
  },
  {
    "code": "GM",
    "name": "Gambia"
  },
  {
    "code": "GE",
    "name": "Georgia"
  },
  {
    "code": "GS",
    "name": "Georgia del Sud e Sandwich Australi"
  },
  {
    "code": "DE",
    "name": "Germania"
  },
  {
    "code": "GH",
    "name": "Ghana"
  },
  {
    "code": "JM",
    "name": "Giamaica"
  },
  {
    "code": "JP",
    "name": "Giappone"
  },
  {
    "code": "GI",
    "name": "Gibilterra"
  },
  {
    "code": "DJ",
    "name": "Gibuti"
  },
  {
    "code": "JO",
    "name": "Giordania"
  },
  {
    "code": "GR",
    "name": "Grecia"
  },
  {
    "code": "GD",
    "name": "Grenada"
  },
  {
    "code": "GL",
    "name": "Groenlandia"
  },
  {
    "code": "GP",
    "name": "Guadalupa"
  },
  {
    "code": "GU",
    "name": "Guam"
  },
  {
    "code": "GT",
    "name": "Guatemala"
  },
  {
    "code": "GG",
    "name": "Guernsey"
  },
  {
    "code": "GN",
    "name": "Guinea"
  },
  {
    "code": "GQ",
    "name": "Guinea Equatoriale"
  },
  {
    "code": "GW",
    "name": "Guinea-Bissau"
  },
  {
    "code": "GY",
    "name": "Guyana"
  },
  {
    "code": "GF",
    "name": "Guyana Francese"
  },
  {
    "code": "HT",
    "name": "Haiti"
  },
  {
    "code": "HN",
    "name": "Honduras"
  },
  {
    "code": "IN",
    "name": "India"
  },
  {
    "code": "ID",
    "name": "Indonesia"
  },
  {
    "code": "IR",
    "name": "Iran"
  },
  {
    "code": "IQ",
    "name": "Iraq"
  },
  {
    "code": "IE",
    "name": "Irlanda"
  },
  {
    "code": "IS",
    "name": "Islanda"
  },
  {
    "code": "BV",
    "name": "Isola Bouvet"
  },
  {
    "code": "CX",
    "name": "Isola Christmas"
  },
  {
    "code": "IM",
    "name": "Isola di Man"
  },
  {
    "code": "NF",
    "name": "Isola Norfolk"
  },
  {
    "code": "AX",
    "name": "Isole Åland"
  },
  {
    "code": "KY",
    "name": "Isole Cayman"
  },
  {
    "code": "CC",
    "name": "Isole Cocos (Keeling)"
  },
  {
    "code": "CK",
    "name": "Isole Cook"
  },
  {
    "code": "FO",
    "name": "Isole Fær Øer"
  },
  {
    "code": "FK",
    "name": "Isole Falkland"
  },
  {
    "code": "HM",
    "name": "Isole Heard e McDonald"
  },
  {
    "code": "MP",
    "name": "Isole Marianne Settentrionali"
  },
  {
    "code": "MH",
    "name": "Isole Marshall"
  },
  {
    "code": "UM",
    "name": "Isole Minori Esterne degli Stati Uniti"
  },
  {
    "code": "PN",
    "name": "Isole Pitcairn"
  },
  {
    "code": "SB",
    "name": "Isole Salomone"
  },
  {
    "code": "TC",
    "name": "Isole Turks e Caicos"
  },
  {
    "code": "VI",
    "name": "Isole Vergini Americane"
  },
  {
    "code": "VG",
    "name": "Isole Vergini Britanniche"
  },
  {
    "code": "IL",
    "name": "Israele"
  },
  {
    "code": "IT",
    "name": "Italia"
  },
  {
    "code": "JE",
    "name": "Jersey"
  },
  {
    "code": "KZ",
    "name": "Kazakistan"
  },
  {
    "code": "KE",
    "name": "Kenya"
  },
  {
    "code": "KG",
    "name": "Kirghizistan"
  },
  {
    "code": "KI",
    "name": "Kiribati"
  },
  {
    "code": "KW",
    "name": "Kuwait"
  },
  {
    "code": "LA",
    "name": "Laos"
  },
  {
    "code": "LS",
    "name": "Lesotho"
  },
  {
    "code": "LV",
    "name": "Lettonia"
  },
  {
    "code": "LB",
    "name": "Libano"
  },
  {
    "code": "LR",
    "name": "Liberia"
  },
  {
    "code": "LY",
    "name": "Libia"
  },
  {
    "code": "LI",
    "name": "Liechtenstein"
  },
  {
    "code": "LT",
    "name": "Lituania"
  },
  {
    "code": "LU",
    "name": "Lussemburgo"
  },
  {
    "code": "MK",
    "name": "Macedonia del Nord"
  },
  {
    "code": "MG",
    "name": "Madagascar"
  },
  {
    "code": "MW",
    "name": "Malawi"
  },
  {
    "code": "MY",
    "name": "Malaysia"
  },
  {
    "code": "MV",
    "name": "Maldive"
  },
  {
    "code": "ML",
    "name": "Mali"
  },
  {
    "code": "MT",
    "name": "Malta"
  },
  {
    "code": "MA",
    "name": "Marocco"
  },
  {
    "code": "MQ",
    "name": "Martinica"
  },
  {
    "code": "MR",
    "name": "Mauritania"
  },
  {
    "code": "MU",
    "name": "Mauritius"
  },
  {
    "code": "YT",
    "name": "Mayotte"
  },
  {
    "code": "MX",
    "name": "Messico"
  },
  {
    "code": "FM",
    "name": "Micronesia"
  },
  {
    "code": "MD",
    "name": "Moldavia"
  },
  {
    "code": "MC",
    "name": "Monaco"
  },
  {
    "code": "MN",
    "name": "Mongolia"
  },
  {
    "code": "ME",
    "name": "Montenegro"
  },
  {
    "code": "MS",
    "name": "Montserrat"
  },
  {
    "code": "MZ",
    "name": "Mozambico"
  },
  {
    "code": "MM",
    "name": "Myanmar (Birmania)"
  },
  {
    "code": "NA",
    "name": "Namibia"
  },
  {
    "code": "NR",
    "name": "Nauru"
  },
  {
    "code": "NP",
    "name": "Nepal"
  },
  {
    "code": "NI",
    "name": "Nicaragua"
  },
  {
    "code": "NE",
    "name": "Niger"
  },
  {
    "code": "NG",
    "name": "Nigeria"
  },
  {
    "code": "NU",
    "name": "Niue"
  },
  {
    "code": "NO",
    "name": "Norvegia"
  },
  {
    "code": "NC",
    "name": "Nuova Caledonia"
  },
  {
    "code": "NZ",
    "name": "Nuova Zelanda"
  },
  {
    "code": "OM",
    "name": "Oman"
  },
  {
    "code": "NL",
    "name": "Paesi Bassi"
  },
  {
    "code": "PK",
    "name": "Pakistan"
  },
  {
    "code": "PW",
    "name": "Palau"
  },
  {
    "code": "PA",
    "name": "Panama"
  },
  {
    "code": "PG",
    "name": "Papua Nuova Guinea"
  },
  {
    "code": "PY",
    "name": "Paraguay"
  },
  {
    "code": "PE",
    "name": "Perù"
  },
  {
    "code": "PF",
    "name": "Polinesia Francese"
  },
  {
    "code": "PL",
    "name": "Polonia"
  },
  {
    "code": "PT",
    "name": "Portogallo"
  },
  {
    "code": "PR",
    "name": "Portorico"
  },
  {
    "code": "QA",
    "name": "Qatar"
  },
  {
    "code": "HK",
    "name": "RAS di Hong Kong"
  },
  {
    "code": "MO",
    "name": "RAS di Macao"
  },
  {
    "code": "GB",
    "name": "Regno Unito"
  },
  {
    "code": "CF",
    "name": "Repubblica Centrafricana"
  },
  {
    "code": "DO",
    "name": "Repubblica Dominicana"
  },
  {
    "code": "RE",
    "name": "Riunione"
  },
  {
    "code": "RO",
    "name": "Romania"
  },
  {
    "code": "RW",
    "name": "Ruanda"
  },
  {
    "code": "RU",
    "name": "Russia"
  },
  {
    "code": "EH",
    "name": "Sahara Occidentale"
  },
  {
    "code": "KN",
    "name": "Saint Kitts e Nevis"
  },
  {
    "code": "LC",
    "name": "Saint Lucia"
  },
  {
    "code": "MF",
    "name": "Saint Martin"
  },
  {
    "code": "VC",
    "name": "Saint Vincent e Grenadine"
  },
  {
    "code": "BL",
    "name": "Saint-Barthélemy"
  },
  {
    "code": "PM",
    "name": "Saint-Pierre e Miquelon"
  },
  {
    "code": "WS",
    "name": "Samoa"
  },
  {
    "code": "AS",
    "name": "Samoa Americane"
  },
  {
    "code": "SM",
    "name": "San Marino"
  },
  {
    "code": "SH",
    "name": "Sant’Elena"
  },
  {
    "code": "ST",
    "name": "São Tomé e Príncipe"
  },
  {
    "code": "SN",
    "name": "Senegal"
  },
  {
    "code": "RS",
    "name": "Serbia"
  },
  {
    "code": "SC",
    "name": "Seychelles"
  },
  {
    "code": "SL",
    "name": "Sierra Leone"
  },
  {
    "code": "SG",
    "name": "Singapore"
  },
  {
    "code": "SX",
    "name": "Sint Maarten"
  },
  {
    "code": "SY",
    "name": "Siria"
  },
  {
    "code": "SK",
    "name": "Slovacchia"
  },
  {
    "code": "SI",
    "name": "Slovenia"
  },
  {
    "code": "SO",
    "name": "Somalia"
  },
  {
    "code": "ES",
    "name": "Spagna"
  },
  {
    "code": "LK",
    "name": "Sri Lanka"
  },
  {
    "code": "US",
    "name": "Stati Uniti"
  },
  {
    "code": "SS",
    "name": "Sud Sudan"
  },
  {
    "code": "ZA",
    "name": "Sudafrica"
  },
  {
    "code": "SD",
    "name": "Sudan"
  },
  {
    "code": "SR",
    "name": "Suriname"
  },
  {
    "code": "SJ",
    "name": "Svalbard e Jan Mayen"
  },
  {
    "code": "SE",
    "name": "Svezia"
  },
  {
    "code": "CH",
    "name": "Svizzera"
  },
  {
    "code": "TJ",
    "name": "Tagikistan"
  },
  {
    "code": "TW",
    "name": "Taiwan"
  },
  {
    "code": "TZ",
    "name": "Tanzania"
  },
  {
    "code": "TF",
    "name": "Terre Australi Francesi"
  },
  {
    "code": "PS",
    "name": "Territori Palestinesi"
  },
  {
    "code": "IO",
    "name": "Territorio Britannico dell’Oceano Indiano"
  },
  {
    "code": "TH",
    "name": "Thailandia"
  },
  {
    "code": "TL",
    "name": "Timor Est"
  },
  {
    "code": "TG",
    "name": "Togo"
  },
  {
    "code": "TK",
    "name": "Tokelau"
  },
  {
    "code": "TO",
    "name": "Tonga"
  },
  {
    "code": "TT",
    "name": "Trinidad e Tobago"
  },
  {
    "code": "TN",
    "name": "Tunisia"
  },
  {
    "code": "TR",
    "name": "Turchia"
  },
  {
    "code": "TM",
    "name": "Turkmenistan"
  },
  {
    "code": "TV",
    "name": "Tuvalu"
  },
  {
    "code": "UA",
    "name": "Ucraina"
  },
  {
    "code": "UG",
    "name": "Uganda"
  },
  {
    "code": "HU",
    "name": "Ungheria"
  },
  {
    "code": "UY",
    "name": "Uruguay"
  },
  {
    "code": "UZ",
    "name": "Uzbekistan"
  },
  {
    "code": "VU",
    "name": "Vanuatu"
  },
  {
    "code": "VE",
    "name": "Venezuela"
  },
  {
    "code": "VN",
    "name": "Vietnam"
  },
  {
    "code": "WF",
    "name": "Wallis e Futuna"
  },
  {
    "code": "YE",
    "name": "Yemen"
  },
  {
    "code": "ZM",
    "name": "Zambia"
  },
  {
    "code": "ZW",
    "name": "Zimbabwe"
  }
];

;
const normalize = value => String(value ?? '')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

function searchItems(items, query, fields) {
  const q = normalize(query);
  if (!q) return [...items];
  return items.filter(item => fields.some(field => normalize(item[field]).includes(q)));
}

function validateMoment(input) {
  const errors = [];
  if (!String(input.title ?? '').trim()) errors.push('Inserisci un titolo.');
  if (!String(input.occupation ?? '').trim()) errors.push('Scegli o scrivi il mestiere.');
  if (!String(input.country ?? '').trim() || !String(input.countryCode ?? '').trim()) errors.push('Scegli un Paese dall’elenco.');
  if (!input.rulesAccepted) errors.push('Conferma le regole di sicurezza.');
  if (String(input.name ?? '').length > 60) errors.push('Nome troppo lungo: massimo 60 caratteri.');
  if (String(input.occupation ?? '').length > 80) errors.push('Mestiere troppo lungo: massimo 80 caratteri.');
  if (String(input.city ?? '').length > 80) errors.push('Città o zona troppo lunga: massimo 80 caratteri.');
  if (String(input.title ?? '').length > 90) errors.push('Titolo troppo lungo: massimo 90 caratteri.');
  if (String(input.story ?? '').length > 500) errors.push('Racconto troppo lungo: massimo 500 caratteri.');
  return errors;
}

function sanitizeState(value) {
  const source = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  const arrayOfObjects = items => Array.isArray(items) ? items.filter(item => item && typeof item === 'object' && !Array.isArray(item)) : [];
  const arrayOfStrings = items => Array.isArray(items) ? [...new Set(items.filter(item => typeof item === 'string' && item))] : [];
  const comments = {};
  if (source.comments && typeof source.comments === 'object' && !Array.isArray(source.comments)) {
    for (const [momentId, items] of Object.entries(source.comments)) {
      const clean = arrayOfObjects(items).filter(item => typeof item.text === 'string' && item.text.trim());
      if (clean.length) comments[momentId] = clean;
    }
  }
  const profile = source.profile && typeof source.profile === 'object' && !Array.isArray(source.profile) ? source.profile : {};
  return {
    moments: arrayOfObjects(source.moments).filter(item => typeof item.id === 'string' && item.id),
    reactedIds: arrayOfStrings(source.reactedIds),
    complimentiIds: arrayOfStrings(source.complimentiIds),
    comments,
    reports: arrayOfObjects(source.reports),
    blockedIds: arrayOfStrings(source.blockedIds),
    profile: Object.fromEntries(Object.entries(profile).filter(([, v]) => typeof v === 'string'))
  };
}

function uniqueId(prefix, now) {
  const random = globalThis.crypto?.randomUUID?.() || Math.random().toString(36).slice(2, 10);
  return `${prefix}-${now.getTime()}-${random}`;
}

function createMoment(input, now = new Date()) {
  return {
    id: uniqueId('local', now),
    name: String(input.name || 'Io').trim(),
    occupation: String(input.occupation).trim(),
    country: String(input.country).trim(),
    countryCode: String(input.countryCode || '').trim(),
    city: String(input.city || '').trim(),
    scene: String(input.scene || 'Giornata di lavoro').trim(),
    emotion: String(input.emotion || 'Orgoglio').trim(),
    title: String(input.title).trim(),
    story: String(input.story || '').trim(),
    reactions: 0,
    simulated: false,
    localOnly: true,
    createdAt: now.toISOString()
  };
}

function toggleReaction(state, id) {
  const reacted = new Set(state.reactedIds ?? []);
  if (reacted.has(id)) reacted.delete(id); else reacted.add(id);
  return { ...state, reactedIds: [...reacted] };
}

// «Complimenti»: la reazione tipica di Mani nel Mondo, distinta dal
// semplice Mi piace/Mi emoziona: pulsante dedicato e conteggio proprio.
function toggleComplimenti(state, id) {
  const given = new Set(state.complimentiIds ?? []);
  if (given.has(id)) given.delete(id); else given.add(id);
  return { ...state, complimentiIds: [...given] };
}

function complimentiCount(moment, state) {
  const base = Number(moment?.complimenti || 0);
  return base + ((state?.complimentiIds ?? []).includes(moment?.id) ? 1 : 0);
}

function addComment(state, momentId, text, now = new Date()) {
  const clean = String(text ?? '').trim();
  if (!clean) return state;
  const comments = { ...(state.comments ?? {}) };
  comments[momentId] = [...(comments[momentId] ?? []), {
    id: uniqueId('comment', now),
    text: clean.slice(0, 280),
    createdAt: now.toISOString(),
    localOnly: true
  }];
  return { ...state, comments };
}

function reportContent(state, targetId, reason, now = new Date()) {
  const cleanReason = String(reason ?? '').trim();
  if (!targetId || !cleanReason) return state;
  return {
    ...state,
    reports: [...(state.reports ?? []), {
      id: uniqueId('report', now),
      targetId,
      reason: cleanReason.slice(0, 300),
      status: 'locale-da-inviare',
      createdAt: now.toISOString()
    }]
  };
}

function blockProfile(state, profileId) {
  const blocked = new Set(state.blockedIds ?? []);
  if (profileId) blocked.add(profileId);
  return { ...state, blockedIds: [...blocked] };
}

function visibleProfiles(profiles, state) {
  const blocked = new Set(state.blockedIds ?? []);
  return profiles.filter(profile => !blocked.has(profile.id));
}


function deleteMoment(state, momentId) {
  const comments = { ...(state.comments ?? {}) };
  delete comments[momentId];
  return {
    ...state,
    moments: (state.moments ?? []).filter(moment => moment.id !== momentId),
    reactedIds: (state.reactedIds ?? []).filter(id => id !== momentId),
    complimentiIds: (state.complimentiIds ?? []).filter(id => id !== momentId),
    comments
  };
}

function deleteComment(state, momentId, commentId) {
  const comments = { ...(state.comments ?? {}) };
  comments[momentId] = (comments[momentId] ?? []).filter(comment => comment.id !== commentId);
  if (!comments[momentId].length) delete comments[momentId];
  return { ...state, comments };
}


function createNavigation(home = 'feed') {
  return [{ view: home, catalogMode: 'people', modal: null }];
}

function pushNavigation(stack, entry) {
  const clean = {
    view: String(entry?.view || 'feed'),
    catalogMode: String(entry?.catalogMode || 'people'),
    modal: entry?.modal ? String(entry.modal) : null
  };
  const current = stack?.[stack.length - 1];
  if (current && current.view === clean.view && current.catalogMode === clean.catalogMode && current.modal === clean.modal) {
    return [...stack];
  }
  return [...(stack || createNavigation()), clean];
}

function popNavigation(stack) {
  if (!Array.isArray(stack) || stack.length <= 1) {
    return { stack: createNavigation(stack?.[0]?.view || 'feed'), entry: stack?.[0] || { view: 'feed', catalogMode: 'people', modal: null }, handled: false };
  }
  const next = stack.slice(0, -1);
  return { stack: next, entry: next[next.length - 1], handled: true };
}

;
// ARCHIVIO DATI UNICO — fondamenta Blocco 4 della versione definitiva.
//
// Un solo livello dati per le funzioni dell'app: profili, annunci di
// lavoro, mercatino, recensioni, messaggi, momenti, video, dirette.
// Interfaccia unica: insert / getById / list / query / update / remove /
// count per collezione. Adapter attivo: LOCALE (localStorage o memoria).
// Quando il progetto Firebase sarà creato, l'adapter Firestore avrà la
// stessa interfaccia e le funzioni non cambieranno.

const DATA_STORAGE_KEY = 'mani-nel-mondo-data-v1';

const DATA_COLLECTIONS = ['profiles', 'jobPosts', 'marketItems', 'reviews', 'messages', 'moments', 'videos', 'lives', 'follows', 'notifications', 'stories'];

function dataRandomHex(bytes) {
  const size = bytes || 6;
  const cryptoObj = globalThis.crypto;
  if (cryptoObj?.getRandomValues) {
    const data = new Uint8Array(size);
    cryptoObj.getRandomValues(data);
    return [...data].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  let out = '';
  for (let i = 0; i < size * 2; i++) out += Math.floor(Math.random() * 16).toString(16);
  return out;
}

function dataId(prefix, now = new Date()) {
  return `${prefix}-${now.getTime()}-${dataRandomHex(6)}`;
}

function validateJobPost(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.title ?? '').trim()) errors.push('Inserisci il titolo dell’annuncio.');
  if (!String(data.occupation ?? '').trim()) errors.push('Indica il mestiere cercato o offerto.');
  if (!String(data.country ?? '').trim()) errors.push('Indica il Paese dell’annuncio.');
  if (String(data.title ?? '').length > 90) errors.push('Titolo troppo lungo: massimo 90 caratteri.');
  if (String(data.description ?? '').length > 600) errors.push('Descrizione troppo lunga: massimo 600 caratteri.');
  if (data.kind !== undefined && !['cerco', 'offro'].includes(data.kind)) errors.push('Tipo annuncio non valido: cerco oppure offro.');
  return errors;
}

function validateMarketItem(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.title ?? '').trim()) errors.push('Inserisci il nome dell’attrezzo.');
  if (String(data.title ?? '').length > 90) errors.push('Titolo troppo lungo: massimo 90 caratteri.');
  if (String(data.description ?? '').length > 600) errors.push('Descrizione troppo lunga: massimo 600 caratteri.');
  if (data.priceCents !== undefined && (!Number.isFinite(Number(data.priceCents)) || Number(data.priceCents) < 0)) errors.push('Prezzo non valido.');
  if (data.status !== undefined && !['disponibile', 'riservato', 'venduto'].includes(data.status)) errors.push('Stato annuncio non valido.');
  return errors;
}

function validateReview(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.targetProfileId ?? '').trim()) errors.push('Manca il profilo recensito.');
  const rating = Number(data.rating);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) errors.push('Valutazione non valida: da 1 a 5 stelle.');
  if (String(data.text ?? '').length > 400) errors.push('Recensione troppo lunga: massimo 400 caratteri.');
  return errors;
}

function validateMessage(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.text ?? '').trim()) errors.push('Il messaggio è vuoto.');
  if (String(data.text ?? '').length > 1000) errors.push('Messaggio troppo lungo: massimo 1000 caratteri.');
  if (!String(data.fromId ?? '').trim()) errors.push('Manca il mittente del messaggio.');
  return errors;
}

function validateFollow(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.followerId ?? '').trim()) errors.push('Manca chi segue.');
  if (!String(data.followedId ?? '').trim()) errors.push('Manca il collega da seguire.');
  if (String(data.followerId ?? '') && String(data.followerId) === String(data.followedId)) errors.push('Non puoi seguire te stesso.');
  return errors;
}

function validateNotification(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.userId ?? '').trim()) errors.push('Manca il destinatario della notifica.');
  if (!String(data.type ?? '').trim()) errors.push('Manca il tipo di notifica.');
  if (!String(data.text ?? '').trim()) errors.push('Manca il testo della notifica.');
  if (String(data.text ?? '').length > 300) errors.push('Testo notifica troppo lungo: massimo 300 caratteri.');
  return errors;
}

function validateStory(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.ownerName ?? '').trim()) errors.push('Manca l’autore della storia.');
  if (!['foto', 'video'].includes(data.mediaType)) errors.push('La storia deve essere una foto o un video.');
  if (data.mediaType === 'video' && Number.isFinite(Number(data.durationSec)) && Number(data.durationSec) > 60) errors.push('Video troppo lungo per una storia: massimo 60 secondi.');
  if (String(data.caption ?? '').length > 200) errors.push('Testo della storia troppo lungo: massimo 200 caratteri.');
  return errors;
}

const DATA_VALIDATORS = { jobPosts: validateJobPost, marketItems: validateMarketItem, reviews: validateReview, messages: validateMessage, follows: validateFollow, notifications: validateNotification, stories: validateStory };

function sanitizeDataStore(value) {
  const source = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  const clean = {};
  for (const name of DATA_COLLECTIONS) {
    const items = Array.isArray(source[name]) ? source[name] : [];
    clean[name] = items.filter(item => item && typeof item === 'object' && !Array.isArray(item) && typeof item.id === 'string' && item.id);
  }
  return clean;
}

function createDataStore(storage) {
  const backend = storage || (() => {
    try { if (globalThis.localStorage) return globalThis.localStorage; } catch { /* senza localStorage */ }
    const map = new Map();
    return { getItem: k => (map.has(k) ? map.get(k) : null), setItem: (k, v) => { map.set(k, String(v)); }, removeItem: k => { map.delete(k); } };
  })();
  const load = () => {
    try { return sanitizeDataStore(JSON.parse(backend.getItem(DATA_STORAGE_KEY) || '{}')); }
    catch { return sanitizeDataStore({}); }
  };
  const save = data => backend.setItem(DATA_STORAGE_KEY, JSON.stringify(data));
  const checkCollection = name => { if (!DATA_COLLECTIONS.includes(name)) throw new Error(`Collezione sconosciuta: ${name}`); };

  return {
    collections: [...DATA_COLLECTIONS],

    insert(collection, record) {
      checkCollection(collection);
      const validator = DATA_VALIDATORS[collection];
      const errors = validator ? validator(record) : [];
      if (errors.length) return { ok: false, errors };
      const data = load();
      const now = new Date().toISOString();
      const item = { ...(record || {}), id: (record && typeof record.id === 'string' && record.id) || dataId(collection), createdAt: (record && record.createdAt) || now, updatedAt: now };
      data[collection].unshift(item);
      save(data);
      return { ok: true, errors: [], item };
    },

    getById(collection, id) {
      checkCollection(collection);
      return load()[collection].find(item => item.id === id) || null;
    },

    list(collection) {
      checkCollection(collection);
      return [...load()[collection]];
    },

    query(collection, predicate) {
      checkCollection(collection);
      const items = load()[collection];
      return typeof predicate === 'function' ? items.filter(predicate) : [...items];
    },

    update(collection, id, patch) {
      checkCollection(collection);
      const data = load();
      const index = data[collection].findIndex(item => item.id === id);
      if (index < 0) return { ok: false, errors: ['Elemento non trovato.'] };
      const next = { ...data[collection][index], ...(patch || {}), id, updatedAt: new Date().toISOString() };
      const validator = DATA_VALIDATORS[collection];
      const errors = validator ? validator(next) : [];
      if (errors.length) return { ok: false, errors };
      data[collection][index] = next;
      save(data);
      return { ok: true, errors: [], item: next };
    },

    remove(collection, id) {
      checkCollection(collection);
      const data = load();
      const before = data[collection].length;
      data[collection] = data[collection].filter(item => item.id !== id);
      if (data[collection].length === before) return { ok: false, errors: ['Elemento non trovato.'] };
      save(data);
      return { ok: true, errors: [] };
    },

    count(collection) {
      checkCollection(collection);
      return load()[collection].length;
    },

    clearAll() {
      backend.removeItem(DATA_STORAGE_KEY);
      return { ok: true, errors: [] };
    }
  };
}

;
// Livello servizi ACCOUNT — fondamenta Blocco 1 della versione definitiva.
//
// Interfaccia unica verso il backend account:
//   register(input) / login(credenziali) / logout() / currentUser()
//   updateProfile(patch) / changePassword(...) / deleteAccount()
//
// Adapter attivo: LOCALE. Gli utenti sono salvati sul dispositivo
// (localStorage o memoria) e le password NON sono mai in chiaro: viene
// salvato solo hash SHA-256 con salt casuale per utente, calcolato lato
// client. Onestà tecnica: questo hash locale è una fondamenta, non è
// sicurezza da produzione. Quando Ivan crea il progetto Firebase, si
// scrive un adapter Firebase Auth con la stessa interfaccia e le
// schermate restano identiche; la sicurezza vera (hash lato server,
// verifica email, recupero password) la darà Firebase.

const ACCOUNT_STORAGE_KEY = 'mani-nel-mondo-account-v1';

const ACCOUNT_LIMITS = { name: 60, occupation: 80, country: 80, bio: 280, passwordMin: 8, passwordMax: 128 };

function createMemoryStorage() {
  const map = new Map();
  return {
    getItem: key => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => { map.set(key, String(value)); },
    removeItem: key => { map.delete(key); }
  };
}

function accountDefaultStorage() {
  try { if (globalThis.localStorage) return globalThis.localStorage; } catch { /* ambiente senza localStorage */ }
  return createMemoryStorage();
}

function accountNormalizeEmail(value) {
  return String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

function accountRandomHex(bytes) {
  const size = bytes || 16;
  const cryptoObj = globalThis.crypto;
  if (cryptoObj?.getRandomValues) {
    const data = new Uint8Array(size);
    cryptoObj.getRandomValues(data);
    return [...data].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  let out = '';
  for (let i = 0; i < size * 2; i++) out += Math.floor(Math.random() * 16).toString(16);
  return out;
}

async function accountSha256Hex(text) {
  const subtle = globalThis.crypto?.subtle;
  if (subtle?.digest) {
    const buffer = await subtle.digest('SHA-256', new TextEncoder().encode(text));
    return [...new Uint8Array(buffer)].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  // Ripiego non crittografico, solo per ambienti senza WebCrypto:
  // NON usare come sicurezza, serve a non salvare mai testo in chiaro.
  let h = 0x811c9dc5;
  const input = String(text);
  let out = '';
  for (let round = 0; round < 4; round++) {
    for (let i = 0; i < input.length; i++) {
      h ^= input.charCodeAt(i) + round;
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    out += h.toString(16).padStart(8, '0');
  }
  return out;
}

async function accountHashPassword(password, salt) {
  return accountSha256Hex(`${salt}:${String(password ?? '')}`);
}

function validateRegistration(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  const name = String(data.name ?? '').trim();
  const email = accountNormalizeEmail(data.email);
  const password = String(data.password ?? '');
  const passwordConfirm = String(data.passwordConfirm ?? '');
  if (!name) errors.push('Inserisci il tuo nome.');
  if (name.length > ACCOUNT_LIMITS.name) errors.push(`Nome troppo lungo: massimo ${ACCOUNT_LIMITS.name} caratteri.`);
  if (!email) errors.push('Inserisci la tua email.');
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.push('Email non valida: controlla il formato.');
  if (!String(data.occupation ?? '').trim()) errors.push('Scegli o scrivi il tuo mestiere.');
  if (String(data.occupation ?? '').length > ACCOUNT_LIMITS.occupation) errors.push(`Mestiere troppo lungo: massimo ${ACCOUNT_LIMITS.occupation} caratteri.`);
  if (!String(data.country ?? '').trim()) errors.push('Scegli il tuo Paese.');
  if (String(data.country ?? '').length > ACCOUNT_LIMITS.country) errors.push(`Paese troppo lungo: massimo ${ACCOUNT_LIMITS.country} caratteri.`);
  if (password.length < ACCOUNT_LIMITS.passwordMin) errors.push(`Password troppo corta: minimo ${ACCOUNT_LIMITS.passwordMin} caratteri.`);
  if (password.length > ACCOUNT_LIMITS.passwordMax) errors.push(`Password troppo lunga: massimo ${ACCOUNT_LIMITS.passwordMax} caratteri.`);
  if (passwordConfirm && password !== passwordConfirm) errors.push('Le due password non coincidono.');
  return errors;
}

function validateLogin(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!accountNormalizeEmail(data.email)) errors.push('Inserisci la tua email.');
  if (!String(data.password ?? '')) errors.push('Inserisci la password.');
  return errors;
}

function validateProfileUpdate(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (data.name !== undefined && !String(data.name).trim()) errors.push('Il nome non può essere vuoto.');
  if (String(data.name ?? '').length > ACCOUNT_LIMITS.name) errors.push(`Nome troppo lungo: massimo ${ACCOUNT_LIMITS.name} caratteri.`);
  if (String(data.occupation ?? '').length > ACCOUNT_LIMITS.occupation) errors.push(`Mestiere troppo lungo: massimo ${ACCOUNT_LIMITS.occupation} caratteri.`);
  if (String(data.country ?? '').length > ACCOUNT_LIMITS.country) errors.push(`Paese troppo lungo: massimo ${ACCOUNT_LIMITS.country} caratteri.`);
  if (String(data.bio ?? '').length > ACCOUNT_LIMITS.bio) errors.push(`Presentazione troppo lunga: massimo ${ACCOUNT_LIMITS.bio} caratteri.`);
  return errors;
}

function accountCleanUser(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const strings = {};
  for (const key of ['id', 'email', 'name', 'occupation', 'country', 'bio', 'salt', 'passwordHash', 'createdAt', 'updatedAt']) {
    if (typeof raw[key] === 'string') strings[key] = raw[key];
  }
  if (!strings.id || !strings.email || !strings.passwordHash || !strings.salt) return null;
  return { bio: '', occupation: '', country: '', ...strings };
}

function sanitizeAccountStore(value) {
  const source = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  const users = (Array.isArray(source.users) ? source.users : []).map(accountCleanUser).filter(Boolean);
  const session = source.session && typeof source.session === 'object' && !Array.isArray(source.session)
    && typeof source.session.userId === 'string' && typeof source.session.token === 'string'
    ? { userId: source.session.userId, token: source.session.token, createdAt: typeof source.session.createdAt === 'string' ? source.session.createdAt : '' }
    : null;
  return { users, session };
}

function publicAccountUser(user) {
  if (!user) return null;
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    occupation: user.occupation || '',
    country: user.country || '',
    bio: user.bio || '',
    createdAt: user.createdAt || '',
    updatedAt: user.updatedAt || ''
  };
}

function createAccountService(storage = accountDefaultStorage()) {
  const load = () => {
    try { return sanitizeAccountStore(JSON.parse(storage.getItem(ACCOUNT_STORAGE_KEY) || '{}')); }
    catch { return { users: [], session: null }; }
  };
  const save = store => storage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(store));

  const findByEmail = (store, email) => store.users.find(u => u.email === accountNormalizeEmail(email));
  const sessionUser = store => (store.session ? store.users.find(u => u.id === store.session.userId) || null : null);
  const openSession = (store, userId) => {
    store.session = { userId, token: accountRandomHex(24), createdAt: new Date().toISOString() };
  };

  return {
    async register(input) {
      const errors = validateRegistration(input);
      if (errors.length) return { ok: false, errors };
      const store = load();
      const email = accountNormalizeEmail(input.email);
      if (findByEmail(store, email)) return { ok: false, errors: ['Esiste già un account con questa email su questo dispositivo.'] };
      const salt = accountRandomHex(16);
      const now = new Date().toISOString();
      const user = {
        id: `user-${Date.now()}-${accountRandomHex(6)}`,
        email,
        name: String(input.name).trim(),
        occupation: String(input.occupation).trim(),
        country: String(input.country).trim(),
        bio: '',
        salt,
        passwordHash: await accountHashPassword(input.password, salt),
        createdAt: now,
        updatedAt: now
      };
      store.users.push(user);
      openSession(store, user.id);
      save(store);
      return { ok: true, errors: [], user: publicAccountUser(user) };
    },

    async login(input) {
      const errors = validateLogin(input);
      if (errors.length) return { ok: false, errors };
      const store = load();
      const user = findByEmail(store, input.email);
      if (!user) return { ok: false, errors: ['Nessun account con questa email su questo dispositivo.'] };
      const hash = await accountHashPassword(input.password, user.salt);
      if (hash !== user.passwordHash) return { ok: false, errors: ['Password non corretta.'] };
      openSession(store, user.id);
      save(store);
      return { ok: true, errors: [], user: publicAccountUser(user) };
    },

    logout() {
      const store = load();
      store.session = null;
      save(store);
      return { ok: true, errors: [] };
    },

    currentUser() {
      return publicAccountUser(sessionUser(load()));
    },

    async updateProfile(patch) {
      const errors = validateProfileUpdate(patch);
      if (errors.length) return { ok: false, errors };
      const store = load();
      const user = sessionUser(store);
      if (!user) return { ok: false, errors: ['Devi prima accedere con il tuo account.'] };
      for (const key of ['name', 'occupation', 'country', 'bio']) {
        if (patch[key] !== undefined) user[key] = String(patch[key]).trim();
      }
      user.updatedAt = new Date().toISOString();
      save(store);
      return { ok: true, errors: [], user: publicAccountUser(user) };
    },

    async changePassword(input) {
      const store = load();
      const user = sessionUser(store);
      if (!user) return { ok: false, errors: ['Devi prima accedere con il tuo account.'] };
      const current = await accountHashPassword(input?.currentPassword, user.salt);
      if (current !== user.passwordHash) return { ok: false, errors: ['La password attuale non è corretta.'] };
      const next = String(input?.newPassword ?? '');
      if (next.length < ACCOUNT_LIMITS.passwordMin) return { ok: false, errors: [`Password troppo corta: minimo ${ACCOUNT_LIMITS.passwordMin} caratteri.`] };
      if (next.length > ACCOUNT_LIMITS.passwordMax) return { ok: false, errors: [`Password troppo lunga: massimo ${ACCOUNT_LIMITS.passwordMax} caratteri.`] };
      user.salt = accountRandomHex(16);
      user.passwordHash = await accountHashPassword(next, user.salt);
      user.updatedAt = new Date().toISOString();
      save(store);
      return { ok: true, errors: [] };
    },

    deleteAccount() {
      const store = load();
      const user = sessionUser(store);
      if (!user) return { ok: false, errors: ['Devi prima accedere con il tuo account.'] };
      store.users = store.users.filter(u => u.id !== user.id);
      store.session = null;
      save(store);
      return { ok: true, errors: [] };
    }
  };
}

;
// Livello servizi VIDEO — fondamenta Blocco 2 della versione definitiva.
//
// Struttura di caricamento e riproduzione dei video degli utenti:
// validazione del file, scheda video nell'archivio dati unico (Blocco 4),
// stati del video e riproduzione. Adapter attivo: LOCALE — il file resta
// sul dispositivo e viene riprodotto con un URL oggetto di sessione
// (createObjectURL), quindi il player nel feed è vero ma il video non
// lascia il telefono. Punto di innesto cloud dichiarato: l'adapter per
// lo spazio foto/video esterno qui sotto. Nota di stato (2026-12-26):
// Firebase Storage NON si usa, perché sul piano Spark non è attivabile
// (richiede Blaze con fatturazione); Ivan ha deciso «spazio gratuito a
// parte», così gli utenti pubblicano foto e video senza problemi e
// senza carta. Servizio consigliato: Cloudinary (vedi piano, Blocco 2).

const VIDEO_LIMITS = {
  maxBytes: 200 * 1024 * 1024,
  maxDurationSec: 300,
  mimeTypes: ['video/mp4', 'video/webm', 'video/quicktime', 'video/3gpp']
};

const VIDEO_STATES = ['locale', 'in-revisione', 'pubblico', 'nascosto'];

function validateVideoFile(meta) {
  const data = meta && typeof meta === 'object' ? meta : {};
  const errors = [];
  const type = String(data.type ?? '');
  if (!type.startsWith('video/')) errors.push('Scegli un file video valido.');
  if (type.startsWith('video/') && VIDEO_LIMITS.mimeTypes.length && !VIDEO_LIMITS.mimeTypes.includes(type) && type !== '') {
    // Tipi video rari ma legittimi: avviso morbido, non blocco.
    if (!/^video\/[a-z0-9.+-]+$/i.test(type)) errors.push('Formato video non riconosciuto.');
  }
  const size = Number(data.size);
  if (!Number.isFinite(size) || size <= 0) errors.push('Dimensione del video non valida.');
  if (Number.isFinite(size) && size > VIDEO_LIMITS.maxBytes) errors.push('Video troppo grande: massimo 200 MB.');
  const duration = Number(data.durationSec);
  if (data.durationSec !== undefined && (!Number.isFinite(duration) || duration <= 0)) errors.push('Durata del video non valida.');
  if (Number.isFinite(duration) && duration > VIDEO_LIMITS.maxDurationSec) errors.push('Video troppo lungo: massimo 5 minuti.');
  return errors;
}

// SPAZIO FOTO/VIDEO ESTERNO — adapter per un servizio gratuito a parte.
//
// Interfaccia unica: upload(file, meta) -> { ok, remoteUrl, publicId }
// e remove(remoteId). Adapter preparato: Cloudinary, scelto perché il
// suo piano gratuito è fatto per foto e video brevi di un social
// (caricamento diretto dall'app con preset non firmato, consegna da
// rete CDN, anteprime e conversioni incluse) e per partire non chiede
// carta né fatturazione. I valori in EXTERNAL_MEDIA_CONFIG sono
// quelli VERI dell'account Cloudinary gratuito di Ivan (piano Free,
// 0 €, nessun pagamento), creato nella console del servizio:
// nome cloud «wdfsa7tx», preset di caricamento NON firmato
// «mani_unsigned», cartella «mani-nel-mondo». Con questi valori
// isExternalMediaConfigured() è true e i servizi media caricano
// foto e video sullo spazio esterno; nome cloud e preset non
// firmato sono valori pubblici di configurazione (il preset non
// firmato è fatto apposta per il caricamento diretto dall'app),
// non credenziali segrete.

const MEDIA_CONFIG_PLACEHOLDER = 'DA COMPILARE';

const EXTERNAL_MEDIA_CONFIG = {
  provider: 'cloudinary',
  cloudName: 'wdfsa7tx',
  uploadPreset: 'mani_unsigned',
  folder: 'mani-nel-mondo'
};

function isExternalMediaConfigured(config) {
  const data = config && typeof config === 'object' ? config : {};
  return ['cloudName', 'uploadPreset'].every(field => typeof data[field] === 'string' && data[field].trim() !== '' && !data[field].includes(MEDIA_CONFIG_PLACEHOLDER));
}

function createCloudinaryMediaStorage(config = EXTERNAL_MEDIA_CONFIG, fetchImpl) {
  const doFetch = fetchImpl || ((...args) => globalThis.fetch(...args));
  return {
    name: 'cloudinary',

    async upload(file, meta = {}) {
      if (!isExternalMediaConfigured(config)) return { ok: false, errors: ['Spazio foto/video esterno non ancora configurato: servono nome cloud e preset di caricamento.'] };
      if (!file) return { ok: false, errors: ['Nessun file da caricare.'] };
      const form = new FormData();
      form.append('file', file);
      form.append('upload_preset', config.uploadPreset);
      if (meta.folder) form.append('folder', String(meta.folder));
      try {
        const response = await doFetch(`https://api.cloudinary.com/v1_1/${encodeURIComponent(config.cloudName)}/auto/upload`, { method: 'POST', body: form });
        const payload = typeof response?.json === 'function' ? await response.json().catch(() => null) : null;
        if (!response?.ok || !payload?.secure_url) return { ok: false, errors: ['Caricamento non riuscito: riprova.'] };
        return { ok: true, errors: [], remoteUrl: payload.secure_url, publicId: payload.public_id || null, provider: 'cloudinary' };
      } catch { return { ok: false, errors: ['Connessione assente: il caricamento riesce quando sei online.'] }; }
    },

    async remove() {
      // La cancellazione remota richiede una firma lato server: dall'app
      // si scollega la scheda, la pulizia vera si fa nella console.
      return { ok: false, errors: ['La cancellazione remota si fa dalla console del servizio: qui scollego solo la scheda.'] };
    }
  };
}

function createUnconfiguredMediaStorage() {
  return {
    name: 'non-configurato',
    async upload() {
      return { ok: false, errors: ['Spazio foto/video esterno non ancora configurato: il file resta sul dispositivo.'] };
    },
    async remove() {
      return { ok: false, errors: ['Spazio foto/video esterno non ancora configurato.'] };
    }
  };
}

const STORY_TTL_MS = 24 * 60 * 60 * 1000;
const STORY_MAX_VIDEO_SEC = 60;
const STORY_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

function storyExpiresAt(createdAt) {
  const start = new Date(createdAt || Date.now()).getTime();
  return new Date(start + STORY_TTL_MS).toISOString();
}

function isStoryExpired(story, now = new Date()) {
  if (!story?.expiresAt) return true;
  return new Date(story.expiresAt).getTime() <= new Date(now).getTime();
}

function validateStoryMedia(mediaType, fileMeta) {
  const data = fileMeta && typeof fileMeta === 'object' ? fileMeta : {};
  const errors = [];
  const type = String(data.type ?? '');
  if (mediaType === 'foto') {
    if (!type.startsWith('image/')) errors.push('Scegli una foto valida.');
    if (type.startsWith('image/') && !STORY_IMAGE_TYPES.includes(type)) errors.push('Formato foto non supportato: usa JPG, PNG o WebP.');
  } else if (mediaType === 'video') {
    errors.push(...validateVideoFile(data));
    if (Number.isFinite(Number(data.durationSec)) && Number(data.durationSec) > STORY_MAX_VIDEO_SEC) errors.push('Video troppo lungo per una storia: massimo 60 secondi.');
  } else {
    errors.push('La storia deve essere una foto o un video.');
  }
  const size = Number(data.size);
  if (mediaType === 'foto' && Number.isFinite(size) && size > 25 * 1024 * 1024) errors.push('Foto troppo grande: massimo 25 MB.');
  return errors;
}

function createStoryService(dataStore, options = {}) {
  if (!dataStore) throw new Error('createStoryService richiede l’archivio dati unico (Blocco 4).');
  // URL oggetto di sessione per vedere le proprie storie su questo
  // dispositivo; con lo spazio esterno attivo diventa l'URL remoto.
  const sessionUrls = new Map();
  const mediaStorage = options.storageAdapter || null;

  return {
    createStory(input, fileMeta) {
      const mediaType = input?.mediaType;
      const errors = [...validateStoryMedia(mediaType, fileMeta || {})];
      if (!String(input?.ownerName ?? '').trim()) errors.push('Manca l’autore della storia.');
      if (String(input?.caption ?? '').length > 200) errors.push('Testo della storia troppo lungo: massimo 200 caratteri.');
      if (errors.length) return { ok: false, errors };
      const now = new Date();
      const result = dataStore.insert('stories', {
        ownerId: String(input.ownerId || 'locale'),
        ownerName: String(input.ownerName).trim(),
        occupation: String(input.occupation || ''),
        country: String(input.country || ''),
        mediaType,
        mimeType: String(fileMeta?.type || ''),
        sizeBytes: Number(fileMeta?.size || 0),
        durationSec: Number.isFinite(Number(fileMeta?.durationSec)) ? Number(fileMeta.durationSec) : null,
        caption: String(input.caption || '').trim(),
        storage: 'dispositivo',
        remoteUrl: null,
        views: [],
        createdAt: now.toISOString(),
        expiresAt: storyExpiresAt(now)
      });
      return result;
    },

    attachLocalBlob(storyId, objectUrl) {
      if (!storyId || !objectUrl) return { ok: false, errors: ['Storia o anteprima mancanti.'] };
      if (!dataStore.getById('stories', storyId)) return { ok: false, errors: ['Storia non trovata.'] };
      sessionUrls.set(storyId, String(objectUrl));
      return { ok: true, errors: [] };
    },

    async uploadStory(storyId, file) {
      const story = dataStore.getById('stories', storyId);
      if (!story) return { ok: false, errors: ['Storia non trovata.'] };
      if (!mediaStorage) return { ok: false, errors: ['Spazio foto/video esterno non ancora configurato: la storia resta sul dispositivo.'] };
      const result = await mediaStorage.upload(file, { folder: 'mani-nel-mondo/storie' });
      if (!result.ok) return result;
      return dataStore.update('stories', storyId, { storage: mediaStorage.name, remoteUrl: result.remoteUrl, remoteId: result.publicId || null });
    },

    storyUrl(story) {
      if (!story) return null;
      if (story.remoteUrl) return story.remoteUrl;
      return sessionUrls.get(story.id) || null;
    },

    listActiveStories(now = new Date()) {
      return dataStore.list('stories').filter(story => !isStoryExpired(story, now));
    },

    listExpiredStories(now = new Date()) {
      return dataStore.list('stories').filter(story => isStoryExpired(story, now));
    },

    viewStory(storyId, viewerId) {
      const story = dataStore.getById('stories', storyId);
      if (!story) return { ok: false, errors: ['Storia non trovata.'] };
      if (isStoryExpired(story)) return { ok: false, errors: ['Questa storia è scaduta.'] };
      const viewer = String(viewerId || 'anonimo');
      const views = Array.isArray(story.views) ? story.views : [];
      if (views.includes(viewer)) return { ok: true, errors: [], item: story, viewCount: views.length };
      const updated = dataStore.update('stories', storyId, { views: [...views, viewer] });
      return { ok: true, errors: [], item: updated.item, viewCount: views.length + 1 };
    },

    storyViewCount(story) {
      return Array.isArray(story?.views) ? story.views.length : 0;
    },

    removeStory(storyId) {
      sessionUrls.delete(storyId);
      return dataStore.remove('stories', storyId);
    }
  };
}

function validateVideoRecord(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.title ?? '').trim()) errors.push('Inserisci un titolo per il video.');
  if (String(data.title ?? '').length > 90) errors.push('Titolo troppo lungo: massimo 90 caratteri.');
  if (data.state !== undefined && !VIDEO_STATES.includes(data.state)) errors.push('Stato video non valido.');
  return errors;
}

function createMediaService(dataStore, options = {}) {
  if (!dataStore) throw new Error('createMediaService richiede l’archivio dati unico (Blocco 4).');
  // Registro di sessione: id video -> URL oggetto locale. Non viene
  // salvato: alla chiusura dell'app gli URL oggetto scadono, la scheda
  // video resta nell'archivio con stato "locale".
  const sessionUrls = new Map();
  const mediaStorage = options.storageAdapter || null;

  return {
    registerVideo(input, fileMeta) {
      const errors = [...validateVideoRecord(input), ...validateVideoFile(fileMeta || {})];
      if (errors.length) return { ok: false, errors };
      const record = {
        title: String(input.title).trim(),
        ownerId: String(input.ownerId || 'locale'),
        ownerName: String(input.ownerName || ''),
        occupation: String(input.occupation || ''),
        country: String(input.country || ''),
        mimeType: String(fileMeta?.type || ''),
        sizeBytes: Number(fileMeta?.size || 0),
        durationSec: Number.isFinite(Number(fileMeta?.durationSec)) ? Number(fileMeta.durationSec) : null,
        state: 'locale',
        storage: 'dispositivo',
        remoteUrl: null
      };
      const result = dataStore.insert('videos', record);
      if (!result.ok) return result;
      return { ok: true, errors: [], item: result.item };
    },

    attachLocalBlob(videoId, objectUrl) {
      if (!videoId || !objectUrl) return { ok: false, errors: ['Video o anteprima mancanti.'] };
      if (!dataStore.getById('videos', videoId)) return { ok: false, errors: ['Scheda video non trovata.'] };
      sessionUrls.set(videoId, String(objectUrl));
      return { ok: true, errors: [] };
    },

    async uploadVideo(videoId, file) {
      const video = dataStore.getById('videos', videoId);
      if (!video) return { ok: false, errors: ['Scheda video non trovata.'] };
      if (!mediaStorage) return { ok: false, errors: ['Spazio foto/video esterno non ancora configurato: il video resta sul dispositivo.'] };
      const result = await mediaStorage.upload(file, { folder: 'mani-nel-mondo/video' });
      if (!result.ok) return result;
      return dataStore.update('videos', videoId, { storage: mediaStorage.name, remoteUrl: result.remoteUrl, remoteId: result.publicId || null, state: 'in-revisione' });
    },

    playbackUrl(video) {
      if (!video) return null;
      if (video.remoteUrl) return video.remoteUrl;
      return sessionUrls.get(video.id) || null;
    },

    listVideos(filter) {
      const items = dataStore.list('videos');
      return typeof filter === 'function' ? items.filter(filter) : items;
    },

    setVideoState(videoId, state) {
      if (!VIDEO_STATES.includes(state)) return { ok: false, errors: ['Stato video non valido.'] };
      return dataStore.update('videos', videoId, { state });
    },

    removeVideo(videoId) {
      sessionUrls.delete(videoId);
      return dataStore.remove('videos', videoId);
    }
  };
}

;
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

const AGORA_CONFIG_PLACEHOLDER = 'DA COMPILARE';

const AGORA_CONFIG = {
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
const AGORA_PROVA_UID = 1001;

const AGORA_PROVA_CONFIG = {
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
const AGORA_PROVA_VIEWER_UID = 1002;

const AGORA_PROVA_VIEWER_CONFIG = {
  appId: AGORA_CONFIG.appId,
  channel: 'mani-live-prova',
  token: '007eJxTYEhw7LNktmdXf31DNu6y2uSNcnOr31TeneYsbNhTMHvGzVYFhsQUI9NUi6Qkg8S0NBNDM0tL0+TE1CRTAwtzkxSz5NTkt3v0sxsCGRkefpVmYWJgBEMQn58hNzEvUzcnsyxVt6AovyyRgYEJLsnCYGhgYAQA2Oglng==',
  tokenProviderUrl: '',
  appCertificateEnabled: true
};

// Solo l'App ID è indispensabile per dire che Agora è collegato: il
// token ha il suo stato separato (agoraConfigStatus), perché con il
// certificato attivo una diretta vera parte solo con un token valido.
const AGORA_REQUIRED_FIELDS = ['appId'];

function agoraFieldReady(value) {
  return typeof value === 'string' && value.trim() !== '' && !value.includes(AGORA_CONFIG_PLACEHOLDER);
}

function isAgoraConfigured(config) {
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
function agoraTokenMode(config) {
  const data = config && typeof config === 'object' ? config : {};
  if (agoraFieldReady(data.tokenProviderUrl)) return 'provider';
  if (agoraFieldReady(data.token)) return 'statico';
  if (data.appCertificateEnabled === false) return 'non-richiesto';
  return 'mancante';
}

function agoraConfigStatus(config) {
  const data = config && typeof config === 'object' ? config : {};
  const missing = AGORA_REQUIRED_FIELDS.filter(field => !agoraFieldReady(data[field]));
  return { configured: missing.length === 0, missing, tokenMode: agoraTokenMode(data) };
}

;
// Livello servizi DIRETTE — fondamenta Blocco 3 della versione definitiva.
//
// Interfaccia del servizio dirette: creazione, stati (programmata ->
// in-diretta -> conclusa), commenti in tempo reale sull'archivio dati
// unico (Blocco 4). Lo streaming video vero passa da un provider
// dedicato tramite l'interfaccia StreamingProvider:
//   start(diretta) -> { streamId, playbackUrl, mode }
//   stop(diretta)  -> { ok }
// Adapter disponibili in questo file:
//   - LOCALE SIMULATO (predefinito): dichiara mode "locale-simulato",
//     nessun video viene trasmesso e playbackUrl è null.
//   - AGORA (createAgoraStreamingProvider): provider vero scelto da
//     Ivan, account gratuito attivo e App ID inserito in
//     src/agora-config.js. Senza token valido o senza rete ripiega
//     sull'adapter locale dichiarato: la simulazione è dichiarata
//     in app e nel risultato (campo fallback), mai nascosta.


const LIVE_STATES = ['programmata', 'in-diretta', 'conclusa'];

function validateLive(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.title ?? '').trim()) errors.push('Dai un titolo alla diretta.');
  if (String(data.title ?? '').length > 90) errors.push('Titolo troppo lungo: massimo 90 caratteri.');
  if (!String(data.hostName ?? '').trim()) errors.push('Indica chi tiene la diretta.');
  if (data.state !== undefined && !LIVE_STATES.includes(data.state)) errors.push('Stato diretta non valido.');
  return errors;
}

function createLocalStreamingProvider() {
  return {
    name: 'locale-simulato',
    async start() {
      return { streamId: null, playbackUrl: null, mode: 'locale-simulato' };
    },
    async stop() {
      return { ok: true, mode: 'locale-simulato' };
    }
  };
}

// ---------------------------------------------------------------------
// ADAPTER AGORA — streaming vero, stessa interfaccia StreamingProvider.
//
// L'SDK Web ufficiale di Agora (agora-rtc-sdk-ng, oggetto globale
// AgoraRTC) viene caricato in modo pigro dallo script ufficiale sulla
// rete CDN di Agora SOLO quando parte una diretta vera: la build non
// include l'SDK. Ripieghi dichiarati, mai errori bloccanti per le
// schermate — in ogni ripiego il risultato ha mode «locale-simulato»
// e il campo fallback con il motivo:
//   configurazione assente          -> «agora-non-configurato»
//   token mancante (certificato su) -> «token-mancante»
//   SDK non raggiungibile (no rete) -> «sdk-non-raggiungibile»
//   ingresso nel canale fallito     -> «connessione-agora-non-riuscita»
// playbackUrl resta null anche con Agora: gli spettatori guardano la
// diretta dentro l'app tramite lo stesso SDK (joinAsViewer), non
// esiste un indirizzo pubblico di riproduzione.
// Oltre a start/stop, per la schermata della diretta:
//   joinAsViewer(diretta, opzioni): entra come spettatore (ruolo
//     «audience»), non pubblica nulla e si sottoscrive ai flussi del
//     conduttore appena arrivano;
//   on(evento, gestore): eventi del canale «user-joined»,
//     «user-left», «user-published», «user-unpublished»;
//   getSession(): sessione corrente oppure null.
// opzioni di ingresso (start e joinAsViewer): uid, token (vince sulla
// configurazione), localElement (anteprima video del conduttore),
// remoteElement (video del conduttore per gli spettatori).

const AGORA_SDK_VERSION = '4.22.0';
const AGORA_SDK_URL = `https://download.agora.io/sdk/release/AgoraRTC_N-${AGORA_SDK_VERSION}.js`;

function agoraDefaultDocument() {
  try { return typeof document !== 'undefined' ? document : null; } catch { return null; }
}

function agoraSdkPresent() {
  const sdk = globalThis.AgoraRTC;
  return sdk && typeof sdk.createClient === 'function' ? sdk : null;
}

// Caricamento pigro dell'SDK dallo script ufficiale. Restituisce null
// se non c'è un documento (ambiente di prova), se la rete manca o se
// lo script fallisce: chi chiama ripiega sul locale dichiarato.
function loadAgoraSdk(doc = agoraDefaultDocument()) {
  const present = agoraSdkPresent();
  if (present) return Promise.resolve(present);
  if (!doc || typeof doc.createElement !== 'function') return Promise.resolve(null);
  return new Promise(resolve => {
    const script = doc.createElement('script');
    script.src = AGORA_SDK_URL;
    script.onload = () => resolve(agoraSdkPresent());
    script.onerror = () => resolve(null);
    (doc.head || doc.documentElement).appendChild(script);
  }).catch(() => null);
}

// Nome del canale di una diretta: quello fissato in configurazione,
// altrimenti ricavato dall'identificativo della diretta. Agora accetta
// lettere, cifre e pochi simboli, massimo 64 caratteri: gli altri
// caratteri vengono sostituiti con trattini.
function agoraChannelForLive(config, diretta) {
  const data = config && typeof config === 'object' ? config : {};
  const fixed = typeof data.channel === 'string' ? data.channel.trim() : '';
  const raw = fixed || `mani-live-${String(diretta?.id || diretta?.hostId || 'generale')}`;
  return raw.replace(/[^a-zA-Z0-9 !#$%&()+\-:;<=>.?@[\]^_`{|}~]/g, '-').slice(0, 64);
}

// Risoluzione del token secondo la configurazione (vedi
// src/agora-config.js): statico da Console, oppure dal generatore
// lato server (tokenProviderUrl: il generatore è pronto nella
// cartella «token-server/» del progetto, va solo pubblicato e il suo
// indirizzo messo in configurazione), oppure nessun token se il
// certificato fosse spento. Se il generatore non risponde o non
// restituisce un token, il risultato è «token mancante» e chi chiama
// ripiega sul locale dichiarato simulato.
async function resolveAgoraToken(config, request, fetchImpl) {
  const mode = agoraTokenMode(config);
  if (mode === 'statico') return { ok: true, token: String(config.token).trim() };
  if (mode === 'non-richiesto') return { ok: true, token: null };
  if (mode === 'provider') {
    try {
      const response = await fetchImpl(String(config.tokenProviderUrl).trim(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // «channelName» è il nome atteso dal generatore in
        // token-server/; «channel» resta per compatibilità.
        body: JSON.stringify({ ...request, channelName: request.channel })
      });
      const payload = response && typeof response.json === 'function' ? await response.json().catch(() => null) : null;
      if (response && response.ok && payload && typeof payload.token === 'string' && payload.token.trim()) {
        return { ok: true, token: payload.token.trim() };
      }
    } catch { /* generatore non raggiungibile: trattato come token mancante */ }
  }
  return { ok: false, token: null };
}

function createAgoraStreamingProvider(config = AGORA_CONFIG, options = {}) {
  const cfg = config && typeof config === 'object' ? config : AGORA_CONFIG;
  const localFallback = createLocalStreamingProvider();
  const doFetch = options.fetchImpl || ((...args) => globalThis.fetch(...args));
  const listeners = new Map();
  let session = null;

  function emit(event, payload) {
    for (const handler of listeners.get(event) || []) {
      try { handler(payload); } catch { /* un gestore rotto non ferma la diretta */ }
    }
  }

  async function fallbackStart(diretta, reason) {
    const result = await localFallback.start(diretta);
    return { ...result, fallback: reason };
  }

  async function closeTracks(joined) {
    for (const track of [joined?.localAudioTrack, joined?.localVideoTrack]) {
      try { track?.stop?.(); } catch { /* traccia già chiusa */ }
      try { track?.close?.(); } catch { /* traccia già chiusa */ }
    }
  }

  async function leaveSession() {
    if (!session) return;
    const current = session;
    session = null;
    await closeTracks(current);
    try { await current.client.leave(); } catch { /* uscita già avvenuta */ }
  }

  async function joinSession(diretta, joinOptions = {}) {
    const role = joinOptions.role === 'audience' ? 'audience' : 'host';
    if (session) await leaveSession();
    if (!isAgoraConfigured(cfg)) return fallbackStart(diretta, 'agora-non-configurato');
    const channel = agoraChannelForLive(cfg, diretta);
    const uid = joinOptions.uid ?? diretta?.hostId ?? null;
    const tokenConfig = joinOptions.token ? { ...cfg, token: joinOptions.token } : cfg;
    const tokenResult = await resolveAgoraToken(tokenConfig, { channel, uid, role }, doFetch);
    if (!tokenResult.ok) return fallbackStart(diretta, 'token-mancante');
    const sdk = options.sdk || await (options.loadSdk ? options.loadSdk() : loadAgoraSdk());
    if (!sdk || typeof sdk.createClient !== 'function') return fallbackStart(diretta, 'sdk-non-raggiungibile');
    let joined = null;
    try {
      const client = sdk.createClient({ mode: 'live', codec: 'vp8' });
      joined = { client, channel, uid: null, role, localAudioTrack: null, localVideoTrack: null, remoteUsers: new Map() };
      client.on('user-joined', user => {
        joined.remoteUsers.set(user?.uid, user);
        emit('user-joined', { user, channel });
      });
      client.on('user-left', user => {
        joined.remoteUsers.delete(user?.uid);
        emit('user-left', { user, channel });
      });
      client.on('user-published', async (user, mediaType) => {
        joined.remoteUsers.set(user?.uid, user);
        try { await client.subscribe(user, mediaType); } catch { /* flusso non disponibile */ }
        if (mediaType === 'video' && joinOptions.remoteElement && user?.videoTrack) {
          try { user.videoTrack.play(joinOptions.remoteElement); } catch { /* anteprima non disponibile */ }
        }
        if (mediaType === 'audio' && user?.audioTrack) {
          try { user.audioTrack.play(); } catch { /* audio non disponibile */ }
        }
        emit('user-published', { user, mediaType, channel });
      });
      client.on('user-unpublished', (user, mediaType) => {
        emit('user-unpublished', { user, mediaType, channel });
      });
      if (typeof client.setClientRole === 'function') await client.setClientRole(role);
      joined.uid = await client.join(cfg.appId, channel, tokenResult.token, uid);
      if (role === 'host') {
        // Conduttore: pubblica microfono e telecamera nel canale.
        joined.localAudioTrack = await sdk.createMicrophoneAudioTrack();
        joined.localVideoTrack = await sdk.createCameraVideoTrack();
        if (joinOptions.localElement && joined.localVideoTrack) {
          try { joined.localVideoTrack.play(joinOptions.localElement); } catch { /* anteprima non disponibile */ }
        }
        await client.publish([joined.localAudioTrack, joined.localVideoTrack]);
      }
      session = joined;
      return { streamId: channel, playbackUrl: null, mode: 'agora', channel, uid: joined.uid, role };
    } catch {
      if (joined) {
        await closeTracks(joined);
        try { await joined.client.leave(); } catch { /* mai entrato davvero */ }
      }
      return fallbackStart(diretta, 'connessione-agora-non-riuscita');
    }
  }

  return {
    name: 'agora',

    on(event, handler) {
      if (!listeners.has(event)) listeners.set(event, new Set());
      listeners.get(event).add(handler);
      return () => listeners.get(event)?.delete(handler);
    },

    getSession() {
      if (!session) return null;
      return { channel: session.channel, uid: session.uid, role: session.role, remoteUsers: [...session.remoteUsers.values()] };
    },

    // StreamingProvider: avvio della diretta del conduttore.
    async start(diretta, joinOptions = {}) {
      return joinSession(diretta, { ...joinOptions, role: 'host' });
    },

    // Spettatore: entra nel canale senza pubblicare e si sottoscrive
    // ai flussi del conduttore (vedi evento «user-published»).
    async joinAsViewer(diretta, joinOptions = {}) {
      return joinSession(diretta, { ...joinOptions, role: 'audience' });
    },

    // StreamingProvider: chiusura. Senza sessione Agora (diretta
    // ripiegata sul locale) risponde l'adapter locale dichiarato.
    async stop() {
      if (!session) return localFallback.stop();
      await leaveSession();
      return { ok: true, mode: 'agora' };
    }
  };
}

function createLiveService(dataStore, streamingProvider = createLocalStreamingProvider()) {
  if (!dataStore) throw new Error('createLiveService richiede l’archivio dati unico (Blocco 4).');
  const provider = streamingProvider || createLocalStreamingProvider();

  return {
    providerName: provider.name,

    async startLive(input) {
      const errors = validateLive(input);
      if (errors.length) return { ok: false, errors };
      const inserted = dataStore.insert('lives', {
        title: String(input.title).trim(),
        hostId: String(input.hostId || 'locale'),
        hostName: String(input.hostName).trim(),
        occupation: String(input.occupation || ''),
        country: String(input.country || ''),
        state: 'programmata',
        streamId: null,
        playbackUrl: null,
        streamMode: provider.name,
        startedAt: null,
        endedAt: null
      });
      if (!inserted.ok) return inserted;
      const stream = await provider.start(inserted.item);
      const updated = dataStore.update('lives', inserted.item.id, {
        state: 'in-diretta',
        streamId: stream.streamId ?? null,
        playbackUrl: stream.playbackUrl ?? null,
        streamMode: stream.mode || provider.name,
        startedAt: new Date().toISOString()
      });
      const live = updated.item || inserted.item;
      // Notifiche «collega in diretta»: ogni seguace del conduttore
      // riceve una notifica nell'archivio dati. Nel cloud le stesse
      // notifiche diventeranno push (FCM) senza cambiare le schermate.
      const followers = dataStore.query('follows', f => f.followedId === live.hostId);
      for (const follow of followers) {
        dataStore.insert('notifications', {
          userId: follow.followerId,
          type: 'collega-in-diretta',
          liveId: live.id,
          hostId: live.hostId,
          hostName: live.hostName,
          text: `${live.hostName} è in diretta ora: «${live.title}».`,
          read: false
        });
      }
      return { ok: true, errors: [], item: live, notificationsSent: followers.length };
    },

    async endLive(liveId) {
      const live = dataStore.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      if (live.state !== 'in-diretta') return { ok: false, errors: ['La diretta non è in corso.'] };
      await provider.stop(live);
      const updated = dataStore.update('lives', liveId, { state: 'conclusa', endedAt: new Date().toISOString() });
      return { ok: true, errors: [], item: updated.item };
    },

    getLive(liveId) {
      return dataStore.getById('lives', liveId);
    },

    followColleague(followerId, followedId) {
      const existing = dataStore.query('follows', f => f.followerId === followerId && f.followedId === followedId);
      if (existing.length) return { ok: true, errors: [], item: existing[0], alreadyFollowing: true };
      return dataStore.insert('follows', { followerId: String(followerId || ''), followedId: String(followedId || '') });
    },

    unfollowColleague(followerId, followedId) {
      const existing = dataStore.query('follows', f => f.followerId === followerId && f.followedId === followedId);
      if (!existing.length) return { ok: false, errors: ['Non segui questo collega.'] };
      return dataStore.remove('follows', existing[0].id);
    },

    isFollowing(followerId, followedId) {
      return dataStore.query('follows', f => f.followerId === followerId && f.followedId === followedId).length > 0;
    },

    listFollowers(userId) {
      return dataStore.query('follows', f => f.followedId === userId);
    },

    listFollowing(userId) {
      return dataStore.query('follows', f => f.followerId === userId);
    },

    listNotifications(userId) {
      return dataStore.query('notifications', n => n.userId === userId);
    },

    unreadNotificationCount(userId) {
      return dataStore.query('notifications', n => n.userId === userId && !n.read).length;
    },

    markNotificationRead(notificationId) {
      return dataStore.update('notifications', notificationId, { read: true });
    },

    markAllNotificationsRead(userId) {
      const unread = dataStore.query('notifications', n => n.userId === userId && !n.read);
      for (const notification of unread) dataStore.update('notifications', notification.id, { read: true });
      return { ok: true, errors: [], count: unread.length };
    },

    listLives(stateFilter) {
      const items = dataStore.list('lives');
      return stateFilter ? items.filter(live => live.state === stateFilter) : items;
    },

    addLiveComment(liveId, input) {
      const live = dataStore.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      if (live.state !== 'in-diretta') return { ok: false, errors: ['I commenti sono aperti solo durante la diretta.'] };
      return dataStore.insert('messages', {
        fromId: String(input?.fromId || 'locale'),
        authorName: String(input?.authorName || ''),
        text: String(input?.text || ''),
        liveId,
        kind: 'commento-diretta'
      });
    },

    listLiveComments(liveId) {
      // L'archivio restituisce dai più recenti: inverto per avere l'ordine
      // di arrivo, poi ordino per data (stabile: a pari data resta l'ordine
      // di arrivo, anche per commenti nello stesso millisecondo).
      return dataStore.query('messages', message => message.liveId === liveId)
        .slice()
        .reverse()
        .sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));
    }
  };
}

;
// CONFIGURAZIONE FIREBASE — innesto cloud della versione definitiva.
//
// Stato reale (2026-12-26): il progetto Firebase «mani-nel-mondo» ESISTE
// (creato con l'account Google di Ivan, piano gratuito Spark).
// Servizi attivi nel progetto: Authentication (email/password) e
// Firestore (sede eur3, Europa, modalità di produzione).
// Firebase Storage NON è attivo: su Spark non si può attivare (richiede
// il piano Blaze con fatturazione). Per foto e video Ivan ha deciso
// «spazio gratuito a parte» (vedi src/media.js e il piano, Blocco 2):
// il campo storageBucket qui sotto è quello assegnato da Firebase alla
// registrazione dell'app Web, ma il servizio Storage resta spento
// finché il progetto è su Spark.
//
// CONFIGURAZIONE VERA INSERITA (2026-12-26): l'app Web «Mani nel Mondo
// Web» è stata registrata nella Console Firebase del progetto
// «mani-nel-mondo» e i valori qui sotto sono quelli ufficiali mostrati
// dalla Console. Sono chiavi pubbliche di configurazione dell'app (come
// in ogni app Firebase per il web): identificano il progetto, NON sono
// password e NON danno accesso da sole — la protezione vera sta nelle
// regole di sicurezza Firestore (file firestore.rules alla radice del
// progetto, da applicare in Console) e nelle regole di Authentication.
// Con questi valori isFirebaseConfigured() restituisce true e all'avvio
// l'app prepara il backend cloud (src/firebase.js).

const FIREBASE_CONFIG_PLACEHOLDER = 'DA COMPILARE dalla Console Firebase';

const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyAoSAhBhdk1bUZoFKFLnlswPKWj94b00NA',
  authDomain: 'mani-nel-mondo.firebaseapp.com',
  projectId: 'mani-nel-mondo',
  storageBucket: 'mani-nel-mondo.firebasestorage.app',
  messagingSenderId: '238225398946',
  appId: '1:238225398946:web:284f9d655404d434b90bfb'
};

// Campi indispensabili per accendere l'innesto cloud (Auth + Firestore).
// storageBucket e messagingSenderId non sono richiesti: Storage resta
// fuori (spazio media esterno) e le push FCM arrivano in un passo dopo.
const FIREBASE_REQUIRED_FIELDS = ['apiKey', 'authDomain', 'projectId', 'appId'];

function isFirebaseConfigured(config) {
  const data = config && typeof config === 'object' ? config : {};
  return FIREBASE_REQUIRED_FIELDS.every(field => {
    const value = data[field];
    return typeof value === 'string' && value.trim() !== '' && !value.includes(FIREBASE_CONFIG_PLACEHOLDER);
  });
}

function firebaseConfigStatus(config) {
  const data = config && typeof config === 'object' ? config : {};
  const missing = FIREBASE_REQUIRED_FIELDS.filter(field => {
    const value = data[field];
    return typeof value !== 'string' || value.trim() === '' || value.includes(FIREBASE_CONFIG_PLACEHOLDER);
  });
  return { configured: missing.length === 0, missing };
}

;
// ADAPTER FIREBASE — innesto cloud della versione definitiva.
//
// Stato reale (2026-12-26): il progetto Firebase «mani-nel-mondo» esiste
// (piano Spark, account di Ivan). Authentication email/password ATTIVA,
// Firestore ATTIVO (eur3, produzione). Firebase Storage NON è attivo
// (su Spark richiede Blaze): foto e video vanno sullo spazio gratuito
// esterno preparato in src/media.js, non qui.
//
// Questo modulo mette gli adapter cloud DIETRO le stesse interfacce
// degli adapter locali:
// - createFirebaseAccountService: stessa interfaccia di src/account.js
//   (register/login/logout/currentUser/updateProfile/changePassword/
//   deleteAccount), con i profili salvati nella collezione «profiles»
//   di Firestore e le credenziali gestite da Firebase Auth.
// - createFirestoreDataStore: stessi nomi e stessi risultati di
//   src/store.js (insert/getById/list/query/update/remove/count/
//   clearAll, stesse collezioni e stessi validatori). Differenza
//   dichiarata: i metodi Firestore sono ASINCRONI (restituiscono
//   Promise), quelli locali sono sincroni.
// - createCloudMediaService / createCloudStoryService /
//   createCloudLiveService: versioni asincrone dei servizi di
//   src/media.js e src/live.js, costruite sull'adapter Firestore.
//   Stesse regole e stessi risultati dei servizi locali, ma ogni
//   metodo che tocca l'archivio restituisce una Promise. Le schermate
//   (src/app.js) attendono i servizi con await: con gli adapter
//   locali il comportamento resta identico, perché attendere un
//   valore già pronto non cambia il risultato.
//
// Attivazione: solo se la configurazione in src/firebase-config.js è
// compilata (isFirebaseConfigured). L'SDK Firebase viene caricato in
// modo pigro dagli script ufficiali Google SOLO a configurazione
// compilata: senza rete, o con i segnaposto, initFirebase restituisce
// null e createBackendServices ripiega sugli adapter locali. La build
// non dipende dall'SDK: nessun pacchetto è incluso nel bundle.






const FIREBASE_SDK_VERSION = '10.12.5';

const FIREBASE_SDK_URLS = [
  `https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-app-compat.js`,
  `https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-auth-compat.js`,
  `https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-firestore-compat.js`
];

function fbDefaultDocument() {
  try { return typeof document !== 'undefined' ? document : null; } catch { return null; }
}

function fbSdkPresent() {
  const sdk = globalThis.firebase;
  return sdk && typeof sdk.initializeApp === 'function' && typeof sdk.auth === 'function' && typeof sdk.firestore === 'function' ? sdk : null;
}

// Caricamento pigro dell'SDK dagli script ufficiali (build «compat»,
// pensate per le pagine classiche). Restituisce null se non c'è un
// documento (ambiente test), se la rete manca o se lo script fallisce:
// chi chiama ripiega sul locale, mai un errore bloccante.
function loadFirebaseSdk(doc = fbDefaultDocument()) {
  const present = fbSdkPresent();
  if (present) return Promise.resolve(present);
  if (!doc || typeof doc.createElement !== 'function') return Promise.resolve(null);
  let chain = Promise.resolve();
  for (const url of FIREBASE_SDK_URLS) {
    chain = chain.then(() => new Promise(resolve => {
      const script = doc.createElement('script');
      script.src = url;
      script.async = false;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      (doc.head || doc.documentElement).appendChild(script);
    }));
  }
  return chain.then(() => fbSdkPresent()).catch(() => null);
}

// Inizializza app + Auth + Firestore. options.sdk e options.loadSdk
// sono i punti di innesto per i test (SDK finto, nessun accesso rete).
const initFirebase = async (config = FIREBASE_CONFIG, options = {}) => {
  if (!isFirebaseConfigured(config)) return null;
  const sdk = options.sdk || await (options.loadSdk ? options.loadSdk() : loadFirebaseSdk());
  if (!sdk || typeof sdk.initializeApp !== 'function') return null;
  try {
    const app = Array.isArray(sdk.apps) && sdk.apps.length ? sdk.app() : sdk.initializeApp(config);
    return { app, auth: sdk.auth(), db: sdk.firestore() };
  } catch { return null; }
};

const FB_AUTH_ERRORS = {
  'auth/email-already-in-use': 'Esiste già un account con questa email.',
  'auth/invalid-email': 'Email non valida: controlla il formato.',
  'auth/weak-password': 'Password troppo debole: scegline una più lunga.',
  'auth/user-not-found': 'Nessun account con questa email.',
  'auth/wrong-password': 'Password non corretta.',
  'auth/invalid-credential': 'Email o password non corretti.',
  'auth/too-many-requests': 'Troppi tentativi: riprova tra qualche minuto.',
  'auth/network-request-failed': 'Connessione assente: riprova quando sei online.',
  'auth/requires-recent-login': 'Per sicurezza, esci e rientra prima di questa operazione.'
};

function fbAuthError(error) {
  const code = error && typeof error.code === 'string' ? error.code : '';
  return [FB_AUTH_ERRORS[code] || 'Operazione non riuscita: riprova.'];
}

function fbPublicProfile(uid, data, authUser) {
  const source = data && typeof data === 'object' ? data : {};
  return {
    id: uid,
    email: source.email || authUser?.email || '',
    name: source.name || authUser?.displayName || '',
    occupation: source.occupation || '',
    country: source.country || '',
    bio: source.bio || '',
    createdAt: source.createdAt || '',
    updatedAt: source.updatedAt || ''
  };
}

function createFirebaseAccountService(auth, db) {
  if (!auth || !db) throw new Error('createFirebaseAccountService richiede Auth e Firestore.');
  let cachedProfile = null;
  const profiles = () => db.collection('profiles');
  const authUser = () => auth.currentUser || null;

  const loadProfile = async uid => {
    const snap = await profiles().doc(uid).get();
    return snap && snap.exists ? fbPublicProfile(uid, snap.data()) : null;
  };

  return {
    async register(input) {
      const errors = validateRegistration(input);
      if (errors.length) return { ok: false, errors };
      try {
        const credential = await auth.createUserWithEmailAndPassword(String(input.email).trim(), String(input.password));
        const user = credential.user;
        const now = new Date().toISOString();
        const profile = {
          email: String(input.email).trim().toLowerCase(),
          name: String(input.name).trim(),
          occupation: String(input.occupation).trim(),
          country: String(input.country).trim(),
          bio: '',
          createdAt: now,
          updatedAt: now
        };
        await profiles().doc(user.uid).set(profile);
        if (typeof user.updateProfile === 'function') await user.updateProfile({ displayName: profile.name });
        cachedProfile = fbPublicProfile(user.uid, profile, user);
        return { ok: true, errors: [], user: cachedProfile };
      } catch (error) { return { ok: false, errors: fbAuthError(error) }; }
    },

    async login(input) {
      const errors = validateLogin(input);
      if (errors.length) return { ok: false, errors };
      try {
        const credential = await auth.signInWithEmailAndPassword(String(input.email).trim(), String(input.password));
        const user = credential.user;
        cachedProfile = (await loadProfile(user.uid)) || fbPublicProfile(user.uid, null, user);
        return { ok: true, errors: [], user: cachedProfile };
      } catch (error) { return { ok: false, errors: fbAuthError(error) }; }
    },

    async logout() {
      try { await auth.signOut(); } catch { /* sessione già chiusa */ }
      cachedProfile = null;
      return { ok: true, errors: [] };
    },

    currentUser() {
      const user = authUser();
      if (!user) return null;
      if (cachedProfile && cachedProfile.id === user.uid) return cachedProfile;
      return fbPublicProfile(user.uid, null, user);
    },

    async updateProfile(patch) {
      const errors = validateProfileUpdate(patch);
      if (errors.length) return { ok: false, errors };
      const user = authUser();
      if (!user) return { ok: false, errors: ['Devi prima accedere con il tuo account.'] };
      const clean = {};
      for (const key of ['name', 'occupation', 'country', 'bio']) {
        if (patch[key] !== undefined) clean[key] = String(patch[key]).trim();
      }
      clean.updatedAt = new Date().toISOString();
      try {
        await profiles().doc(user.uid).set(clean, { merge: true });
        if (clean.name && typeof user.updateProfile === 'function') await user.updateProfile({ displayName: clean.name });
        cachedProfile = (await loadProfile(user.uid)) || fbPublicProfile(user.uid, { ...cachedProfile, ...clean }, user);
        return { ok: true, errors: [], user: cachedProfile };
      } catch (error) { return { ok: false, errors: fbAuthError(error) }; }
    },

    async changePassword(input) {
      const user = authUser();
      if (!user) return { ok: false, errors: ['Devi prima accedere con il tuo account.'] };
      const next = String(input?.newPassword ?? '');
      if (next.length < 8) return { ok: false, errors: ['Password troppo corta: minimo 8 caratteri.'] };
      if (next.length > 128) return { ok: false, errors: ['Password troppo lunga: massimo 128 caratteri.'] };
      try {
        await user.updatePassword(next);
        return { ok: true, errors: [] };
      } catch (error) { return { ok: false, errors: fbAuthError(error) }; }
    },

    async deleteAccount() {
      const user = authUser();
      if (!user) return { ok: false, errors: ['Devi prima accedere con il tuo account.'] };
      try {
        await profiles().doc(user.uid).delete();
        await user.delete();
        cachedProfile = null;
        return { ok: true, errors: [] };
      } catch (error) { return { ok: false, errors: fbAuthError(error) }; }
    }
  };
}

const FIRESTORE_VALIDATORS = {
  jobPosts: validateJobPost,
  marketItems: validateMarketItem,
  reviews: validateReview,
  messages: validateMessage,
  follows: validateFollow,
  notifications: validateNotification,
  stories: validateStory
};

function fbRandomHex(bytes) {
  const size = bytes || 6;
  const cryptoObj = globalThis.crypto;
  if (cryptoObj?.getRandomValues) {
    const data = new Uint8Array(size);
    cryptoObj.getRandomValues(data);
    return [...data].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  let out = '';
  for (let i = 0; i < size * 2; i++) out += Math.floor(Math.random() * 16).toString(16);
  return out;
}

function createFirestoreDataStore(db) {
  if (!db) throw new Error('createFirestoreDataStore richiede Firestore.');
  const checkCollection = name => { if (!DATA_COLLECTIONS.includes(name)) throw new Error(`Collezione sconosciuta: ${name}`); };
  const coll = name => db.collection(name);
  const docToItem = doc => ({ ...(typeof doc.data === 'function' ? doc.data() : {}), id: doc.id });

  const listInternal = async collection => {
    checkCollection(collection);
    const snap = await coll(collection).get();
    const items = [];
    if (snap && typeof snap.forEach === 'function') snap.forEach(doc => items.push(docToItem(doc)));
    // Stesso ordine dell'adapter locale: dai più recenti ai più vecchi.
    return items.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
  };

  return {
    collections: [...DATA_COLLECTIONS],

    async insert(collection, record) {
      checkCollection(collection);
      const validator = FIRESTORE_VALIDATORS[collection];
      const errors = validator ? validator(record) : [];
      if (errors.length) return { ok: false, errors };
      const now = new Date().toISOString();
      const item = { ...(record || {}), id: (record && typeof record.id === 'string' && record.id) || `${collection}-${Date.now()}-${fbRandomHex(6)}`, createdAt: (record && record.createdAt) || now, updatedAt: now };
      await coll(collection).doc(item.id).set(item);
      return { ok: true, errors: [], item };
    },

    async getById(collection, id) {
      checkCollection(collection);
      const snap = await coll(collection).doc(id).get();
      return snap && snap.exists ? docToItem(snap) : null;
    },

    async list(collection) {
      return listInternal(collection);
    },

    async query(collection, predicate) {
      const items = await listInternal(collection);
      return typeof predicate === 'function' ? items.filter(predicate) : items;
    },

    async update(collection, id, patch) {
      checkCollection(collection);
      const snap = await coll(collection).doc(id).get();
      if (!snap || !snap.exists) return { ok: false, errors: ['Elemento non trovato.'] };
      const next = { ...docToItem(snap), ...(patch || {}), id, updatedAt: new Date().toISOString() };
      const validator = FIRESTORE_VALIDATORS[collection];
      const errors = validator ? validator(next) : [];
      if (errors.length) return { ok: false, errors };
      await coll(collection).doc(id).set(next);
      return { ok: true, errors: [], item: next };
    },

    async remove(collection, id) {
      checkCollection(collection);
      const snap = await coll(collection).doc(id).get();
      if (!snap || !snap.exists) return { ok: false, errors: ['Elemento non trovato.'] };
      await coll(collection).doc(id).delete();
      return { ok: true, errors: [] };
    },

    async count(collection) {
      const items = await listInternal(collection);
      return items.length;
    },

    async clearAll() {
      for (const collection of DATA_COLLECTIONS) {
        const items = await listInternal(collection);
        for (const item of items) await coll(collection).doc(item.id).delete();
      }
      return { ok: true, errors: [] };
    }
  };
}

// SERVIZI CLOUD ASINCRONI — versioni Firestore dei servizi media,
// storie e dirette. I servizi locali (src/media.js, src/live.js)
// chiamano l'archivio in modo sincrono e restano i predefiniti con
// l'adapter locale; questi hanno le stesse regole e gli stessi
// risultati, ma attendono l'archivio asincrono riga per riga. Le
// schermate li usano con await, esattamente come usano quelli locali.

function createCloudMediaService(store, options = {}) {
  if (!store) throw new Error('createCloudMediaService richiede l’archivio dati cloud (Firestore).');
  const sessionUrls = new Map();
  const mediaStorage = options.storageAdapter || null;

  return {
    async registerVideo(input, fileMeta) {
      const errors = [...validateVideoRecord(input), ...validateVideoFile(fileMeta || {})];
      if (errors.length) return { ok: false, errors };
      const record = {
        title: String(input.title).trim(),
        ownerId: String(input.ownerId || 'locale'),
        ownerName: String(input.ownerName || ''),
        occupation: String(input.occupation || ''),
        country: String(input.country || ''),
        mimeType: String(fileMeta?.type || ''),
        sizeBytes: Number(fileMeta?.size || 0),
        durationSec: Number.isFinite(Number(fileMeta?.durationSec)) ? Number(fileMeta.durationSec) : null,
        state: 'locale',
        storage: 'dispositivo',
        remoteUrl: null
      };
      const result = await store.insert('videos', record);
      if (!result.ok) return result;
      return { ok: true, errors: [], item: result.item };
    },

    async attachLocalBlob(videoId, objectUrl) {
      if (!videoId || !objectUrl) return { ok: false, errors: ['Video o anteprima mancanti.'] };
      if (!(await store.getById('videos', videoId))) return { ok: false, errors: ['Scheda video non trovata.'] };
      sessionUrls.set(videoId, String(objectUrl));
      return { ok: true, errors: [] };
    },

    async uploadVideo(videoId, file) {
      const video = await store.getById('videos', videoId);
      if (!video) return { ok: false, errors: ['Scheda video non trovata.'] };
      if (!mediaStorage) return { ok: false, errors: ['Spazio foto/video esterno non ancora configurato: il video resta sul dispositivo.'] };
      const result = await mediaStorage.upload(file, { folder: 'mani-nel-mondo/video' });
      if (!result.ok) return result;
      return store.update('videos', videoId, { storage: mediaStorage.name, remoteUrl: result.remoteUrl, remoteId: result.publicId || null, state: 'in-revisione' });
    },

    playbackUrl(video) {
      if (!video) return null;
      if (video.remoteUrl) return video.remoteUrl;
      return sessionUrls.get(video.id) || null;
    },

    async listVideos(filter) {
      const items = await store.list('videos');
      return typeof filter === 'function' ? items.filter(filter) : items;
    },

    async setVideoState(videoId, state) {
      if (!VIDEO_STATES.includes(state)) return { ok: false, errors: ['Stato video non valido.'] };
      return store.update('videos', videoId, { state });
    },

    async removeVideo(videoId) {
      sessionUrls.delete(videoId);
      return store.remove('videos', videoId);
    }
  };
}

function createCloudStoryService(store, options = {}) {
  if (!store) throw new Error('createCloudStoryService richiede l’archivio dati cloud (Firestore).');
  const sessionUrls = new Map();
  const mediaStorage = options.storageAdapter || null;

  return {
    async createStory(input, fileMeta) {
      const mediaType = input?.mediaType;
      const errors = [...validateStoryMedia(mediaType, fileMeta || {})];
      if (!String(input?.ownerName ?? '').trim()) errors.push('Manca l’autore della storia.');
      if (String(input?.caption ?? '').length > 200) errors.push('Testo della storia troppo lungo: massimo 200 caratteri.');
      if (errors.length) return { ok: false, errors };
      const now = new Date();
      return store.insert('stories', {
        ownerId: String(input.ownerId || 'locale'),
        ownerName: String(input.ownerName).trim(),
        occupation: String(input.occupation || ''),
        country: String(input.country || ''),
        mediaType,
        mimeType: String(fileMeta?.type || ''),
        sizeBytes: Number(fileMeta?.size || 0),
        durationSec: Number.isFinite(Number(fileMeta?.durationSec)) ? Number(fileMeta.durationSec) : null,
        caption: String(input.caption || '').trim(),
        storage: 'dispositivo',
        remoteUrl: null,
        views: [],
        createdAt: now.toISOString(),
        expiresAt: storyExpiresAt(now)
      });
    },

    async attachLocalBlob(storyId, objectUrl) {
      if (!storyId || !objectUrl) return { ok: false, errors: ['Storia o anteprima mancanti.'] };
      if (!(await store.getById('stories', storyId))) return { ok: false, errors: ['Storia non trovata.'] };
      sessionUrls.set(storyId, String(objectUrl));
      return { ok: true, errors: [] };
    },

    async uploadStory(storyId, file) {
      const story = await store.getById('stories', storyId);
      if (!story) return { ok: false, errors: ['Storia non trovata.'] };
      if (!mediaStorage) return { ok: false, errors: ['Spazio foto/video esterno non ancora configurato: la storia resta sul dispositivo.'] };
      const result = await mediaStorage.upload(file, { folder: 'mani-nel-mondo/storie' });
      if (!result.ok) return result;
      return store.update('stories', storyId, { storage: mediaStorage.name, remoteUrl: result.remoteUrl, remoteId: result.publicId || null });
    },

    storyUrl(story) {
      if (!story) return null;
      if (story.remoteUrl) return story.remoteUrl;
      return sessionUrls.get(story.id) || null;
    },

    async listActiveStories(now = new Date()) {
      const items = await store.list('stories');
      return items.filter(story => !isStoryExpired(story, now));
    },

    async listExpiredStories(now = new Date()) {
      const items = await store.list('stories');
      return items.filter(story => isStoryExpired(story, now));
    },

    async viewStory(storyId, viewerId) {
      const story = await store.getById('stories', storyId);
      if (!story) return { ok: false, errors: ['Storia non trovata.'] };
      if (isStoryExpired(story)) return { ok: false, errors: ['Questa storia è scaduta.'] };
      const viewer = String(viewerId || 'anonimo');
      const views = Array.isArray(story.views) ? story.views : [];
      if (views.includes(viewer)) return { ok: true, errors: [], item: story, viewCount: views.length };
      const updated = await store.update('stories', storyId, { views: [...views, viewer] });
      return { ok: true, errors: [], item: updated.item, viewCount: views.length + 1 };
    },

    storyViewCount(story) {
      return Array.isArray(story?.views) ? story.views.length : 0;
    },

    async removeStory(storyId) {
      sessionUrls.delete(storyId);
      return store.remove('stories', storyId);
    }
  };
}

function createCloudLiveService(store, streamingProvider = createLocalStreamingProvider()) {
  if (!store) throw new Error('createCloudLiveService richiede l’archivio dati cloud (Firestore).');
  const provider = streamingProvider || createLocalStreamingProvider();

  return {
    providerName: provider.name,

    async startLive(input) {
      const errors = validateLive(input);
      if (errors.length) return { ok: false, errors };
      const inserted = await store.insert('lives', {
        title: String(input.title).trim(),
        hostId: String(input.hostId || 'locale'),
        hostName: String(input.hostName).trim(),
        occupation: String(input.occupation || ''),
        country: String(input.country || ''),
        state: 'programmata',
        streamId: null,
        playbackUrl: null,
        streamMode: provider.name,
        startedAt: null,
        endedAt: null
      });
      if (!inserted.ok) return inserted;
      const stream = await provider.start(inserted.item);
      const updated = await store.update('lives', inserted.item.id, {
        state: 'in-diretta',
        streamId: stream.streamId ?? null,
        playbackUrl: stream.playbackUrl ?? null,
        streamMode: stream.mode || provider.name,
        startedAt: new Date().toISOString()
      });
      const live = updated.item || inserted.item;
      const followers = await store.query('follows', f => f.followedId === live.hostId);
      for (const follow of followers) {
        await store.insert('notifications', {
          userId: follow.followerId,
          type: 'collega-in-diretta',
          liveId: live.id,
          hostId: live.hostId,
          hostName: live.hostName,
          text: `${live.hostName} è in diretta ora: «${live.title}».`,
          read: false
        });
      }
      return { ok: true, errors: [], item: live, notificationsSent: followers.length };
    },

    async endLive(liveId) {
      const live = await store.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      if (live.state !== 'in-diretta') return { ok: false, errors: ['La diretta non è in corso.'] };
      await provider.stop(live);
      const updated = await store.update('lives', liveId, { state: 'conclusa', endedAt: new Date().toISOString() });
      return { ok: true, errors: [], item: updated.item };
    },

    async getLive(liveId) {
      return store.getById('lives', liveId);
    },

    async followColleague(followerId, followedId) {
      const existing = await store.query('follows', f => f.followerId === followerId && f.followedId === followedId);
      if (existing.length) return { ok: true, errors: [], item: existing[0], alreadyFollowing: true };
      return store.insert('follows', { followerId: String(followerId || ''), followedId: String(followedId || '') });
    },

    async unfollowColleague(followerId, followedId) {
      const existing = await store.query('follows', f => f.followerId === followerId && f.followedId === followedId);
      if (!existing.length) return { ok: false, errors: ['Non segui questo collega.'] };
      return store.remove('follows', existing[0].id);
    },

    async isFollowing(followerId, followedId) {
      const existing = await store.query('follows', f => f.followerId === followerId && f.followedId === followedId);
      return existing.length > 0;
    },

    async listFollowers(userId) {
      return store.query('follows', f => f.followedId === userId);
    },

    async listFollowing(userId) {
      return store.query('follows', f => f.followerId === userId);
    },

    async listNotifications(userId) {
      return store.query('notifications', n => n.userId === userId);
    },

    async unreadNotificationCount(userId) {
      const unread = await store.query('notifications', n => n.userId === userId && !n.read);
      return unread.length;
    },

    async markNotificationRead(notificationId) {
      return store.update('notifications', notificationId, { read: true });
    },

    async markAllNotificationsRead(userId) {
      const unread = await store.query('notifications', n => n.userId === userId && !n.read);
      for (const notification of unread) await store.update('notifications', notification.id, { read: true });
      return { ok: true, errors: [], count: unread.length };
    },

    async listLives(stateFilter) {
      const items = await store.list('lives');
      return stateFilter ? items.filter(live => live.state === stateFilter) : items;
    },

    async addLiveComment(liveId, input) {
      const live = await store.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      if (live.state !== 'in-diretta') return { ok: false, errors: ['I commenti sono aperti solo durante la diretta.'] };
      return store.insert('messages', {
        fromId: String(input?.fromId || 'locale'),
        authorName: String(input?.authorName || ''),
        text: String(input?.text || ''),
        liveId,
        kind: 'commento-diretta'
      });
    },

    async listLiveComments(liveId) {
      const items = await store.query('messages', message => message.liveId === liveId);
      return items
        .slice()
        .reverse()
        .sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));
    }
  };
}

// Selettore del backend: con la configurazione compilata prepara gli
// adapter Firebase; in ogni altro caso (segnaposto, SDK non caricato,
// rete assente) restituisce gli adapter locali. È il punto unico da
// cui le schermate prendono i servizi: account, archivio dati, media,
// storie e dirette, locali sincroni oppure cloud asincroni.
const createBackendServices = async (options = {}) => {
  const config = options.config || FIREBASE_CONFIG;
  const local = () => {
    const localStore = createDataStore(options.storage);
    return {
      mode: 'locale',
      accountService: createAccountService(options.storage),
      dataStore: localStore,
      mediaService: createMediaService(localStore),
      storyService: createStoryService(localStore),
      liveService: createLiveService(localStore, createAgoraStreamingProvider())
    };
  };
  if (!isFirebaseConfigured(config)) return local();
  const backend = await initFirebase(config, options);
  if (!backend) return { ...local(), fallback: 'firebase-non-raggiungibile' };
  const cloudStore = createFirestoreDataStore(backend.db);
  return {
    mode: 'firebase',
    accountService: createFirebaseAccountService(backend.auth, backend.db),
    dataStore: cloudStore,
    mediaService: createCloudMediaService(cloudStore),
    storyService: createCloudStoryService(cloudStore),
    liveService: createCloudLiveService(cloudStore, createAgoraStreamingProvider())
  };
};

;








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

})();
