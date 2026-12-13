/* =========================================================
   FALCON EYE — Shared app: chrome, cart, search, compare,
   loader, smooth scroll, animations
   ========================================================= */
(() => {
'use strict';
const C = window.CONFIG, P = window.PRODUCTS, CATS = window.CATEGORIES;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Icons ---------- */
const I = {
  search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  bag:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  heart:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h10"/>',
  x:'<path d="M18 6 6 18M6 6l12 12"/>',
  chevR:'<path d="m9 18 6-6-6-6"/>', chevL:'<path d="m15 18-6-6 6-6"/>', chevD:'<path d="m6 9 6 6 6-6"/>', chevU:'<path d="m18 15-6-6-6 6"/>',
  arrow:'<path d="M5 12h14M13 5l7 7-7 7"/>',
  messenger:'<path d="M12 2C6.4 2 2 6.1 2 11.4c0 2.9 1.4 5.5 3.7 7.2V22l3.4-1.9c.9.3 1.9.4 2.9.4 5.6 0 10-4.1 10-9.4S17.6 2 12 2Z"/><path d="m6.5 14 3.6-3.8 2.3 2.3 4.1-2.3-3.6 3.8-2.3-2.3Z" fill="currentColor"/>',
  musicOff:'<path d="M9 18V5l12-2v9"/><circle cx="6" cy="18" r="3"/><path d="m2 2 20 20"/>',
  globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z"/>',
  phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"/>',
  wa:'<path d="M3 21l1.65-4.95A9 9 0 1 1 8 19.6L3 21Z"/><path d="M9 9.5c.4 2.3 2.2 4.1 4.5 4.5l1-1.2 2 .9v1.3c0 .5-.4 1-1 1A7 7 0 0 1 8 8.8c0-.5.4-1 1-1h1.3l.9 2Z"/>',
  truck:'<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  tool:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z"/>',
  headset:'<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
  check:'<path d="M20 6 9 17l-5-5"/>', plus:'<path d="M12 5v14M5 12h14"/>', minus:'<path d="M5 12h14"/>',
  trash:'<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
  compare:'<path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/>',
  eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  sliders:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  zap:'<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z"/>',
  pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  award:'<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>',
  refresh:'<path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/>',
  phoneApp:'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
  home:'<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M9 22V12h6v10"/>',
  store:'<path d="M3 9 4.5 3h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v9h14v-9"/><path d="M10 21v-5h4v5"/>',
  office:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
  warehouse:'<path d="M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z"/><path d="M6 18h12M6 14h12M6 10h12v12H6Z"/>',
  farm:'<path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8Z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2Z"/>',
  factory:'<path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M17 18h1M12 18h1M7 18h1"/>',
  play:'<polygon points="6 3 20 12 6 21 6 3"/>',
  move:'<path d="M5 9l-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20"/>',
  info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  card:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
  cash:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
  wallet:'<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  fb:'<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z"/>',
  yt:'<path d="M2.5 17a24.1 24.1 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.6 49.6 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.1 24.1 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.6 49.6 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>',
  ig:'<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
  in:'<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>',
  dome:'<rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v2a7 7 0 0 0 14 0V8"/><circle cx="12" cy="12" r="2.5"/>',
  bullet:'<rect x="6" y="6" width="16" height="8" rx="2"/><path d="M6 8 2 7v6l4-1"/><path d="M15 14v3h3v3"/><circle cx="18" cy="10" r="1"/>',
  wifi:'<rect x="6" y="9" width="12" height="12" rx="3"/><circle cx="12" cy="15" r="2.5"/><path d="M8.5 5.8a5 5 0 0 1 7 0M6 3.2a8.5 8.5 0 0 1 12 0"/>',
  ptz:'<circle cx="12" cy="13" r="6.5"/><circle cx="12" cy="13" r="2.5"/><path d="M8 3h8M12 3v3.5"/><path d="M2.5 13a9.5 9.5 0 0 1 1.8-5.6M21.5 13a9.5 9.5 0 0 0-1.8-5.6"/>',
  solar:'<path d="M4 13h10l-2 7H2z"/><path d="M7.5 13 6 20M11 13l-1.5 7M2.8 16.5h10.6"/><circle cx="18" cy="7" r="3"/><path d="M18 1v1.5M18 11.5V13M12 7h1.5M22.5 7H24M13.8 2.8l1 1M21.2 10.2l1 1M21.2 3.8l1-1"/>',
  nvr:'<rect x="2" y="7" width="20" height="10" rx="2"/><path d="M6 12h.01M9 12h.01M14 11h4M14 13h4"/>',
  hdd:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="12" cy="10" r="4"/><path d="M12 10h.01M7 17.5h.01M17 17.5h-4"/>',
  kit:'<path d="M21 8 12 3 3 8v8l9 5 9-5Z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
  camera:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>',
  image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
  ai:'<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="10" r="3"/><path d="M7 18a5 5 0 0 1 10 0"/>',
  cloud:'<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
  bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  signal:'<path d="M2 20h.01M7 20v-4M12 20v-8M17 20V8M22 4v16"/>',
  drop:'<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7Z"/>',
  tag:'<path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4Z"/><circle cx="7.5" cy="7.5" r="1"/>',
  expand:'<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
  target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  mic:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10a7 7 0 0 1-14 0M12 17v5"/>',
  battery:'<rect x="2" y="7" width="16" height="10" rx="2"/><path d="M22 11v2M6 11v2M10 11v2"/>',
  layers:'<path d="m12 2 10 5-10 5L2 7Z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
  chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/>',
  handshake:'<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3M3 4h8"/>'
};
const icon = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n] || I.camera}</svg>`;

/* ---------- Helpers ---------- */
const money = n => C.currency + new Intl.NumberFormat(C.locale).format(Math.round(n));
const byId = id => P.find(p => p.id === id);
const catOf = id => CATS.find(c => c.id === id);
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('fe_' + k)) ?? d; } catch { return d; } },
  set(k, v) { localStorage.setItem('fe_' + k, JSON.stringify(v)); }
};
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* language: 'en' or 'bn'. Bangla text is applied by i18n.js, which loads only in Bangla mode. */
const LANG = localStorage.getItem('fe_lang') === 'bn' ? 'bn' : 'en';
const T = s => (window.T ? window.T(s) : s);
const langSwitch = (en, bn) => `<div class="lang" role="group" aria-label="Language" data-no-i18n><button data-lang="en" lang="en" class="${LANG === 'en' ? 'is-active' : ''}" aria-pressed="${LANG === 'en'}">${en}</button><button data-lang="bn" lang="bn" class="${LANG === 'bn' ? 'is-active' : ''}" aria-pressed="${LANG === 'bn'}">${bn}</button></div>`;
const waLink = text => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(T(text))}`;
/* payment brand badges (bKash, Nagad, Rocket, Visa, Mastercard) used in the footer and checkout */
const payLogo = (p, cls = '') => `<img class="pay-logo ${cls}" src="assets/brand/pay/${p.id}.webp" alt="${p.name}" title="${p.name}" width="56" height="30" loading="lazy" decoding="async">`;
const payBadges = (cls = '') => [...(C.wallets || []), ...(C.cards || [])].map(p => payLogo(p, cls)).join('');
const page = document.body.dataset.page || '';

/* media placeholder markup: images load automatically if the file exists */
const media = (src, { label = '', icon: ic = 'image', cls = '', alt = '', alt2 = '', fb = '' } = {}) =>
  `<div class="media ${cls}" data-src="${src}"${alt2 ? ` data-alt-src="${alt2}"` : ''}${fb ? ` data-fb="${fb}"` : ''} data-alt="${esc(alt || label)}">
    <div class="media__ph">${icon(ic)}<span>${esc(src.split('/').pop())}</span></div>
  </div>`;

const seenMedia = new Set(); // images already shown once appear instantly when a widget re-renders
/* Speed:
   - product photos have a 480 px copy in products/sm/; it is used whenever the image is shown small (cards, lists)
   - site photos that are not in IMG.siteReady yet go straight to their fallback, so there is no failed request first */
