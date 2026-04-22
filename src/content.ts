export const palette = {
  bg: '#f5f6f8',
  surface: '#ebecef',
  surface2: '#dcdde2',
  ink: '#0b1020',
  inkMuted: '#3a4257',
  inkDim: '#7e869a',
  border: '#dcdee3',
  borderStrong: '#b8bcc6',
  accent: '#1a3a8a',
  accentDeep: '#122863',
  accentTint: '#e4e9f5',
  footerText: 'rgba(255, 255, 255, 0.68)',
  footerBorder: 'rgba(255, 255, 255, 0.1)',
} as const;

export const heroAlerts = [
  { title: 'iPhone 15 128GB · €350', meta: 'Lutjebroek · 12s geleden', channel: 'Telegram', highlight: false },
  { title: 'VanMoof S3 Electrified · €1.250', meta: 'Amsterdam · 4 min geleden', channel: 'Push', highlight: true },
  { title: 'Leica M6 body · €1.800', meta: 'Utrecht · 8 min geleden', channel: 'Webhook', highlight: false },
  { title: 'Eames Lounge · €450', meta: 'Den Haag · 14 min geleden', channel: 'Telegram', highlight: false },
] as const;

export const steps = [
  {
    number: '01',
    title: 'Maak een alert',
    description: 'Je kiest zoekterm, prijsplafond, postcode en radius. Deze frontend preview laat zien hoe die intake wordt gepositioneerd.',
    hint: 'Frontendlaag nu zichtbaar; echte accountkoppeling volgt later.',
  },
  {
    number: '02',
    title: 'Wij blijven kijken',
    description: 'In de beoogde backendflow pollt Pro elke minuut en filtert het systeem sponsored listings en duplicaten direct weg.',
    hint: 'Ontworpen rond nette rate-limits, jitter en backoff.',
  },
  {
    number: '03',
    title: 'Jij bent als eerste',
    description: 'Daarna stuurt de uiteindelijke productversie Push, Telegram of webhook zodra een nieuwe match is verwerkt.',
    hint: 'Notificaties horen bij de volgende integratiefase.',
  },
] as const;

export const features = [
  {
    title: 'Multi-channel',
    description: 'Telegram, browser-push, webhooks en e-mail. Combineer kanalen per alert zoals jij wilt.',
  },
  {
    title: 'Slimme filters',
    description: 'Prijsplafond, postcode-radius, staat, keywords en negatieve keywords voor minder ruis.',
  },
  {
    title: 'Sponsored weg',
    description: 'DAG_TOPPER, ADMARKT en priorityProduct listings filteren we automatisch uit je stroom.',
  },
  {
    title: 'Anti-flood seeding',
    description: 'Een nieuwe alert begint met een seeding-run zodat je niet meteen een lawine aan meldingen krijgt.',
  },
  {
    title: 'Deal-score',
    description: 'Matches worden gerangschikt op afwijking van de mediaanprijs zodat de beste kansen bovenaan staan.',
  },
  {
    title: 'Watchlist',
    description: 'Bewaar interessante listings en volg prijsveranderingen door de tijd heen.',
  },
] as const;

export const pricingPlans = [
  {
    name: 'Gratis',
    price: '€0',
    description: 'Publieke preview van het instapplan.',
    cta: 'Lees hoe gratis werkt',
    highlighted: false,
    features: ['3 actieve alerts', 'Poll elke 5 minuten', 'Browser-push', 'Dagelijkse e-mail samenvatting'],
  },
  {
    name: 'Pro',
    price: '€7',
    description: 'Positionering voor serieuze jagers.',
    cta: 'Lees hoe Pro werkt',
    highlighted: true,
    features: [
      'Onbeperkte alerts',
      'Poll elke 60 seconden',
      'Telegram, push & webhooks',
      'Deal-score & prijsgeschiedenis',
      'Watchlist & CSV export',
      'Prioriteit support',
    ],
  },
] as const;

export const quickStartPlans = [
  {
    id: 'gratis-start',
    label: 'Gratis',
    title: 'Bekijk hoe het gratis plan is opgebouwd.',
    description: 'Deze frontend preview toont de instap, filters en kanalen van het gratis plan zonder al een checkout te claimen.',
    cta: 'Lees voorwaarden',
    href: '#voorwaarden',
    highlighted: false,
  },
  {
    id: 'pro-start',
    label: 'Pro',
    title: 'Bekijk hoe Pro realtime is gepositioneerd.',
    description: 'Hier zie je hoe snellere polling, meerdere kanalen en Pro-voordelen in de uiteindelijke launch worden uitgelegd.',
    cta: 'Bekijk releasestatus',
    href: '#status',
    highlighted: true,
  },
] as const;

export const faqItems = [
  {
    question: 'Mag Alertplaats Marktplaats scrapen?',
    answer:
      'Voor de latere backendfase is het plan om de publieke LRP-API te gebruiken, rate-limits te respecteren, een eerlijke User-Agent te voeren en sponsored listings weg te filteren.',
  },
  {
    question: 'Hoe snel krijg ik een melding?',
    answer:
      'In deze frontend preview tonen we de beoogde snelheid: Pro is ontworpen voor meldingen rond de minuut, terwijl het gratis plan rustiger wordt gepositioneerd met updates per vijf minuten.',
  },
  {
    question: 'Krijg ik honderden notificaties als ik start?',
    answer:
      'Nee. De eerste poll van een nieuwe alert is een seeding-run: bestaande listings worden stilletjes opgeslagen. Vanaf de tweede poll krijg je alleen echt nieuwe matches.',
  },
  {
    question: 'Welke notificatiekanalen zijn er?',
    answer: 'Browser-push, Telegram-bot, webhooks en e-mail samenvattingen. Je combineert per alert wat je nodig hebt.',
  },
  {
    question: 'Kan ik opzeggen wanneer ik wil?',
    answer: 'De prijsstructuur is opgezet als maandelijks model zodra billing is gekoppeld. Geen langlopend contract is het uitgangspunt.',
  },
] as const;

export const legalCards = [
  {
    id: 'privacy',
    label: 'Privacy',
    title: 'Deze frontend preview verzamelt nu geen accountdata.',
    description: 'Er staan geen login-, betaal- of trackingflows in deze statische release.',
    points: [
      'Geen cookies of analytics in deze frontendlaag.',
      'Geen formulieren die account- of betaalgegevens opslaan.',
      'Privacykeuzes voor een latere backendfase blijven expliciet zichtbaar.',
    ],
  },
  {
    id: 'voorwaarden',
    label: 'Voorwaarden',
    title: 'De prijsstructuur staat klaar, checkout nog niet.',
    description: 'De plannen op deze pagina tonen de beoogde positionering voor launch; activering en opzegflow horen bij een latere integratie.',
    points: [
      'Gratis en Pro zijn hier productcopy, geen live checkout.',
      'Maandelijkse opzegbaarheid blijft het uitgangspunt voor de betaalde variant.',
      'Nieuwe kanalen en functies gaan pas live na backend- en billingkoppeling.',
    ],
  },
  {
    id: 'status',
    label: 'Status',
    title: 'Frontend preview live, productservices volgen later.',
    description: 'Deze publicatie levert de publieke landing page op. Auth, billing en realtime notificaties zijn bewust nog geen onderdeel van deze statische release.',
    points: [
      'Landing page en navigatie zijn publiceerbaar in deze frontend-release.',
      'Auth en toegang worden pas zichtbaar zodra sessies echt zijn gekoppeld.',
      'Realtime polling en notificaties horen bij de volgende integratiefase.',
    ],
  },
] as const;