const SM_RE = /^(assets\/images\/products\/)([^/]+\.webp)$/;
const pickSrc = (m, src) => {
  if (!src) return src;
  const site = src.match(/^assets\/images\/site\/(.+)$/);
  if (site && m.dataset.fb && !(window.IMG?.siteReady || []).includes(site[1])) { m.classList.add('is-fb'); src = m.dataset.fb; }
  const sm = src.match(SM_RE);
  if (sm) { const w = (m.getBoundingClientRect().width || 300) * Math.min(devicePixelRatio || 1, 2); if (w <= 520) return sm[1] + 'sm/' + sm[2]; }
  return src;
};
const loadMedia = m => {
  if (seenMedia.has(m.dataset.src)) m.classList.add('is-instant');
  const img = new Image();
  img.alt = m.dataset.alt || '';
  img.decoding = 'async';
  // optional fallback image (e.g. a product cut-out until the lifestyle photo is supplied)
  img.onerror = () => { if (m.dataset.fb && !m.classList.contains('is-fb')) { m.classList.add('is-fb'); img.src = pickSrc(m, m.dataset.fb); } };
  img.onload = () => {
    m.prepend(img);
    if (m.classList.contains('is-instant')) m.classList.add('is-loaded'); else requestAnimationFrame(() => m.classList.add('is-loaded'));
    if (!m.classList.contains('is-fb')) seenMedia.add(m.dataset.src);
    if (m.dataset.altSrc) {
      const i2 = new Image(); i2.alt = '';
      i2.onload = () => { img.after(i2); m.classList.add('has-alt'); };
      i2.src = pickSrc(m, m.dataset.altSrc);
    }
  };
  img.src = pickSrc(m, m.dataset.src);
};
// start loading well before an image scrolls into view, so it is ready when the visitor gets there
const mediaIO = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { mediaIO.unobserve(e.target); loadMedia(e.target); } }), { rootMargin: '900px 300px' }) : null;
function hydrateMedia(root = document) {
  // images on (or just below) the first screen start downloading at once, so they are ready when the loader opens;
  // the rest wait until they come near the viewport
  const near = innerHeight + 900;
  $$('.media[data-src]:not([data-h])', root).forEach(m => {
    m.dataset.h = 1;
    const r = m.getBoundingClientRect();
    if (!mediaIO || seenMedia.has(m.dataset.src) || (r.width && r.top < near && r.bottom > -300)) loadMedia(m); else mediaIO.observe(m);
  });
}

/* ---------- Labels & partner logos ---------- */
const nightLabel = { ir: 'IR Night', color: 'Color Night', dual: 'Color Night' };
const connLabel = { wifi: 'Wi-Fi', '4g': '4G SIM', wifi4g: 'Wi-Fi + 4G' };
const powerLabel = { adapter: 'Plug-in power', battery: 'Battery', solar: 'Solar' };
const resLabel = p => !p.res ? null : (p.res === 2 ? '1080p' : p.res + 'MP') + (p.lenses > 1 ? ' × ' + p.lenses : '');
const PARTNERS = window.PARTNERS || {};
/* partner logo: always the logo image, never the name as text (alt text is for screen readers) */
const partnerLogo = (b, { dark = false, cls = '' } = {}) => {
  const pt = PARTNERS[b]; if (!pt) return '';
  return `<img class="plogo plogo--${b} ${pt.boxed ? 'plogo--boxed' : ''} ${cls}" src="${dark ? pt.logoDark : pt.logo}" alt="${pt.name}" decoding="async">`;
};

/* ---------- Product card ---------- */
function productCard(p) {
  const c = catOf(p.cat);
  const off = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  const chips = [resLabel(p), p.pan && p.cat !== 'kit' ? 'Pan-tilt' : null, p.conn ? connLabel[p.conn] : null, p.power === 'solar' || p.power === 'battery' ? powerLabel[p.power] : null]
    .filter(Boolean).slice(0, 3).map(t => `<span class="chip">${t}</span>`).join('');
  const wish = store.get('wish', []).includes(p.id), cmp = store.get('cmp', []).includes(p.id);
  const pt = PARTNERS[p.brand];
  return `<article class="pcard" data-id="${p.id}"${pt ? ` data-brand="${p.brand}" style="--pb:${pt.color}"` : ''}>
    <div class="pcard__media">
      <a href="product.html?id=${p.id}" aria-label="${esc(p.name)}">${media(IMG.product(p.id, 1), { icon: c.icon, alt: p.name })}</a>
      <div class="vf"><i></i><i></i><i></i><i></i></div>
      <div class="pcard__badges">${off ? `<span class="tag tag--sale">-${off}%</span>` : ''}${p.badge ? `<span class="tag ${/Save|Solar|AOV|5MP|Zoom/.test(p.badge) ? 'tag--orange' : ''}">${esc(p.badge)}</span>` : ''}</div>
      ${pt ? `<span class="pcard__partner" title="Product partner">${partnerLogo(p.brand)}</span>` : ''}
      <div class="pcard__tools">
        <button class="tool ${wish ? 'is-on' : ''}" data-wish="${p.id}" aria-label="Add to wishlist">${icon('heart')}</button>
        <button class="tool" data-quick="${p.id}" aria-label="Quick view">${icon('eye')}</button>
        <button class="tool ${cmp ? 'is-on' : ''}" data-compare="${p.id}" aria-label="Compare">${icon('compare')}</button>
      </div>
    </div>
    <div class="pcard__body">
      <div class="pcard__model"><span>${esc(p.model)}</span><span class="rating"><i class="stars" style="--v:${p.rating / 5 * 100}%"></i>${p.rating}</span></div>
      <a class="pcard__title" href="product.html?id=${p.id}">${esc(p.name)}</a>
      <p class="pcard__short">${esc(p.short)}</p>
      <div class="pcard__chips">${chips}</div>
      <div class="pcard__foot">
        <div class="price"><b>${money(p.price)}</b>${p.oldPrice ? `<s>${money(p.oldPrice)}</s>` : '<span class="save">In stock</span>'}</div>
        <button class="add-btn" data-add="${p.id}">${icon('bag')}<span>Add</span></button>
      </div>
    </div>
  </article>`;
}

/* ---------- Chrome (header / footer / overlays) ---------- */
function renderChrome() {
  const nav = [
    ['index.html', 'Home', 'home'],
    ['shop.html', 'Shop', 'shop', true],
    ['kit-builder.html', 'Kit Builder', 'builder', false, 'NEW'],
    ['index.html#planner', 'Planner', 'planner'],
    ['support.html', 'Support', 'support'],
    ['index.html#contact', 'Contact', 'contact']
  ];
  const megaCols = [CATS.slice(0, 3), CATS.slice(3, 6)];
  const megaLink = c => `<a class="mega__link" href="${c.href || 'shop.html?cat=' + c.id}"><span class="ic">${icon(c.icon)}</span><span><b>${c.name}</b><small>${c.blurb}</small></span></a>`;
  const partnerLinks = Object.keys(PARTNERS).map(b => `<a class="mega__partner" href="shop.html?brand=${b}" style="--pb:${PARTNERS[b].color}">${partnerLogo(b)}<span>Shop collection ${icon('arrow')}</span></a>`).join('');
  const tel = 'tel:' + C.phoneRaw;

  const header = `
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="topbar"><div class="container">
    <div class="topbar__left">
      <a class="topbar__item" href="${tel}">${icon('phone')} ${C.phone}</a>
      <span class="topbar__item topbar__hours">${icon('clock')} ${C.hours}</span>
    </div>
    <div class="topbar__ticker"><span><b>Cash on delivery</b> nationwide · Free delivery over ${money(C.freeShippingOver)}</span></div>
    <div class="topbar__right">
      <a class="topbar__item" href="support.html#install">${icon('tool')} Book installation</a>
      <a class="topbar__item" href="support.html#track">${icon('truck')} Track order</a>
    </div>
  </div></div>
  <header class="header" id="header"><div class="container header__inner">
    <button class="icon-btn menu-toggle" data-mnav aria-label="Open menu">${icon('menu')}</button>
    <a class="logo" href="index.html" aria-label="Falcon Eye home"><img src="assets/brand/logo.webp" alt="Falcon Eye Security Solution" width="122" height="53"></a>
    <nav class="nav" aria-label="Main">
      ${nav.map(([href, label, key, mega, tag]) => mega
        ? `<div class="nav__item"><a class="nav__link ${page === key ? 'is-active' : ''}" href="${href}">${label} ${icon('chevD')}</a>
            <div class="mega"><div class="mega__panel">
              <div class="mega__col"><h6>Cameras</h6>${megaCols[0].map(megaLink).join('')}</div>
              <div class="mega__col"><h6>More</h6>${megaCols[1].map(megaLink).join('')}</div>
              <div class="mega__col"><h6>Shop by partner</h6>${partnerLinks}</div>
              <a class="mega__promo" href="shop.html?cat=solar">${media(IMG.site('mega-solar-promo.webp'), { cls: 'media--dark', icon: 'solar', fb: IMG.cutout('xw1-aeu') })}
                <span class="chip chip--orange" style="width:max-content">Save power for future</span><h4>Solar 4G cameras</h4><span style="color:#b8c6e3;font-size:14px">No electricity. No wires. Watch from anywhere.</span>
                <span class="link-arrow" style="color:var(--orange)">Explore ${icon('arrow')}</span></a>
            </div></div></div>`
        : `<a class="nav__link ${page === key ? 'is-active' : ''}" href="${href}">${label}${tag ? ` <span class="nav__tag">${tag}</span>` : ''}</a>`).join('')}
    </nav>
    <div class="header__actions">
      ${langSwitch('EN', 'বাং')}
      <button class="search-trigger" data-search aria-label="Search products">${icon('search')}<span>Search cameras…</span><kbd>Ctrl K</kbd></button>
      <a class="icon-btn" href="shop.html?wish=1" aria-label="Wishlist">${icon('heart')}<span class="badge-count" data-wish-count></span></a>
      <button class="icon-btn" data-cart aria-label="Open cart">${icon('bag')}<span class="badge-count" data-cart-count></span></button>
    </div>
  </div></header>
  <div class="mnav" id="mnav" aria-hidden="true"><div class="mnav__scrim" data-close-mnav></div>
    <div class="mnav__panel" data-lenis-prevent>
      <div class="mnav__head"><img src="assets/brand/logo.webp" alt="Falcon Eye"><button class="icon-btn" data-close-mnav aria-label="Close menu">${icon('x')}</button></div>
      <div class="mnav__body">
        ${langSwitch('English', 'বাংলা')}
        <a href="index.html">${icon('home')} Home</a><a href="shop.html">${icon('grid')} Shop all</a>
        <a href="kit-builder.html">${icon('layers')} Kit Builder <span class="nav__tag">NEW</span></a>
        <a href="index.html#planner">${icon('target')} Coverage Planner</a>
        <h6>Categories</h6>${CATS.map(c => `<a href="shop.html?cat=${c.id}">${icon(c.icon)} ${c.name}</a>`).join('')}
        <h6>Product partners</h6><div class="mnav__partners">${Object.keys(PARTNERS).map(b => `<a href="shop.html?brand=${b}" aria-label="${PARTNERS[b].name} products">${partnerLogo(b)}</a>`).join('')}</div>
        <h6>Help</h6><a href="support.html">${icon('headset')} Support center</a><a href="support.html#track">${icon('truck')} Track order</a><a href="support.html#warranty">${icon('shield')} Warranty check</a><a href="support.html#install">${icon('tool')} Book installation</a><a href="support.html#quote">${icon('office')} Business quote</a><a href="support.html#videos">${icon('play')} Help videos</a><a href="index.html#support">${icon('info')} FAQ</a><a href="index.html#contact">${icon('pin')} Contact & office</a>
      </div>
      <div class="mnav__foot"><a class="btn btn--wa btn--block" href="${waLink('Hello Falcon Eye, I need help choosing CCTV.')}" target="_blank" rel="noopener">${icon('wa')} Chat on WhatsApp</a>
      ${C.messenger ? `<a class="btn btn--ms btn--block" href="${C.messenger}" target="_blank" rel="noopener">${icon('messenger')} Chat on Messenger</a>` : ''}
      <a class="btn btn--ghost btn--block" href="${tel}">${icon('phone')} ${C.phone}</a></div>
    </div>
  </div>`;

  const footer = `
  <footer class="footer"><div class="container">
    <div class="footer__top">
      <div class="footer__brand"><img src="assets/brand/logo-full-white.webp" alt="Falcon Eye Security Solution" loading="lazy">
        <p>Falcon Eye brings smart, power-saving security cameras to homes, businesses and remote sites across Bangladesh, with installation and after-sales support.</p>
        <div class="footer__partners"><small>Official product partners</small><div>${Object.keys(PARTNERS).map(b => `<a href="shop.html?brand=${b}" aria-label="${PARTNERS[b].name} products">${partnerLogo(b, { dark: true })}</a>`).join('')}</div></div>
        <div class="socials"><a href="${C.facebook || '#'}" aria-label="Facebook"${C.facebook ? ' target="_blank" rel="noopener"' : ''}>${icon('fb')}</a>${C.messenger ? `<a href="${C.messenger}" aria-label="Messenger" target="_blank" rel="noopener">${icon('messenger')}</a>` : ''}<a href="${C.youtube || '#'}" aria-label="YouTube"${C.youtube ? ' target="_blank" rel="noopener"' : ''}>${icon('yt')}</a><a href="#" aria-label="Instagram">${icon('ig')}</a><a href="#" aria-label="LinkedIn">${icon('in')}</a></div>
      </div>
      <div><h6>Shop</h6><ul>${CATS.map(c => `<li><a href="shop.html?cat=${c.id}">${c.name}</a></li>`).join('')}</ul></div>
      <div><h6>Solutions</h6><ul><li><a href="kit-builder.html?type=home">Home security</a></li><li><a href="kit-builder.html?type=shop">Shops & retail</a></li><li><a href="kit-builder.html?type=office">Offices</a></li><li><a href="kit-builder.html?type=warehouse">Warehouse & factory</a></li><li><a href="kit-builder.html?type=farm">Farm & solar sites</a></li></ul></div>
      <div><h6>Support</h6><ul><li><a href="support.html#track">Track order</a></li><li><a href="support.html#warranty">Warranty check</a></li><li><a href="support.html#install">Installation booking</a></li><li><a href="support.html#quote">Business quote</a></li><li><a href="support.html#videos">Help videos</a></li><li><a href="index.html#support">FAQ</a></li></ul></div>
      <div class="footer__contactcol"><h6>${C.officeLabel}</h6><ul class="footer__contact">
        <li>${icon('pin')}<a href="${C.mapUrl}" target="_blank" rel="noopener">${C.address.join('<br>')}</a></li>
        <li>${icon('phone')}<span><a href="${tel}">${C.phone}</a><small>Call · WhatsApp · IMO</small></span></li>
        <li>${icon('chat')}<span><span>WeChat: <b>${C.wechat}</b></span></span></li>
        <li>${icon('mail')}<span><a href="mailto:${C.email}">${C.email}</a><a href="mailto:${C.email2}">${C.email2}</a></span></li>
        <li>${icon('clock')}<span>${C.hours}</span></li></ul></div>
    </div>
    <div class="footer__bottom"><span>© ${new Date().getFullYear()} Falcon Eye Security Solution. All rights reserved.</span>
      <div class="pay-icons" aria-label="Payment methods"><span>CASH ON DELIVERY</span>${payBadges()}</div></div>
    <div class="footer__giant" aria-hidden="true">FALCON EYE</div>
  </div></footer>

  <a class="fab-wa" href="${waLink('Hello Falcon Eye! I want to know about CCTV cameras.')}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${icon('wa')}<span class="fab-wa__tip">Need help? Chat with us</span></a>
  <button class="fab-bot" id="botFab" data-bot aria-expanded="false" aria-controls="chatbot" aria-label="Chat with Falcon Assistant"><img src="assets/brand/falcon-icon-white.png" alt="" width="30" height="30"><span class="fab-bot__x">${icon('x')}</span><i class="fab-bot__dot"></i></button>
  <div class="bot-teaser" id="botTeaser" hidden><button class="bot-teaser__x" data-teaser-x aria-label="Dismiss">${icon('x')}</button><button class="bot-teaser__msg" data-bot><b>Falcon Assistant</b><span>Hi! 👋 Need help choosing a camera? Ask me anything.</span></button></div>
  <nav class="mbar" aria-label="Quick links">
    <a href="index.html" class="${page === 'home' ? 'is-active' : ''}">${icon('home')}<span>Home</span></a>
    <a href="shop.html" class="${page === 'shop' || page === 'product' ? 'is-active' : ''}">${icon('grid')}<span>Shop</span></a>
    <a href="support.html" class="${page === 'support' ? 'is-active' : ''}">${icon('headset')}<span>Support</span></a>
    <button data-cart>${icon('bag')}<span>Cart</span><i class="mbar__count" data-cart-count-bar></i></button>
    <button data-chatpick aria-expanded="false">${icon('chat')}<span>Chat</span></button>
  </nav>
  <div class="chatpick" id="chatpick" hidden>
    <button class="chatpick__bot" data-bot><img src="assets/brand/falcon-icon-white.png" alt=""><span><b>Falcon Assistant</b><small>Instant answers, any time</small></span></button>
    <a class="chatpick__wa" href="${waLink('Hello Falcon Eye! I want to know about CCTV cameras.')}" target="_blank" rel="noopener">${icon('wa')}<span><b>WhatsApp</b><small>Usually replies within minutes</small></span></a>
    ${C.messenger ? `<a class="chatpick__ms" href="${C.messenger}" target="_blank" rel="noopener">${icon('messenger')}<span><b>Messenger</b><small>Chat with us on Facebook</small></span></a>` : ''}
    <a class="chatpick__call" href="${tel}">${icon('phone')}<span><b>Call us</b><small>${C.phone}</small></span></a>
  </div>
  <button class="music-btn" id="musicBtn" aria-pressed="false" aria-label="Background music"><span class="music-btn__bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="music-btn__off" aria-hidden="true">${icon('musicOff')}</span><span class="music-btn__tip">Music</span></button>
  <button class="to-top" aria-label="Back to top"><svg class="ring" viewBox="0 0 46 46"><circle cx="23" cy="23" r="21" stroke-dasharray="132" stroke-dashoffset="132"/></svg>${icon('chevU', 'ico')}</button>

  <div class="overlay" id="cartOverlay" aria-hidden="true"><div class="overlay__scrim" data-close></div>
    <aside class="drawer" role="dialog" aria-label="Shopping cart">
      <div class="drawer__head"><h3>Your cart <span data-cart-count-text>0</span></h3><button class="icon-btn" data-close aria-label="Close cart">${icon('x')}</button></div>
      <div class="drawer__body" data-lenis-prevent><div data-cart-items></div></div>
      <div class="drawer__foot" data-cart-foot></div>
    </aside></div>

  <div class="overlay" id="searchOverlay" aria-hidden="true"><div class="overlay__scrim" data-close></div>
    <div class="palette" role="dialog" aria-label="Search">
      <div class="palette__input">${icon('search')}<input type="search" placeholder="Search cameras, solar, 4G, model no…" aria-label="Search" autocomplete="off"><kbd>ESC</kbd></div>
      <div class="palette__results" data-lenis-prevent></div>
    </div></div>

  <div class="overlay" id="modalOverlay" aria-hidden="true"><div class="overlay__scrim" data-close></div>
    <div class="modal" role="dialog" data-lenis-prevent><button class="icon-btn modal__close" data-close aria-label="Close">${icon('x')}</button><div data-modal-body></div></div></div>

  <div class="ctray" id="ctray"><span class="ctray__label" style="font-weight:700;font-size:14px">Compare</span><div class="ctray__items"></div>
    <button class="btn btn--accent btn--sm" data-open-compare>Compare now</button><button class="icon-btn" style="color:#fff" data-clear-compare aria-label="Clear compare">${icon('x')}</button></div>
  <div class="toasts" aria-live="polite"></div>`;

  document.body.insertAdjacentHTML('afterbegin', header);
  document.body.insertAdjacentHTML('beforeend', footer);
}

/* ---------- Loader ----------
   A security-camera "boot" on every page load:
     viewfinder corners draw in → the falcon logo pulls into focus → the orange swoosh wraps around it
     → status + percentage count up (REC light and a live clock, like a CCTV overlay) → "System secure"
     → the screen opens like a camera iris and the page appears.
   Full length (~2.6 s) on the first visit and on every reload; a quicker cut (~1.2 s) when moving between pages.
   The percentage follows real loading: it never reaches 100% before the fonts, the page and its main images are ready
   (capped, so a slow network never keeps the visitor waiting more than ~4.5 s).
   The <head> of every page adds html.fe-boot, which keeps the page hidden until this loader covers it (no flash). */
function runLoader() {
  const root = document.documentElement;
  let fired = false;
  const ready = () => {
    if (fired) return; fired = true;
    root.classList.add('is-ready');
    document.dispatchEvent(new CustomEvent('fe:ready'));
  };
  // fire after the page scripts (deferred) have rendered their content
  const whenDom = fn => document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', fn, { once: true }) : fn();
  const nav = performance.getEntriesByType ? performance.getEntriesByType('navigation')[0] : null;
  const full = !sessionStorage.getItem('fe_loaded') || !nav || nav.type === 'reload' || nav.type === 'navigate' && !document.referrer.startsWith(location.origin);
  const K = full ? 1 : .45;                                   // time scale of every step
  const MIN = reduced ? 700 : full ? 2600 : 1150;             // shortest time on screen (ms)
  const BN = root.lang === 'bn';
  const STEPS = BN
    ? [[0, 'ক্যামেরা চালু হচ্ছে'], [34, '4G · Wi-Fi সংযোগ হচ্ছে'], [68, 'নাইট ভিশন প্রস্তুত'], [100, 'সিস্টেম সুরক্ষিত']]
    : [[0, 'Initialising cameras'], [34, 'Connecting 4G · Wi-Fi'], [68, 'Night vision ready'], [100, 'System secure']];

  const el = document.createElement('div');
  el.className = 'loader' + (full ? '' : ' loader--quick');
  el.style.setProperty('--k', K);
  el.setAttribute('aria-hidden', 'true');
  el.setAttribute('data-no-i18n', '');
  el.innerHTML = `
    <div class="loader__grid"></div>
    <div class="loader__stage">
      <span class="lf lf--tl"></span><span class="lf lf--tr"></span><span class="lf lf--bl"></span><span class="lf lf--br"></span>
      <div class="loader__hud loader__hud--top"><span class="ld-rec"><i></i>REC</span><span class="ld-cam">CAM 01</span><span class="ld-clock"></span></div>
      <div class="loader__logo">
        <img class="loader__swoosh" src="assets/brand/loader-swoosh.webp" alt="">
        <img class="loader__mark" src="assets/brand/loader-mark.webp" alt="">
        <i class="loader__scan"></i>
      </div>
      <div class="loader__hud loader__hud--bottom"><span class="ld-status"><i></i><em>${STEPS[0][1]}</em></span><span class="ld-pct">0%</span></div>
      <div class="loader__bar"><i></i></div>
    </div>`;
  document.body.prepend(el);
  document.body.classList.add('is-loading');
  root.classList.remove('fe-boot');

  const $c = el.querySelector('.ld-clock'), $p = el.querySelector('.ld-pct'), $s = el.querySelector('.ld-status em'), bar = el.querySelector('.loader__bar i');
  const pad = n => String(n).padStart(2, '0');
  const clock = () => { const d = new Date(); $c.textContent = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`; };
  clock(); const clockT = setInterval(clock, 1000);

  // what "loaded" means: fonts, the page itself, and the first images (each capped)
  const cap = ms => new Promise(r => setTimeout(r, ms));
  const fonts = Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), cap(2500)]);
  const dom = new Promise(r => whenDom(r));
  const loaded = Promise.race([new Promise(r => document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true })), cap(MIN + 1900)]);
  let gate = false;
  Promise.all([fonts, dom, loaded]).then(() => { gate = true; });

  const t0 = performance.now(), ease = t => 1 - Math.pow(1 - t, 2.2);
  let shown = 0, step = 0, done = false;
  const frame = now => {
    if (done) return;
    const tp = Math.min(1, (now - t0) / MIN);
    const target = (gate ? ease(tp) : Math.min(.92, ease(tp))) * 100;
    shown += (target - shown) * .18;
    if (target - shown < .4) shown = target;
    const pct = Math.floor(shown);
    $p.textContent = pct + '%';
    bar.style.transform = `scaleX(${shown / 100})`;
    while (step < STEPS.length - 1 && pct >= STEPS[step + 1][0]) { step++; $s.textContent = STEPS[step][1]; }
    if (gate && tp >= 1 && pct >= 100) return finish();
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);

  function finish() {
    done = true;
    el.classList.add('is-secure');
    setTimeout(() => {
      clearInterval(clockT);
      sessionStorage.setItem('fe_loaded', 1);
      el.classList.add('is-done');               // iris opens
      document.body.classList.remove('is-loading');
      ready();                                    // hero animations start while the iris opens
      setTimeout(() => el.remove(), 1300);
    }, reduced ? 150 : 420 * K + 120);
  }
}

/* ---------- Smooth scroll ---------- */
let lenis = null;
function initScroll() {
  if (window.Lenis && !reduced) {
    // lerp-based smoothing follows the wheel closely (feels responsive, not floaty); touch keeps native scrolling
    lenis = new Lenis({ lerp: 0.11, smoothWheel: true, wheelMultiplier: 1, syncTouch: false });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href*="#"]');
    if (!a) return;
    const url = new URL(a.href, location.href);
    if (url.pathname !== location.pathname || !url.hash || url.hash === '#') return;
    const target = $(url.hash);
    if (!target) return;
    e.preventDefault();
    closeAll();
    scrollToEl(target);
    history.replaceState(null, '', url.hash);
  });
  if (location.hash) document.addEventListener('fe:ready', () => { const t = $(location.hash); if (t) setTimeout(() => scrollToEl(t), 200); }, { once: true });
}
function scrollToEl(el) {
  const off = -($('#header')?.offsetHeight || 70) - 10;
  if (lenis) lenis.scrollTo(el, { offset: off, duration: 1 });
  else scrollTo({ top: el.getBoundingClientRect().top + scrollY + off, behavior: reduced ? 'auto' : 'smooth' });
}
const lockScroll = on => { if (lenis) on ? lenis.stop() : lenis.start(); document.documentElement.style.overflow = on ? 'hidden' : ''; };

/* ---------- Scroll effects ---------- */
function initScrollFx() {
  // Kept cheap on purpose: no layout reads while scrolling, and classes/styles are only written when they change.
  const header = $('#header'), toTop = $('.to-top'), ring = $('.to-top circle'), topbar = $('.topbar'), root = document.documentElement, mega = $('.mega');
  let last = 0, topH = 0, headH = 0, docH = 0, megaTop = -1, st = {};
  const measure = () => { topH = topbar ? topbar.offsetHeight : 0; headH = header.offsetHeight; docH = root.scrollHeight - innerHeight; megaTop = -1; };
  const set = (k, v, fn) => { if (st[k] !== v) { st[k] = v; fn(v); } };
  const onScroll = () => {
    const y = scrollY;
    set('scrolled', y > 10, v => header.classList.toggle('is-scrolled', v));
    if (Math.abs(y - last) > 4) {
      set('hidden', y > 400 && y > last && !header.matches(':hover'), v => header.classList.toggle('is-hidden', v));
      last = y;
    }
    set('top', y > 700, v => toTop.classList.toggle('is-shown', v));
    if (st.top) ring.style.strokeDashoffset = 132 - 132 * (docH > 0 ? Math.min(1, y / docH) : 0);
    const mt = Math.max(0, topH - y) + headH;
    // set on the menu itself, not on <html>: changing a variable on the root restyles the whole page (a visible hitch)
    if (mt !== megaTop) { megaTop = mt; if (mega) mega.style.top = mt + 'px'; }
  };
  measure();
  addEventListener('resize', () => { measure(); onScroll(); }, { passive: true });
  new ResizeObserver(() => { docH = root.scrollHeight - innerHeight; }).observe(document.body);
  if (lenis) lenis.on('scroll', onScroll); else addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop.addEventListener('click', () => lenis ? lenis.scrollTo(0, { duration: 1.2 }) : scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ---------- Background music ----------
   A soft ambient tune made live in the browser (no audio file needed, nothing to license).
   To use your own licensed track instead, set CONFIG.musicSrc to an mp3 path in data.js.
   Browsers only allow sound after the visitor's first tap, click or key press, so the music
   starts then. The on/off choice is remembered (fe_music). */
function initMusic() {
  const btn = $('#musicBtn');
  if (!btn) return;
  const wantOn = () => store.get('music', 'on') !== 'off';
  let ctx, master, bus, timer, audioEl, playing = false, nextChord = 0, nextBell = 0, ci = 0;
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
  // Cmaj9 · Am9 · Fmaj7 · G6sus: slow and calm
  const CHORDS = [[48, 55, 59, 62, 64], [45, 52, 55, 59, 64], [41, 48, 52, 57, 60], [43, 50, 55, 60, 62]];
  const BELL = [72, 74, 76, 79, 81, 84];
  const reverb = sec => {
    const len = ctx.sampleRate * sec, b = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); }
    return b;
  };
  const build = () => {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0;
    bus = ctx.createGain();
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1500; lp.Q.value = .3;
    const rev = ctx.createConvolver(); rev.buffer = reverb(4);
    const wet = ctx.createGain(); wet.gain.value = .6;
    const dry = ctx.createGain(); dry.gain.value = .55;
    bus.connect(lp); lp.connect(dry); lp.connect(rev); rev.connect(wet);
    dry.connect(master); wet.connect(master); master.connect(ctx.destination);
  };
  const voice = (freq, t, dur, gain, type, attack, release) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.setValueAtTime(gain, t + dur - release);
    g.gain.linearRampToValueAtTime(0, t + dur);
    o.connect(g); g.connect(bus); o.start(t); o.stop(t + dur + .05);
  };
  const schedule = () => {
    const now = ctx.currentTime;
    while (nextChord < now + 3) {               // a new pad chord every 8 s, overlapping
      CHORDS[ci % CHORDS.length].forEach((m, k) => {
        voice(mtof(m), nextChord, 10, k ? .028 : .04, 'sine', 3, 3.5);
        voice(mtof(m) * 1.003, nextChord, 10, .012, 'triangle', 3.5, 3.5);
      });
      ci++; nextChord += 8;
    }
    while (nextBell < now + 3) {                // a few soft bell notes on top
      if (Math.random() < .7) voice(mtof(BELL[Math.floor(Math.random() * BELL.length)]), nextBell, 3.2, .018, 'sine', .02, 3);
      nextBell += 1.6 + Math.random() * 2.4;
    }
  };
  const fade = (to, sec) => { const t = ctx.currentTime; master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(master.gain.value, t); master.gain.linearRampToValueAtTime(to, t + sec); };
  const start = () => {
    if (playing) return;
    playing = true; setBtn();
    if (C.musicSrc) {
      // the track plays through a gain node so the soft fade-in also works on iPhone (iOS ignores audio.volume)
      if (!audioEl) {
        audioEl = new Audio(C.musicSrc); audioEl.loop = true; audioEl.preload = 'auto';
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        master = ctx.createGain(); master.gain.value = 0;
        ctx.createMediaElementSource(audioEl).connect(master); master.connect(ctx.destination);
      }
      ctx.resume().then(() => audioEl.play()).then(() => fade(.4, 3)).catch(() => { playing = false; setBtn(); });
      return;
    }
    if (!ctx) build();
    ctx.resume().then(() => {
      nextChord = nextBell = ctx.currentTime + .1;
      schedule(); clearInterval(timer); timer = setInterval(schedule, 1000);
      fade(.55, 4);
    });
  };
  const stop = () => {
    if (!playing) return;
    playing = false; setBtn();
    if (audioEl) { fade(0, .6); setTimeout(() => { if (!playing) audioEl.pause(); }, 700); return; }
    if (!ctx) return;
    fade(0, .8); clearInterval(timer);
    setTimeout(() => { if (!playing) ctx.suspend(); }, 900);
  };
  function setBtn() { btn.classList.toggle('is-on', playing); btn.setAttribute('aria-pressed', playing); }
  btn.addEventListener('click', e => {
    e.stopPropagation();
    if (playing) { store.set('music', 'off'); stop(); } else { store.set('music', 'on'); start(); }
  });
  // start on the first interaction with the page, if the visitor hasn't turned it off
  const first = e => {
    if (e.target.closest && e.target.closest('#musicBtn')) return;
    ['pointerdown', 'keydown', 'touchend'].forEach(t => removeEventListener(t, first, true));
    if (wantOn()) start();
  };
  ['pointerdown', 'keydown', 'touchend'].forEach(t => addEventListener(t, first, true));
  // pause while the tab is hidden, resume when back
  document.addEventListener('visibilitychange', () => {
    if (!playing) return;
    if (document.hidden) { audioEl ? audioEl.pause() : ctx && ctx.suspend(); }
    else { audioEl ? audioEl.play().catch(() => {}) : ctx && ctx.resume(); }
  });
}

function splitText(root = document) {
  $$('[data-split]:not([data-split-done])', root).forEach(el => {
    el.dataset.splitDone = 1;
    let i = 0;
    const walk = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.append(' '); return; }
            const w = document.createElement('span'); w.className = 'w';
            const s = document.createElement('span'); s.textContent = part; s.style.setProperty('--i', i++);
            w.append(s); frag.append(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && !n.classList.contains('w')) {
          if (n.classList.contains('hl')) { const w = document.createElement('span'); w.className = 'w'; const s = document.createElement('span'); s.style.setProperty('--i', i++); n.replaceWith(w); s.append(n); w.append(s); }
          else walk(n);
        }
      });
    };
    walk(el);
  });
}

let revealIO;
function initReveal(root = document) {
  splitText(root);
  if (!revealIO) revealIO = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-inview'); revealIO.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px', threshold: .12 });
  $$('[data-reveal],[data-split],.hl,[data-stagger]', root).forEach(el => {
    if (el.hasAttribute('data-stagger')) {
      [...el.children].forEach((c, i) => { if (!c.hasAttribute('data-reveal')) c.setAttribute('data-reveal', el.dataset.stagger || ''); c.style.setProperty('--d', (i % 8) * .08 + 's'); revealIO.observe(c); });
    } else revealIO.observe(el);
  });
}

function initCounters(root = document) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    const el = e.target, to = parseFloat(el.dataset.count), dec = (el.dataset.count.split('.')[1] || '').length, dur = 1800, t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / dur), v = to * (1 - Math.pow(1 - k, 4)); el.textContent = v.toLocaleString(C.locale, { minimumFractionDigits: dec, maximumFractionDigits: dec }); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: .4 });
  $$('[data-count]', root).forEach(el => io.observe(el));
}

function initMagnetic(root = document) {
  if (matchMedia('(hover: none)').matches || reduced) return;
  $$('[data-magnetic]', root).forEach(el => {
    el.addEventListener('mousemove', e => { const r = el.getBoundingClientRect(); el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`; });
    el.addEventListener('mouseleave', () => el.style.transform = '');
  });
}

/* ---------- Overlays ---------- */
function openOverlay(id) {
  closeAll(true);
  const o = $('#' + id); o.classList.add('is-open'); o.setAttribute('aria-hidden', 'false'); lockScroll(true);
  setTimeout(() => (o.querySelector('input') || o.querySelector('[data-close]'))?.focus({ preventScroll: true }), 80);
}
function closeAll(silent) {
  $$('.overlay.is-open, .mnav.is-open').forEach(o => { o.classList.remove('is-open'); o.setAttribute('aria-hidden', 'true'); });
  if (!silent) lockScroll(false);
}

/* ---------- Cart ---------- */
let cart = store.get('cart', []);
const cartTotal = () => cart.reduce((s, i) => s + i.price * i.qty, 0);
const cartCount = () => cart.reduce((s, i) => s + i.qty, 0);
function saveCart() { store.set('cart', cart); updateBadges(); renderCart(); document.dispatchEvent(new CustomEvent('fe:cart')); }
function addToCart(id, { qty = 1, variant = '', price, name, from } = {}) {
  const p = byId(id); if (!p) return;
  const key = id + '|' + variant;
  const it = cart.find(i => i.key === key);
  if (it) it.qty += qty;
  else cart.push({ key, id, variant, qty, price: price ?? p.price, name: name ?? p.name });
  saveCart();
  if (from) flyToCart(from);
  const b = $('[data-cart-count]'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
  toast(`<b>${esc(name ?? p.name)}</b> added to cart <a href="#" data-cart>View cart</a>`);
}
function flyToCart(from) {
  if (reduced) return;
  const target = $('[data-cart]').getBoundingClientRect(), r = from.getBoundingClientRect();
  const f = document.createElement('div'); f.className = 'fly'; f.innerHTML = icon('bag');
  f.style.left = r.left + r.width / 2 - 23 + 'px'; f.style.top = r.top + r.height / 2 - 23 + 'px';
  document.body.append(f);
  const dx = target.left + target.width / 2 - (r.left + r.width / 2), dy = target.top + target.height / 2 - (r.top + r.height / 2);
  f.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${dx * .5}px,${dy - 120}px) scale(1.1)`, opacity: 1, offset: .5 }, { transform: `translate(${dx}px,${dy}px) scale(.3)`, opacity: .2 }], { duration: 800, easing: 'cubic-bezier(.5,0,.5,1)' }).onfinish = () => f.remove();
}
function renderCart() {
  const box = $('[data-cart-items]'), foot = $('[data-cart-foot]');
  $('[data-cart-count-text]').textContent = cartCount();
  if (!cart.length) {
    box.innerHTML = `<div class="empty"><div class="ic">${icon('bag')}</div><b style="color:var(--ink);font-size:18px">Your cart is empty</b><p>Not sure where to start? Our Kit Builder picks the right system for you.</p><a class="btn btn--sm" href="kit-builder.html">Build my kit ${icon('arrow', 'arrow')}</a></div>`;
    foot.innerHTML = ''; return;
  }
  box.innerHTML = cart.map(i => { const p = byId(i.id); return `<div class="citem" data-key="${esc(i.key)}">
    ${media(IMG.product(i.id, 1), { icon: catOf(p.cat).icon, alt: p.name })}
    <div><b>${esc(i.name)}</b><small>${i.variant ? esc(i.variant) + ' · ' : ''}${money(i.price)}</small>
      <div class="stepper stepper--sm"><button data-q="-1" aria-label="Decrease">${icon('minus')}</button><input value="${i.qty}" inputmode="numeric" aria-label="Quantity"><button data-q="1" aria-label="Increase">${icon('plus')}</button></div></div>
    <div class="citem__right"><b>${money(i.price * i.qty)}</b><button class="rm" data-rm>${icon('trash')} Remove</button></div></div>`; }).join('');
  const total = cartTotal(), left = Math.max(0, C.freeShippingOver - total);
  foot.innerHTML = `<div class="ship-meter">${left ? `Add <b>${money(left)}</b> more for <b>free delivery</b>` : `🎉 You unlocked <b>free delivery</b>`}<div class="ship-meter__bar"><i style="width:${Math.min(100, total / C.freeShippingOver * 100)}%"></i></div></div>
    <div class="sum-row total"><span>Subtotal</span><b>${money(total)}</b></div>
    <a class="btn btn--accent btn--block btn--lg" href="checkout.html">Checkout securely ${icon('arrow', 'arrow')}</a>
    <a class="btn btn--wa btn--block" target="_blank" rel="noopener" href="${waLink('Hello Falcon Eye, I want to order:\n' + cart.map(i => `• ${i.qty} × ${i.name}${i.variant ? ' (' + i.variant + ')' : ''}`).join('\n') + '\nTotal: ' + money(total))}">${icon('wa')} Order on WhatsApp</a>`;
  hydrateMedia(box);
}
function updateBadges() {
  const cc = $('[data-cart-count]'), wc = $('[data-wish-count]'), n = cartCount(), w = store.get('wish', []).length;
  cc.textContent = n; cc.classList.toggle('has', n > 0);
  const bc = $('[data-cart-count-bar]'); if (bc) { bc.textContent = n; bc.classList.toggle('has', n > 0); }
  wc.textContent = w; wc.classList.toggle('has', w > 0);
}

/* ---------- Falcon Assistant (chatbot) ----------
   The launcher is on every page; chatbot.js only downloads when the chat is first opened. */
let botLoading = null;
function openBot() {
  if (window.FEBot) { window.FEBot.toggle(); return; }
  if (!botLoading) botLoading = new Promise((ok, fail) => { const s = document.createElement('script'); s.src = 'assets/js/chatbot.js'; s.onload = ok; s.onerror = fail; document.head.append(s); });
  botLoading.then(() => window.FEBot.open(), () => { botLoading = null; toast('Chat could not load. Please try WhatsApp.', 'info'); });
}
function hideTeaser() { const t = $('#botTeaser'); if (t) t.hidden = true; sessionStorage.setItem('fe_teaser', '1'); }
/* a short greeting pops up once per visit, a few seconds after the page opens */
function initBotTeaser() {
  if (sessionStorage.getItem('fe_teaser') || document.body.dataset.page === 'checkout') return;
  setTimeout(() => { const t = $('#botTeaser'); if (t && !window.FEBot) t.hidden = false; }, 5000);
}

/* ---------- Wishlist / Compare ---------- */
function toggleWish(id, btn) {
  let w = store.get('wish', []);
  const on = !w.includes(id);
  w = on ? [...w, id] : w.filter(x => x !== id);
  store.set('wish', w); updateBadges();
  $$(`[data-wish="${id}"]`).forEach(b => b.classList.toggle('is-on', on));
  if (on && btn && !reduced) btn.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.35)' }, { transform: 'scale(1)' }], { duration: 450, easing: 'cubic-bezier(.34,1.8,.64,1)' });
  toast(on ? `Saved to wishlist <a href="shop.html?wish=1">View</a>` : 'Removed from wishlist', on ? 'heart' : 'check');
}
function toggleCompare(id) {
  let c = store.get('cmp', []);
  if (c.includes(id)) c = c.filter(x => x !== id);
  else { if (c.length >= 3) { toast('You can compare up to 3 products', 'info'); return; } c.push(id); }
  store.set('cmp', c); renderTray();
}
function renderTray() {
  const c = store.get('cmp', []), tray = $('#ctray');
  $$('[data-compare]').forEach(b => b.classList.toggle('is-on', c.includes(b.dataset.compare)));
  tray.classList.toggle('is-shown', c.length > 0);
  $('.ctray__items', tray).innerHTML = [0, 1, 2].map(i => c[i] ? media(IMG.product(c[i], 1), { icon: catOf(byId(c[i]).cat).icon }) : '<span class="ctray__slot"></span>').join('');
  hydrateMedia(tray);
}
function openCompare() {
  const items = store.get('cmp', []).map(byId).filter(Boolean);
  if (items.length < 2) { toast('Add at least 2 products to compare', 'info'); return; }
  const rows = [
    ['Price', p => `<b>${money(p.price)}</b>`, p => -p.price],
    ['Rating', p => `${p.rating} ★ (${p.reviews})`, p => p.rating],
    ['Product partner', p => partnerLogo(p.brand) || '—'],
    ['Resolution', p => resLabel(p) || '—', p => (p.res || 0) * (p.lenses || 1)],
    ['Lenses', p => p.lenses ? p.lenses + (p.zoom ? ` · ${p.zoom}× optical zoom` : '') : '—', p => (p.lenses || 0) + (p.zoom || 0) / 10],
    ['Pan / tilt', p => p.pan || 'Fixed'],
    ['Night vision', p => p.night ? nightLabel[p.night] + (p.ir ? ` · ${p.ir} m` : '') : '—', p => p.ir || 0],
    ['Connection', p => p.conn ? connLabel[p.conn] + (p.lan ? ' + Ethernet' : '') : '—'],
    ['Power', p => p.power ? powerLabel[p.power] : '—'],
    ['Use', p => p.env ? ({ outdoor: 'Outdoor', indoor: 'Indoor', both: 'Indoor & outdoor' })[p.env] : '—'],
    ['Key features', p => (p.features || []).join(', ')]
  ];
  $('[data-modal-body]').innerHTML = `<div style="padding:32px 28px 8px"><span class="eyebrow">Side by side</span><h3 class="h-3" style="margin-top:10px">Compare products</h3></div>
  <div style="overflow:auto;padding:0 28px 28px" data-lenis-prevent><table class="ctable"><tr><th></th>${items.map(p => `<td style="min-width:200px">${media(IMG.product(p.id, 1), { icon: catOf(p.cat).icon })}<b style="font-family:var(--f-body)">${esc(p.name)}</b><small style="display:block;color:var(--muted);font-family:var(--f-mono);font-size:11px;margin-top:4px">${esc(p.model)}</small></td>`).join('')}</tr>
  ${rows.map(([l, f, score]) => { const best = score ? Math.max(...items.map(score)) : null; return `<tr><th>${l}</th>${items.map(p => `<td class="${score && score(p) === best && items.length > 1 ? 'best' : ''}">${f(p)}</td>`).join('')}</tr>`; }).join('')}
  <tr><th></th>${items.map(p => `<td><button class="add-btn" data-add="${p.id}">${icon('bag')} Add to cart</button></td>`).join('')}</tr></table></div>`;
  hydrateMedia($('[data-modal-body]'));
  openOverlay('modalOverlay');
}

/* ---------- Quick view ---------- */
function quickView(id) {
  const p = byId(id), c = catOf(p.cat);
  $('[data-modal-body]').innerHTML = `<div class="qv">
    <div class="qv__media">${media(IMG.product(p.id, 1), { icon: c.icon, alt: p.name })}<div class="vf"><i></i><i></i><i></i><i></i></div>${p.brand ? `<span class="pcard__partner">${partnerLogo(p.brand)}</span>` : ''}</div>
    <div class="qv__body"><span class="pcard__model">${esc(p.model)} · ${esc(c.name)}</span><h3>${esc(p.name)}</h3>
      <span class="rating"><i class="stars" style="--v:${p.rating / 5 * 100}%"></i>${p.rating} · ${p.reviews} reviews</span>
      <div class="pd__price"><b style="font-size:30px">${money(p.price)}</b>${p.oldPrice ? `<s>${money(p.oldPrice)}</s>` : ''}</div>
      <p style="color:var(--muted)">${esc(p.short)}</p>
      <ul class="kit__list">${p.highlights.map(h => `<li>${icon('check')}${esc(h)}</li>`).join('')}</ul>
      <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" data-add="${p.id}">${icon('bag')} Add to cart</button><a class="btn btn--ghost" href="product.html?id=${p.id}">Full details ${icon('arrow', 'arrow')}</a></div>
    </div></div>`;
  hydrateMedia($('[data-modal-body]'));
  openOverlay('modalOverlay');
}

/* ---------- Search palette ---------- */
function initSearch() {
  const ov = $('#searchOverlay'), input = $('input', ov), res = $('.palette__results', ov);
  let active = 0;
  const hl = (t, q) => q ? esc(t).replace(new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>') : esc(t);
  const draw = () => {
    const q = input.value.trim().toLowerCase();
    if (!q) {
      res.innerHTML = `<h6>Popular searches</h6><div class="palette__chips">${['Solar', '4G', 'Dual lens', 'Triple lens', 'Indoor', 'Zoom', 'Battery', 'Kit'].map(t => `<button data-q="${t}">${t}</button>`).join('')}</div>
      <h6>Shop by partner</h6><div class="palette__partners">${Object.keys(PARTNERS).map(b => `<a href="shop.html?brand=${b}" style="--pb:${PARTNERS[b].color}" aria-label="${PARTNERS[b].name} products">${partnerLogo(b)}</a>`).join('')}</div>
      <h6>Shop by category</h6>${CATS.slice(0, 5).map(c => `<a class="sres" href="shop.html?cat=${c.id}"><span class="ic" style="width:52px;height:52px;border-radius:10px;display:grid;place-items:center;background:var(--blue-50);color:var(--blue)">${icon(c.icon)}</span><span><b>${c.name}</b><small>${c.blurb}</small></span></a>`).join('')}`;
      $$('.palette__chips button', res).forEach(b => b.onclick = () => { input.value = b.dataset.q; draw(); input.focus(); });
      return;
    }
    const words = q.split(/\s+/);
    const hits = P.filter(p => !p.hidden).map(p => { const hay = [p.name, p.model, catOf(p.cat).name, ...(p.features || []), p.short, resLabel(p), p.lenses === 2 ? 'dual lens' : p.lenses === 3 ? 'triple lens' : '', p.zoom ? 'zoom' : '', p.night === 'ir' ? 'ir night' : 'color night', connLabel[p.conn] || '', p.power || '', PARTNERS[p.brand]?.name || ''].join(' ').toLowerCase(); const s = words.every(w => hay.includes(w)) ? (p.name.toLowerCase().includes(q) ? 2 : 1) : 0; return [p, s]; })
      .filter(x => x[1]).sort((a, b) => b[1] - a[1]).map(x => x[0]);
    active = 0;
    res.innerHTML = hits.length ? `<h6>Products</h6>` + hits.map((p, i) => `<a class="sres ${i === 0 ? 'is-active' : ''}" href="product.html?id=${p.id}">${media(IMG.product(p.id, 1), { icon: catOf(p.cat).icon })}<span><b>${hl(p.name, q)}</b><small>${esc(p.model)} · ${esc(catOf(p.cat).name)}</small></span>${p.brand ? `<span class="sres__partner">${partnerLogo(p.brand)}</span>` : ''}<span class="p">${money(p.price)}</span></a>`).join('')
      : `<div class="empty" style="padding:40px 10px"><div class="ic">${icon('search')}</div><b style="color:var(--ink)">No results for “${esc(q)}”</b><p>Try “indoor”, “4G” or “solar”, or <a class="link-arrow" href="${waLink('Hi, I am looking for: ' + q)}" target="_blank" rel="noopener">ask us on WhatsApp</a></p></div>`;
    hydrateMedia(res);
  };
  input.addEventListener('input', draw);
  input.addEventListener('keydown', e => {
    const items = $$('.sres', res);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); active = (active + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length; items.forEach((x, i) => x.classList.toggle('is-active', i === active)); items[active]?.scrollIntoView({ block: 'nearest' }); }
    if (e.key === 'Enter') { const a = items[active] || items[0]; if (a) location.href = a.href; else location.href = 'shop.html?q=' + encodeURIComponent(input.value); }
  });
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openOverlay('searchOverlay'); draw(); }
    if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); openOverlay('searchOverlay'); draw(); }
    if (e.key === 'Escape') closeAll();
  });
  draw();
}

/* ---------- Toast ---------- */
function toast(html, ic = 'check') {
  const t = document.createElement('div'); t.className = 'toast';
  t.innerHTML = `<span class="ic" ${ic !== 'check' ? 'style="background:var(--blue)"' : ''}>${icon(ic)}</span><span>${html}</span>`;
  $('.toasts').append(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 400); }, 3200);
}

/* ---------- Global events ---------- */
function bindGlobal() {
  document.addEventListener('click', e => {
    const t = e.target;
    let el;
    if ((el = t.closest('[data-lang]'))) {
      const l = el.dataset.lang;
      if (l !== LANG) { localStorage.setItem('fe_lang', l); location.reload(); }
      return;
    }
    if ((el = t.closest('[data-add]'))) {
      e.preventDefault();
      addToCart(el.dataset.add, { from: el });
      if (el.classList.contains('add-btn')) { el.classList.add('is-added'); const s = el.querySelector('span'); const old = s?.textContent; if (s) s.textContent = 'Added'; setTimeout(() => { el.classList.remove('is-added'); if (s) s.textContent = old; }, 1600); }
      return;
    }
    if ((el = t.closest('[data-wish]'))) { e.preventDefault(); toggleWish(el.dataset.wish, el); return; }
    if ((el = t.closest('[data-compare]'))) { e.preventDefault(); toggleCompare(el.dataset.compare); return; }
    if ((el = t.closest('[data-quick]'))) { e.preventDefault(); quickView(el.dataset.quick); return; }
    if (t.closest('[data-cart]')) { e.preventDefault(); renderCart(); openOverlay('cartOverlay'); return; }
    if (t.closest('[data-search]')) { openOverlay('searchOverlay'); return; }
    if (t.closest('[data-open-compare]')) { openCompare(); return; }
    if (t.closest('[data-clear-compare]')) { store.set('cmp', []); renderTray(); return; }
    if (t.closest('[data-mnav]')) { const m = $('#mnav'); m.classList.add('is-open'); m.setAttribute('aria-hidden', 'false'); lockScroll(true); return; }
    if (t.closest('[data-close],[data-close-mnav]')) { closeAll(); return; }
    if (t.closest('[data-bot]')) { e.preventDefault(); const p = $('#chatpick'); if (p) p.hidden = true; hideTeaser(); openBot(); return; }
    if (t.closest('[data-teaser-x]')) { hideTeaser(); return; }
    if ((el = t.closest('[data-chatpick]'))) { const p = $('#chatpick'), open = p.hidden; p.hidden = !open; el.setAttribute('aria-expanded', open); return; }
    if (!t.closest('#chatpick')) { const p = $('#chatpick'); if (p && !p.hidden) { p.hidden = true; $('[data-chatpick]')?.setAttribute('aria-expanded', 'false'); } }
    const ci = t.closest('.citem');
    if (ci) {
      const it = cart.find(i => i.key === ci.dataset.key); if (!it) return;
      if ((el = t.closest('[data-q]'))) { it.qty = Math.max(1, it.qty + +el.dataset.q); saveCart(); }
      if (t.closest('[data-rm]')) { cart = cart.filter(i => i !== it); ci.style.transition = 'all .35s'; ci.style.opacity = 0; ci.style.transform = 'translateX(40px)'; setTimeout(saveCart, 300); }
    }
  });
  document.addEventListener('change', e => {
    const ci = e.target.closest('.citem');
    if (ci && e.target.matches('input')) { const it = cart.find(i => i.key === ci.dataset.key); it.qty = Math.max(1, parseInt(e.target.value) || 1); saveCart(); }
  });
  addEventListener('storage', e => { if (e.key === 'fe_cart') { cart = store.get('cart', []); updateBadges(); renderCart(); } });
}

/* ---------- Tabs pill helper ---------- */
function initTabs(root) {
  const pill = $('.tabs__pill', root);
  const move = b => { pill.style.width = b.offsetWidth + 'px'; pill.style.transform = `translateX(${b.offsetLeft}px)`; };
  const act = $('.is-active', root) || $('button', root);
  requestAnimationFrame(() => move(act));
  addEventListener('resize', () => move($('button.is-active', root)));
  return move;
}

/* ---------- Boot ---------- */
renderChrome();
runLoader();
initScroll();
bindGlobal();
updateBadges();
renderCart();
renderTray();
initSearch();
document.addEventListener('DOMContentLoaded', () => {});
const boot = () => { hydrateMedia(); initScrollFx(); initMagnetic(); initMusic(); initBotTeaser(); };
boot();
document.addEventListener('fe:ready', () => { initReveal(); initCounters(); });

window.FE = { $, $$, icon, money, payBadges, payLogo, byId,catOf, media, hydrateMedia, productCard, addToCart, toast, store, initReveal, initCounters, initMagnetic, initTabs, openOverlay, closeAll, waLink, esc, scrollToEl, get lenis() { return lenis; }, get cart() { return cart; }, setCart(c) { cart = c; saveCart(); }, cartTotal, nightLabel, connLabel, powerLabel, resLabel, partnerLogo, reduced };
})();
