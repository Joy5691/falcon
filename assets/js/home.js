/* =========================================================
   FALCON EYE — Home page interactions & visualizations
   ========================================================= */
(() => {
'use strict';
const { $, $$, icon, money, byId, catOf, media, hydrateMedia, productCard, addToCart, toast, initTabs, waLink, esc, reduced, partnerLogo, resLabel } = window.FE;
const C = window.CONFIG, P = window.PRODUCTS.filter(p => !p.hidden), CATS = window.CATEGORIES, PT = window.PARTNERS;

/* ---------- Hero: partner logos, featured product tag, quick shop ---------- */
$('#heroPartners').innerHTML = Object.keys(PT).map(b => `<a href="shop.html?brand=${b}" aria-label="${PT[b].name} products">${partnerLogo(b)}</a>`).join('');
const heroP = byId('xw1-aeu');
$('#heroTag').innerHTML = `<span><small>New · 5MP solar 4G</small><b>${money(heroP.price)}</b></span><i>${icon('arrow')}</i>`;
const quickImg = c => c.hero ? IMG.product(c.hero, 1) : IMG.product('sd-card', 1);
$('#quickCats').innerHTML = CATS.map(c => `<a class="quick__item" href="shop.html?cat=${c.id}">${media(quickImg(c), { alt: c.name, icon: c.icon })}<span>${esc(c.short)}</span></a>`).join('') +
  `<a class="quick__item quick__item--all" href="shop.html"><span class="ic">${icon('grid')}</span><span>Shop all</span></a>`;

/* ---------- Product partners ---------- */
const partnerCopy = {
  lenovo: { line: 'Solar 4G and strobe-alarm cameras for sites that need the strongest protection.', picks: ['xw1-aeu', 'g4w21-u', 'w3-u-dg'] },
  tcl: { line: 'Indoor, outdoor, solar and battery cameras for every home, shop and office.', picks: ['c9ts-u', 'w11c-u', 'g4q3-u'] }
};
$('#partnerGrid').innerHTML = Object.keys(PT).map(b => {
  const items = P.filter(p => p.brand === b), cats = [...new Set(items.map(p => catOf(p.cat).short))];
  const picks = partnerCopy[b]?.picks || items.slice(0, 3).map(p => p.id);
  return `<article class="partner partner--${b}" style="--pb:${PT[b].color}">
    <div class="partner__top"><span class="partner__logo">${partnerLogo(b, { dark: b === 'lenovo' })}</span></div>
    <p class="partner__line">${esc(partnerCopy[b]?.line || '')}</p>
    <div class="partner__cats">${cats.map(c => `<span>${esc(c)}</span>`).join('')}</div>
    <div class="partner__row">${picks.map(id => { const p = byId(id); return `<a class="partner__item" href="product.html?id=${id}" title="${esc(p.name)}">${media(IMG.product(id, 1), { alt: p.name, icon: catOf(p.cat).icon })}<span>${esc(p.model)}</span></a>`; }).join('')}</div>
    <a class="btn partner__btn" href="shop.html?brand=${b}">Shop the collection ${icon('arrow', 'arrow')}</a>
  </article>`;
}).join('');

/* ---------- Solution finder ---------- */
const places = [
  { id: 'home', name: 'Home', icon: 'home', blurb: 'House or flat' },
  { id: 'shop', name: 'Shop', icon: 'store', blurb: 'Retail & pharmacy' },
  { id: 'office', name: 'Office', icon: 'office', blurb: 'Desks & reception' },
  { id: 'warehouse', name: 'Warehouse', icon: 'warehouse', blurb: 'Stock & loading' },
  { id: 'factory', name: 'Factory', icon: 'factory', blurb: 'Large compound' },
  { id: 'farm', name: 'Farm / Site', icon: 'farm', blurb: 'No power line' }
];
/* [product id, quantity]. A matching microSD card per camera is added automatically. */
const plans = {
  home: { s: [['c9ts-u', 1], ['w3-u', 1]], m: [['c9ts-u', 2], ['w3-u', 2]], l: [['c9ts-u', 2], ['w3-u', 2], ['w11c-u', 1]] },
  shop: { s: [['c9ts-u', 2]], m: [['c9ts-u', 3], ['w8-u', 1]], l: [['c9ts-u', 4], ['w8-u', 1], ['w14-u', 1]] },
  office: { s: [['c9ts-u', 2], ['a6m-u', 1]], m: [['c9ts-u', 4], ['w3-u', 1]], l: [['c9ts-u', 6], ['w14-u', 2]] },
  warehouse: { s: [['w3-u', 2]], m: [['w14-u', 2], ['w3-u', 2]], l: [['w19c-u', 2], ['w14-u', 2], ['w10z-u', 1]] },
  factory: { s: [['w11c-u', 2]], m: [['w19c-u', 2], ['w10z-u', 1]], l: [['w19c-u', 3], ['w10z-u', 2], ['w14-u', 2]] },
  farm: { s: [['g4q3-u', 1]], m: [['g4q3-u', 2]], l: [['g4w19c-u', 1], ['g4q3-u', 2]] }
};
const SD = byId('sd-card');
let fPlace = 'home', fSize = 'm';
$('#finderOpts').innerHTML = places.map(p => `<button class="opt ${p.id === fPlace ? 'is-active' : ''}" data-p="${p.id}"><span class="ic">${icon(p.icon)}</span><b>${p.name}</b><small>${p.blurb}</small></button>`).join('');
function drawFinder() {
  const items = plans[fPlace][fSize].map(([id, q]) => ({ p: byId(id), q, price: byId(id).price }));
  const cams = items.reduce((s, x) => s + x.q, 0);
  const sdSize = fPlace === 'farm' || fSize === 'l' ? '128 GB' : '64 GB';
  items.push({ p: SD, q: cams, price: SD.variantPrice[sdSize], variant: 'Capacity: ' + sdSize, name: 'microSD card ' + sdSize, note: 'One card in each camera' });
  const total = items.reduce((s, x) => s + x.price * x.q, 0);
  const name = places.find(p => p.id === fPlace).name;
  $('#finderResult').innerHTML = `
    <span class="chip chip--dark" style="width:max-content">${icon('check')} Recommended for a ${{ s: 'small', m: 'medium', l: 'large' }[fSize]} ${name.toLowerCase()}</span>
    <h3>${cams} camera${cams > 1 ? 's' : ''} · ${fPlace === 'farm' ? 'Solar 4G system' : 'Wi-Fi smart system'}</h3>
    <ul class="finder__list">${items.map(x => `<li><span class="n">${x.q}×</span><div><b>${esc(x.name || x.p.name)}</b><span>${esc(x.note || x.p.highlights[0])}</span></div>${x.p.brand ? `<span class="finder__plogo">${partnerLogo(x.p.brand, { dark: true })}</span>` : ''}<b class="finder__price">${money(x.price * x.q)}</b></li>`).join('')}</ul>
    <div class="finder__total"><div><small>Estimated total</small><b>${money(total)}</b></div>
      <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn btn--accent" id="finderAdd">${icon('bag')} Add all to cart</button><a class="btn btn--ghost-light" href="kit-builder.html?type=${fPlace}">Customize</a></div></div>`;
  $('#finderAdd').onclick = e => items.forEach((x, i) => setTimeout(() => addToCart(x.p.id, { qty: x.q, price: x.price, variant: x.variant || '', name: x.name, from: i === 0 ? e.currentTarget : null }), i * 120));
}
$('#finderOpts').addEventListener('click', e => { const b = e.target.closest('.opt'); if (!b) return; fPlace = b.dataset.p; $$('#finderOpts .opt').forEach(o => o.classList.toggle('is-active', o === b)); drawFinder(); });
$('#finderSize').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; fSize = b.dataset.v; $$('#finderSize button').forEach(o => o.classList.toggle('is-active', o === b)); $('#finderSizeOut').textContent = b.textContent; drawFinder(); });
drawFinder();

/* ---------- Featured products with tabs ---------- */
const byRank = list => list.sort((a, b) => (b.badge ? 1 : 0) - (a.badge ? 1 : 0) || b.reviews - a.reviews);
const sets = {
  best: ['c9ts-u', 'w3-u', 'g4q3-u', 'xw1-aeu', 'w3-u-dg', 'w11c-u', 'kit-home', 's7-u'],
  indoor: byRank(P.filter(p => p.cat === 'indoor')).map(p => p.id),
  outdoor: byRank(P.filter(p => p.cat === 'outdoor')).map(p => p.id),
  solar: byRank(P.filter(p => p.cat === 'solar' || (p.cat === 'battery' && p.conn === '4g'))).map(p => p.id)
};
const grid = $('#featGrid');
function drawProducts(key) {
  // quick cross-fade between tabs (opacity only, so it stays smooth on phones)
  const swap = () => {
    grid.innerHTML = sets[key].slice(0, 8).map(id => productCard(byId(id))).join('');
    hydrateMedia(grid);
    grid.classList.remove('is-swapping');
  };
  if (!grid.innerHTML) return swap();
  grid.classList.add('is-swapping');
  setTimeout(swap, 160);
}
const tabs = $('#prodTabs'), moveTab = initTabs(tabs);
tabs.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('button', tabs).forEach(x => x.classList.toggle('is-active', x === b)); moveTab(b); drawProducts(b.dataset.f); });
drawProducts('best');

/* ---------- Day / night footage loop ----------
   Day clip plays, then the night-vision clip, then repeats. Buttons switch manually.
   Videos load only when the section is near the screen and pause when it scrolls away. */
const fg = $('#footage');
if (fg) {
  const vids = $$('.footage__v', fg), btns = $$('.footage__bar button', fg);
  let mode = 'day', inView = false, loaded = false;
  const vOf = m => vids.find(v => v.dataset.mode === m);
  const show = (m, restart = true) => {
    mode = m;
    vids.forEach(v => { const on = v.dataset.mode === m; v.classList.toggle('is-on', on); if (!on) v.pause(); });
    btns.forEach(x => { const on = x.dataset.mode === m; x.classList.toggle('is-active', on); x.setAttribute('aria-selected', on); x.style.setProperty('--p', 0); });
    const v = vOf(m);
    if (restart) v.currentTime = 0;
    if (inView && !reduced) v.play().catch(() => {});
  };
  vids.forEach(v => {
    v.addEventListener('ended', () => show(v.dataset.mode === 'day' ? 'night' : 'day'));
    v.addEventListener('timeupdate', () => { const b = btns.find(x => x.dataset.mode === v.dataset.mode); if (b && v.duration) b.style.setProperty('--p', v.currentTime / v.duration); });
  });
  btns.forEach(b => b.addEventListener('click', () => { if (!loaded) load(); show(b.dataset.mode); if (reduced) vOf(b.dataset.mode).play().catch(() => {}); }));
  const load = () => { loaded = true; vids.forEach(v => { v.src = v.dataset.src; v.preload = 'auto'; }); };
  new IntersectionObserver(es => es.forEach(e => {
    inView = e.isIntersecting;
    if (inView) { if (!loaded) load(); if (!reduced) vOf(mode).play().catch(() => {}); }
    else vids.forEach(v => v.pause());
  }), { rootMargin: '200px 0px' }).observe(fg);
}

/* ---------- Coverage planner ----------
   Realistic site plan. Camera views are blocked by walls (ray casting), so a camera
   inside the house only sees through open doors. Night mode uses the shorter infrared range.
   Scale: 20 px = 1 metre. */
const svg = $('#plannerSvg'), NS = 'http://www.w3.org/2000/svg';
const PXM = 20;
const LB = (en, bn) => (document.documentElement.lang === 'bn' ? bn : en);
const LENS = { 2.9: { fov: 110, range: 200 }, 3.6: { fov: 86, range: 280 }, 6: { fov: 54, range: 400 } };
const NIGHT = .65;                         // infrared reaches about 65% of the daytime range
const COLORS = ['#f59a1b', '#2f6fe0', '#18b56a', '#e8467c', '#8b5cf6', '#0bb3c9'];
const PROP = { x: 30, y: 20, w: 740, h: 450 };
const HOUSE = { x: 220, y: 110, w: 360, h: 250 }, GARAGE = { x: 600, y: 300, w: 140, h: 150 };
/* walls that block the view: [x1, y1, x2, y2]; gaps are doors */
const WALLS = [
  [220, 110, 580, 110], [220, 110, 220, 360], [580, 110, 580, 360], [220, 360, 440, 360], [484, 360, 580, 360],   // house shell, front door 440–484
  [400, 110, 400, 148], [400, 184, 400, 268], [400, 304, 400, 360],                                              // middle wall, 2 doors
  [220, 230, 326, 230], [362, 230, 400, 230],                                                                    // living / kitchen
  [400, 200, 448, 200], [484, 200, 580, 200],                                                                    // bedroom / hall
  [600, 300, 740, 300], [600, 300, 600, 330], [600, 362, 600, 450], [740, 300, 740, 450], [600, 450, 740, 450]  // garage, side door
];
let night = false;
let cams = [
  { x: 74, y: 446, a: -38, lens: 3.6 },
  { x: 752, y: 38, a: 148, lens: 2.9 },
  { x: 566, y: 346, a: -148, lens: 2.9 }
];
let sel = 0;
const el = (t, a = {}) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); return n; };
const rad = d => d * Math.PI / 180;
const range = c => LENS[c.lens].range * (night ? NIGHT : 1);

function base() {
  const tree = (x, y, r) => `<g><circle cx="${x + 5}" cy="${y + 6}" r="${r}" fill="#000" opacity=".18"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#tree)"/><circle cx="${x - r * .3}" cy="${y - r * .3}" r="${r * .45}" fill="#9cc46a" opacity=".35"/></g>`;
  const shrub = (x, y) => `<circle cx="${x}" cy="${y}" r="7" fill="#4f7d33"/><circle cx="${x - 2}" cy="${y - 2}" r="3" fill="#86b25a" opacity=".6"/>`;
  svg.innerHTML = `
  <defs>
    <pattern id="grassP" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#7aa152"/><path d="M4 8h2M18 4h2M30 12h2M10 22h2M26 26h2M36 34h2M6 34h2M20 36h2" stroke="#6b9346" stroke-width="2" stroke-linecap="round"/><path d="M12 14h1M32 22h1M2 26h1M24 6h1" stroke="#8db464" stroke-width="2" stroke-linecap="round"/></pattern>
    <pattern id="paveP" width="24" height="12" patternUnits="userSpaceOnUse"><rect width="24" height="12" fill="#d9d2c3"/><path d="M0 12h24M12 0v6M0 6h24M6 6v6M18 6v6" stroke="#c4bba9" stroke-width="1"/></pattern>
    <pattern id="woodP" width="60" height="10" patternUnits="userSpaceOnUse"><rect width="60" height="10" fill="#caa47a"/><path d="M0 10h60M22 0v5M52 5v5M8 5v5" stroke="#b48d62" stroke-width="1"/></pattern>
    <pattern id="tileP" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="#e9e5dc"/><path d="M20 0v20M0 20h20" stroke="#d3cdc0" stroke-width="1"/></pattern>
    <pattern id="concP" width="30" height="30" patternUnits="userSpaceOnUse"><rect width="30" height="30" fill="#bdb9b1"/><circle cx="7" cy="9" r=".8" fill="#a8a49b"/><circle cx="21" cy="19" r=".8" fill="#a8a49b"/><circle cx="14" cy="26" r=".6" fill="#a8a49b"/></pattern>
    <pattern id="blindP" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#e5484d" opacity=".08"/><path d="M0 0v6" stroke="#e5484d" stroke-width="1.4" opacity=".38"/></pattern>
    <radialGradient id="tree"><stop offset="0" stop-color="#5e8f3a"/><stop offset="1" stop-color="#3f6a25"/></radialGradient>
    <clipPath id="propClip"><rect x="${PROP.x}" y="${PROP.y}" width="${PROP.w}" height="${PROP.h}"/></clipPath>
    ${COLORS.map((c, i) => `<radialGradient id="cg${i}" gradientUnits="userSpaceOnUse" r="400"><stop offset="0" stop-color="${c}" stop-opacity=".55"/><stop offset=".45" stop-color="${c}" stop-opacity=".32"/><stop offset="1" stop-color="${c}" stop-opacity=".1"/></radialGradient>`).join('')}
    <radialGradient id="cgIR" gradientUnits="userSpaceOnUse" r="400"><stop offset="0" stop-color="#e6fbff" stop-opacity=".75"/><stop offset=".5" stop-color="#9fe6ff" stop-opacity=".35"/><stop offset="1" stop-color="#5cc8ff" stop-opacity=".04"/></radialGradient>
  </defs>
  <!-- street -->
  <rect x="0" y="0" width="800" height="520" fill="#c8c2b4"/>
  <rect x="0" y="482" width="800" height="38" fill="#3b3f46"/><path d="M0 501h800" stroke="#f2f2f2" stroke-width="2" stroke-dasharray="22 16" opacity=".8"/>
  <!-- plot -->
  <rect x="${PROP.x}" y="${PROP.y}" width="${PROP.w}" height="${PROP.h}" fill="url(#grassP)"/>
  <path d="M70 470V420Q70 400 90 400H300Q320 400 320 380V362" fill="none" stroke="#d9d2c3" stroke-width="34" stroke-linejoin="round"/>
  <path d="M70 470V420Q70 400 90 400H300Q320 400 320 380V362" fill="none" stroke="url(#paveP)" stroke-width="30" stroke-linejoin="round"/>
  <path d="M440 362h44v14h-44z" fill="url(#paveP)"/><path d="M320 400H462V376" fill="none" stroke="url(#paveP)" stroke-width="22"/>
  <rect x="606" y="450" width="128" height="22" fill="url(#concP)"/>
  <rect x="${HOUSE.x - 14}" y="${HOUSE.y + 16}" width="12" height="${HOUSE.h - 30}" fill="#000" opacity=".08"/>
  <!-- trees, plants, patio -->
  <rect x="600" y="60" width="130" height="90" rx="6" fill="url(#paveP)"/><g fill="#f5f1e8" stroke="#a79f8f"><rect x="636" y="88" width="56" height="34" rx="6"/><circle cx="626" cy="105" r="7"/><circle cx="702" cy="105" r="7"/></g>
  ${tree(120, 120, 30)}${tree(170, 260, 22)}${tree(705, 230, 26)}${tree(520, 52, 20)}${tree(300, 52, 18)}
  ${shrub(240, 380)}${shrub(262, 384)}${shrub(520, 384)}${shrub(545, 380)}${shrub(60, 180)}${shrub(60, 206)}
  <!-- house floors -->
  <rect x="220" y="110" width="180" height="120" fill="url(#woodP)"/><rect x="400" y="110" width="180" height="90" fill="url(#woodP)"/>
  <rect x="220" y="230" width="180" height="130" fill="url(#tileP)"/><rect x="400" y="200" width="180" height="160" fill="url(#tileP)"/>
  <rect x="${GARAGE.x}" y="${GARAGE.y}" width="${GARAGE.w}" height="${GARAGE.h}" fill="url(#concP)"/>
  <!-- furniture -->
  <g fill="#f4f1ea" stroke="#9c9486" stroke-width="1.2">
    <rect x="236" y="122" width="22" height="80" rx="5"/><rect x="236" y="122" width="70" height="20" rx="5"/><rect x="290" y="160" width="44" height="28" rx="4" fill="#d8c3a5"/>
    <rect x="380" y="150" width="10" height="44" fill="#3b3f46" stroke="none"/>
    <rect x="490" y="122" width="74" height="64" rx="4"/><rect x="494" y="126" width="30" height="14" rx="3" fill="#fff"/><rect x="530" y="126" width="30" height="14" rx="3" fill="#fff"/><rect x="420" y="122" width="40" height="18" rx="2" fill="#d8c3a5"/>
    <path d="M232 244h40v104h-40z" fill="#e2ddd2"/><rect x="236" y="250" width="16" height="16" rx="8" fill="#fff"/><rect x="236" y="276" width="30" height="20" rx="2" fill="#cfd5dc"/>
    <rect x="300" y="280" width="62" height="40" rx="5" fill="#d8c3a5"/><g fill="#fff"><circle cx="312" cy="274" r="5"/><circle cx="350" cy="274" r="5"/><circle cx="312" cy="326" r="5"/><circle cx="350" cy="326" r="5"/></g>
    <rect x="410" y="300" width="22" height="50" rx="3" fill="#e2ddd2"/><rect x="520" y="214" width="46" height="26" rx="4" fill="#e2ddd2"/>
  </g>
  <!-- car in garage -->
  <g transform="translate(670 378)"><rect x="-26" y="-54" width="52" height="108" rx="16" fill="#1f4fae"/><rect x="-21" y="-30" width="42" height="22" rx="5" fill="#a9c6ef"/><rect x="-21" y="18" width="42" height="16" rx="5" fill="#a9c6ef"/><rect x="-20" y="-8" width="40" height="26" rx="4" fill="#2a5fc4"/></g>
  <!-- walls -->
  <g stroke="#2a2e35" stroke-width="7" stroke-linecap="square" fill="none">${WALLS.map(w => `<path d="M${w[0]} ${w[1]}L${w[2]} ${w[3]}"/>`).join('')}</g>
  <g stroke="#9fd2f5" stroke-width="3"><path d="M262 110h46M450 110h50M580 140v36M220 150v40M580 250v40M250 360h40"/></g>
  <g stroke="#6b5f52" stroke-width="1.4" fill="none"><path d="M440 360a44 44 0 0 1 44 -44" stroke-dasharray="3 3"/><path d="M400 148a36 36 0 0 0 36 36"/></g>
  <!-- boundary wall with two gates -->
  <g stroke="#7a6e60" stroke-width="6" fill="none"><path d="M54 470H30V20H770V470H740M600 470H96"/></g>
  <g stroke="#c9a54a" stroke-width="3"><path d="M56 470h38M602 470h136" stroke-dasharray="4 3"/></g>
  <g id="nightTint"></g>
  <g id="gaps" clip-path="url(#propClip)"></g>
  <g id="cones" clip-path="url(#propClip)"></g>
  <g font-family="Manrope, system-ui, sans-serif" font-weight="800" font-size="10.5" letter-spacing=".08em" id="labels">
    <g fill="#5b4a38"><text x="310" y="218" text-anchor="middle">${LB('LIVING', 'বসার ঘর')}</text><text x="490" y="194" text-anchor="middle" dy="-2">${LB('BEDROOM', 'শোবার ঘর')}</text><text x="380" y="348" text-anchor="end">${LB('KITCHEN', 'রান্নাঘর')}</text><text x="490" y="290" text-anchor="middle">${LB('HALL', 'হল')}</text></g>
    <text x="670" y="318" text-anchor="middle" fill="#4a4640">${LB('GARAGE', 'গ্যারেজ')}</text>
    <g fill="#f4f8ee" opacity=".95"><text x="150" y="380" text-anchor="middle">${LB('FRONT YARD', 'সামনের উঠান')}</text><text x="664" y="178" text-anchor="middle">${LB('BACK YARD', 'পেছনের উঠান')}</text></g>
    <g fill="#fff"><text x="75" y="512" text-anchor="middle" font-size="9.5">${LB('MAIN GATE', 'প্রধান গেট')}</text><text x="670" y="512" text-anchor="middle" font-size="9.5">${LB('CAR GATE', 'গাড়ির গেট')}</text></g>
  </g>
  <g id="nodes"></g>`;
}

/* closest wall hit along a ray from (x,y) in direction (dx,dy), up to distance max */
function cast(x, y, dx, dy, max) {
  let t = max;
  for (const [x1, y1, x2, y2] of WALLS) {
    const ex = x2 - x1, ey = y2 - y1, den = dx * ey - dy * ex;
    if (Math.abs(den) < 1e-9) continue;
    const s = ((x1 - x) * ey - (y1 - y) * ex) / den, u = ((x1 - x) * dy - (y1 - y) * dx) / den;
    if (s > .5 && u >= 0 && u <= 1 && s < t) t = s;
  }
  return t;
}
function viewPath(c) {
  const L = LENS[c.lens], h = L.fov / 2, R = range(c), angs = [];
  for (let i = 0; i <= 90; i++) angs.push(c.a - h + L.fov * i / 90);
  // extra rays at wall corners give crisp shadow edges
  WALLS.forEach(w => [[w[0], w[1]], [w[2], w[3]]].forEach(([px, py]) => {
    let d = Math.atan2(py - c.y, px - c.x) * 180 / Math.PI - c.a; d = ((d + 540) % 360) - 180;
    if (Math.abs(d) < h) angs.push(c.a + d - .3, c.a + d + .3);
  }));
  angs.sort((p, q) => p - q);
  let d = `M${c.x} ${c.y}`;
  angs.forEach(a => { const dx = Math.cos(rad(a)), dy = Math.sin(rad(a)), t = cast(c.x, c.y, dx, dy, R); d += `L${(c.x + dx * t).toFixed(1)} ${(c.y + dy * t).toFixed(1)}`; });
  return d + 'Z';
}
function sees(c, px, py) {
  const dx = px - c.x, dy = py - c.y, dist = Math.hypot(dx, dy);
  if (dist > range(c)) return false;
  let ang = Math.atan2(dy, dx) * 180 / Math.PI - c.a; ang = ((ang + 540) % 360) - 180;
  if (Math.abs(ang) > LENS[c.lens].fov / 2) return false;
  return cast(c.x, c.y, dx / dist, dy / dist, dist) >= dist - .5;
}
const lensName = l => l + ' mm';
const metres = px => Math.round(px / PXM);
function render() {
  const cones = $('#cones', svg), nodes = $('#nodes', svg), gaps = $('#gaps', svg);
  cones.innerHTML = ''; nodes.innerHTML = ''; gaps.innerHTML = '';
  $('#nightTint', svg).innerHTML = night ? `<rect x="0" y="0" width="800" height="520" fill="#06122b" opacity=".78"/>` : '';
  cones.style.mixBlendMode = night ? 'screen' : 'normal';
  cams.forEach((c, i) => {
    const col = COLORS[i % COLORS.length], gid = night ? 'cgIR' : `cg${i % COLORS.length}`;
    const g = $('#' + gid, svg); g.setAttribute('cx', c.x); g.setAttribute('cy', c.y); g.setAttribute('r', range(c));
    const p = el('path', { d: viewPath(c), fill: `url(#${gid})`, stroke: night ? '#bfefff' : col, 'stroke-opacity': i === sel ? .95 : .45, 'stroke-width': i === sel ? 2 : 1.2, 'stroke-linejoin': 'round' });
    cones.append(p);
    if (night) { const q = p.cloneNode(); q.setAttribute('fill', `url(#cg${i % COLORS.length})`); q.setAttribute('opacity', '.35'); q.setAttribute('stroke', 'none'); cones.append(q); }
  });
  /* the selected camera: dashed arc where faces stay clear */
  const s = cams[sel], L = LENS[s.lens], fr = range(s) * .42;
  const a1 = rad(s.a - L.fov / 2), a2 = rad(s.a + L.fov / 2);
  nodes.append(el('path', { d: `M${s.x + Math.cos(a1) * fr} ${s.y + Math.sin(a1) * fr}A${fr} ${fr} 0 0 1 ${s.x + Math.cos(a2) * fr} ${s.y + Math.sin(a2) * fr}`, fill: 'none', stroke: '#fff', 'stroke-width': 1.5, 'stroke-dasharray': '4 4', opacity: .9, 'clip-path': 'url(#propClip)' }));
  cams.forEach((c, i) => {
    const col = COLORS[i % COLORS.length], hx = c.x + Math.cos(rad(c.a)) * 46, hy = c.y + Math.sin(rad(c.a)) * 46;
    const grp = el('g', { class: 'cam-node' + (i === sel ? ' is-sel' : ''), 'data-i': i });
    const lx = Math.max(PROP.x + 26, Math.min(PROP.x + PROP.w - 26, c.x)), ly = c.y - 24 < PROP.y + 12 ? c.y + 34 : c.y - 22;
    grp.innerHTML = `<line x1="${c.x}" y1="${c.y}" x2="${hx}" y2="${hy}" stroke="#fff" stroke-width="2" stroke-dasharray="2 4" stroke-linecap="round" opacity=".9"/>
      ${i === sel ? `<circle cx="${c.x}" cy="${c.y}" r="22" fill="none" stroke="#fca830" stroke-width="2" class="cam-pulse"/>` : ''}
      <circle class="cam-ring" cx="${c.x}" cy="${c.y}" r="15" fill="#fff" stroke="${col}" stroke-width="3" style="filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))"/>
      <g transform="translate(${c.x} ${c.y}) rotate(${c.a})"><rect x="-8" y="-5" width="13" height="10" rx="2.5" fill="#1b2433"/><rect x="4" y="-3.5" width="5" height="7" rx="1.5" fill="${col}"/></g>
      <g transform="translate(${lx} ${ly})"><rect x="-23" y="-9" width="46" height="16" rx="8" fill="${i === sel ? '#fca830' : '#0b1b3f'}" opacity=".92"/><text y="3" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="${i === sel ? '#0b1b3f' : '#fff'}">CAM ${i + 1}</text></g>
      <circle class="rot" data-rot="${i}" cx="${hx}" cy="${hy}" r="8" fill="#fca830" stroke="#fff" stroke-width="2.5" style="cursor:grab"/>`;
    nodes.append(grp);
  });
  /* coverage + blind spots on a 20 px (1 m) grid */
  let tot = 0, hit = 0; const step = 20, blind = [];
  for (let y = PROP.y; y < PROP.y + PROP.h; y += step) for (let x = PROP.x; x < PROP.x + PROP.w; x += step) {
    tot++;
    if (cams.some(c => sees(c, x + step / 2, y + step / 2))) hit++; else blind.push([x, y]);
  }
  if ($('#blindToggle').checked) gaps.innerHTML = `<path d="${blind.map(([x, y]) => `M${x} ${y}h${step}v${step}h-${step}z`).join('')}" fill="url(#blindP)"/>`;
  const pct = Math.round(hit / tot * 100);
  const out = $('#covOut'); out.textContent = pct + '%'; out.className = pct >= 75 ? 'good' : pct >= 50 ? 'ok' : 'low';
  $('#camCountOut').textContent = cams.length;
  const BN = document.documentElement.lang === 'bn';
  $('#blindOut').textContent = blind.length + (BN ? ' বর্গমি.' : ' m²');
  $('#camList').innerHTML = cams.map((c, i) => `<div class="cam-row ${i === sel ? 'is-sel' : ''}" data-i="${i}"><i style="background:${COLORS[i % COLORS.length]}"></i>Camera ${i + 1}<span>${lensName(c.lens)} · ${LENS[c.lens].fov}°</span>${cams.length > 1 ? `<button data-del="${i}" aria-label="Remove camera ${i + 1}">${icon('x')}</button>` : ''}</div>`).join('');
  $$('#lensSeg button').forEach(b => b.classList.toggle('is-active', +b.dataset.l === s.lens));
  $('#lensOut').textContent = `${s.lens} mm · ${L.fov}°`;
  $('#rangeOut').innerHTML = BN
    ? `<span><i class="dot dot--face"></i><b>${metres(fr)} মিটার</b> পর্যন্ত মুখ পরিষ্কার</span><span><i class="dot"></i><b>${metres(range(s))} মিটার</b> পর্যন্ত ${night ? 'নাইট ভিশন' : 'দেখা যায়'}</span>`
    : `<span><i class="dot dot--face"></i>Clear faces up to <b>${metres(fr)} m</b></span><span><i class="dot"></i>${night ? 'Night vision' : 'Sees'} up to <b>${metres(range(s))} m</b></span>`;
  const deg = ((Math.round(s.a) % 360) + 360) % 360, rr = $('#rotRange'); rr.value = deg; $('#rotOut').textContent = deg + '°'; rr.style.setProperty('--fill', deg / 359 * 100 + '%');
  $('#addCam').disabled = cams.length >= 6;
  $('#plannerCta').href = `kit-builder.html?cams=${cams.length}`;
  $$('#pmode button').forEach(b => b.classList.toggle('is-active', (b.dataset.mode === 'night') === night));
}
base(); render();
const pt = e => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); };
let drag = null, raf = 0;
svg.addEventListener('pointerdown', e => {
  const rot = e.target.closest('[data-rot]'), node = e.target.closest('.cam-node');
  if (!node) return;
  sel = +node.dataset.i; drag = { mode: rot ? 'rot' : 'move', i: sel };
  svg.setPointerCapture(e.pointerId); e.preventDefault(); render();
});
svg.addEventListener('pointermove', e => {
  if (!drag) return;
  const p = pt(e), c = cams[drag.i];
  if (drag.mode === 'move') { c.x = Math.max(PROP.x + 8, Math.min(PROP.x + PROP.w - 8, p.x)); c.y = Math.max(PROP.y + 8, Math.min(PROP.y + PROP.h - 8, p.y)); }
  else c.a = Math.atan2(p.y - c.y, p.x - c.x) * 180 / Math.PI;
  if (!raf) raf = requestAnimationFrame(() => { raf = 0; render(); });
});
svg.addEventListener('pointerup', () => drag = null);
$('#camList').addEventListener('click', e => {
  const d = e.target.closest('[data-del]');
  if (d) { cams.splice(+d.dataset.del, 1); sel = Math.min(sel, cams.length - 1); render(); return; }
  const r = e.target.closest('.cam-row'); if (r) { sel = +r.dataset.i; render(); }
});
/* new cameras start in a free spot of the yard, facing the house */
const SPOTS = [[46, 40, 40], [46, 300, -20], [440, 455, -90], [752, 270, 200], [300, 40, 70], [580, 455, -60]];
$('#addCam').addEventListener('click', () => {
  if (cams.length >= 6) return;
  const [x, y, a] = SPOTS.find(([x, y]) => !cams.some(c => Math.hypot(c.x - x, c.y - y) < 30)) || [400, 420, -90];
  cams.push({ x, y, a, lens: 2.9 }); sel = cams.length - 1; render();
});
$('#lensSeg').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; cams[sel].lens = +b.dataset.l; render(); });
$('#rotRange').addEventListener('input', e => { cams[sel].a = +e.target.value; render(); });
$('#pmode').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; night = b.dataset.mode === 'night'; $('.planner__stage').classList.toggle('is-night', night); render(); });
$('#blindToggle').addEventListener('change', render);

/* ---------- Solar battery ---------- */
new IntersectionObserver((es, o) => es.forEach(e => { if (!e.isIntersecting) return; o.disconnect(); setTimeout(() => { $('#batLvl').style.setProperty('--lvl', '92%'); }, 300); setTimeout(() => $('#batTxt').textContent = '92% · Full by 2 pm', 1500); }), { threshold: .6 }).observe($('.battery'));

/* ---------- Kits ---------- */
$('#kitGrid').innerHTML = P.filter(p => p.cat === 'kit').map(p => `
  <article class="kit ${p.id === 'kit-home' ? 'kit--pop' : ''}">${p.id === 'kit-home' ? '<span class="kit__ribbon">Most popular</span>' : ''}
    <a href="product.html?id=${p.id}">${media(IMG.product(p.id, 1), { icon: 'kit', alt: p.name })}</a>
    <div class="kit__body"><span class="pcard__model">${esc(p.model)}</span><h3>${esc(p.name)}</h3><p style="color:var(--muted);font-size:14.5px">${esc(p.short)}</p>
      <ul class="kit__list">${p.highlights.map(h => `<li>${icon('check')}${esc(h)}</li>`).join('')}</ul>
      <div class="kit__partners">${[...new Set(p.items.map(([id]) => byId(id).brand).filter(Boolean))].map(b => partnerLogo(b)).join('')}</div></div>
    <div class="kit__foot"><div class="price"><b>${money(p.price)}</b>${p.oldPrice ? `<s>${money(p.oldPrice)}</s>` : ''}</div><button class="add-btn" data-add="${p.id}">${icon('bag')}<span>Add kit</span></button></div>
  </article>`).join('');

/* ---------- microSD recording calculator ---------- */
const BR = { 2: 1.5, 3: 2, 5: 3 }; // Mbps per lens, H.264, continuous
const CARDS = [64, 128, 256];
const sc = { cams: 4, res: 3, lenses: 1, codec: .6, hours: 24, days: 7 };
$('#disks').innerHTML = CARDS.map(d => `<div class="disk" data-tb="${d}"><b>${d}</b>GB</div>`).join('');
let recCard = null;
function calc() {
  const gbDay = BR[sc.res] * sc.lenses * sc.codec * 3600 * sc.hours / 8 / 1000; // GB per camera per day
  const need = gbDay * sc.days * 1.08;                                       // 8% headroom
  $('#tbOut').textContent = need < 10 ? need.toFixed(1) : Math.round(need);
  $('#gaugeFg').style.strokeDashoffset = 590.6 * (1 - Math.min(1, need / 256));
  $('#brOut').textContent = gbDay.toFixed(1) + ' GB';
  recCard = CARDS.find(d => d >= need) || null;
  const card = recCard || 256;
  $$('.disk').forEach(d => d.classList.toggle('is-rec', +d.dataset.tb === card));
  $('#recOut').textContent = recCard ? `${recCard} GB × ${sc.cams}` : `256 GB (max) × ${sc.cams}`;
  $('#hddOut').textContent = `≈ ${Math.floor(card / gbDay)} days` + (recCard ? '' : ' · add cloud backup');
  const price = SD.variantPrice[card + ' GB'];
  $('#addHdd').textContent = `Add ${sc.cams} × ${card} GB cards · ${money(price * sc.cams)}`;
  $('#scHoursOut').textContent = sc.hours + ' h'; $('#scDaysOut').textContent = sc.days + (sc.days === 1 ? ' day' : ' days');
  ['scHours', 'scDays'].forEach(id => { const r = $('#' + id); r.style.setProperty('--fill', (r.value - r.min) / (r.max - r.min) * 100 + '%'); });
}
const stepIn = $('#scCams input');
$('#scCams').addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (!b) return; sc.cams = Math.max(1, Math.min(32, sc.cams + +b.dataset.d)); stepIn.value = sc.cams; calc(); });
stepIn.addEventListener('change', () => { sc.cams = Math.max(1, Math.min(32, parseInt(stepIn.value) || 1)); stepIn.value = sc.cams; calc(); });
[['#scRes', 'res'], ['#scLens', 'lenses'], ['#scCodec', 'codec']].forEach(([s, k]) => $(s).addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; sc[k] = +b.dataset.v; $$(s + ' button').forEach(x => x.classList.toggle('is-active', x === b)); calc(); }));
$('#scHours').addEventListener('input', e => { sc.hours = +e.target.value; calc(); });
$('#scDays').addEventListener('input', e => { sc.days = +e.target.value; calc(); });
$('#addHdd').addEventListener('click', e => { const card = recCard || 256, v = card + ' GB'; addToCart('sd-card', { qty: sc.cams, variant: 'Capacity: ' + v, price: SD.variantPrice[v], name: 'microSD card ' + v, from: e.currentTarget }); });
calc();

/* ---------- FAQ ---------- */
$('#faqList').innerHTML = window.FAQS.map((f, i) => `<div class="acc__item ${i === 0 ? 'is-open' : ''}"><button class="acc__q" aria-expanded="${i === 0}">${esc(f.q)}<i>${icon('plus')}</i></button><div class="acc__a"><div><p>${esc(f.a)}</p></div></div></div>`).join('');
$('#faqList').addEventListener('click', e => { const q = e.target.closest('.acc__q'); if (!q) return; const it = q.parentNode, open = !it.classList.contains('is-open'); $$('.acc__item').forEach(x => { x.classList.remove('is-open'); $('.acc__q', x).setAttribute('aria-expanded', false); }); if (open) { it.classList.add('is-open'); q.setAttribute('aria-expanded', true); } });
$('#faqWa').href = waLink('Hello Falcon Eye, I have a question about security cameras.');
$('#faqWa').insertAdjacentHTML('afterbegin', icon('wa'));
$('#faqCall').href = 'tel:' + C.phoneRaw;
$('#faqCall').insertAdjacentHTML('afterbegin', icon('phone'));

/* ---------- Contact ---------- */
$('#contactGrid').innerHTML = `
  <div class="contact__card contact__card--office">
    <div class="omap" id="officeMap">
      <iframe title="Map: ${esc(C.officeLabel)}, ${esc(C.address.join(', '))}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen
        src="https://maps.google.com/maps?q=${encodeURIComponent(C.mapQuery || C.address.join(', '))}&z=${C.mapZoom || 17}&hl=${document.documentElement.lang === 'bn' ? 'bn' : 'en'}&output=embed"></iframe>    </div>
    <div class="omap__info">
      <span class="ic">${icon('pin')}</span>
      <div class="omap__text"><small>${esc(C.officeLabel)}</small>
        <b>${C.address.map(esc).join('<br>')}</b>
        <span class="contact__sub">${icon('clock')} Office hours: ${esc(C.hours)}</span></div>
      <div class="omap__btns">
        <a class="btn btn--sm" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(C.mapQuery || C.address.join(', '))}" target="_blank" rel="noopener">${icon('pin')} Get directions</a>
        <a class="btn btn--ghost btn--sm" href="${C.mapUrl}" target="_blank" rel="noopener">Open in Google Maps ${icon('arrow')}</a>
      </div>
    </div>
  </div>
  <a class="contact__card" href="tel:${C.phoneRaw}"><span class="ic">${icon('phone')}</span><small>Call · WhatsApp · IMO</small><b>${esc(C.phone)}</b><span class="contact__sub">Tap to call</span></a>
  <a class="contact__card contact__card--wa" href="${waLink('Hello Falcon Eye, I want to know about security cameras.')}" target="_blank" rel="noopener"><span class="ic">${icon('wa')}</span><small>WhatsApp</small><b>Chat with us</b><span class="contact__sub">Usually replies within minutes</span></a>
  <div class="contact__card"><span class="ic">${icon('chat')}</span><small>WeChat ID</small><b>${esc(C.wechat)}</b><button class="contact__copy" data-copy="${esc(C.wechat)}">Copy ID</button></div>
  <div class="contact__card contact__card--mail"><span class="ic">${icon('mail')}</span><small>Email</small><a href="mailto:${C.email}">${esc(C.email)}</a><a href="mailto:${C.email2}">${esc(C.email2)}</a></div>`;
$('#contactGrid').addEventListener('click', e => { const b = e.target.closest('[data-copy]'); if (!b) return; navigator.clipboard?.writeText(b.dataset.copy).then(() => toast('WeChat ID copied'), () => toast('WeChat ID: ' + b.dataset.copy, 'info')); });

/* ---------- Our work: installation gallery + reviews (edit CONFIG.projects / CONFIG.reviews in data.js) ---------- */
$('#gallery').innerHTML = C.projects.map((g, i) => `<figure class="work__item ${i === 0 ? 'work__item--big' : ''}">
  ${media(IMG.site(g.img), { icon: 'camera', alt: g.title, fb: g.fb ? IMG.product(g.fb, 1) : '' })}
  <figcaption><b>${g.title}</b><small>${g.detail}</small></figcaption></figure>`).join('');
const stars = n => `<span class="stars" style="--v:${n * 20}%" role="img" aria-label="${n} out of 5"></span>`;
$('#reviews').innerHTML = (C.reviews.length ? C.reviews.map(r => `<blockquote class="review">${stars(r.stars)}<p>${esc(r.text)}</p>
    <footer>${r.photo ? `<img src="${IMG.site(r.photo)}" alt="" loading="lazy">` : `<span class="review__av">${esc(r.name[0])}</span>`}<span><b>${esc(r.name)}</b><small>${esc(r.place)}${r.product ? ' · ' + esc(r.product) : ''}</small></span></footer></blockquote>`).join('') : '')
  + `<div class="review review--cta"><span class="ic">${icon('chat')}</span><b>${C.reviews.length ? 'Bought from us?' : 'Be one of our first reviewers'}</b><p>Send us a photo of your installation and a few words about your experience. We'll feature it here.</p>
    <div class="sup__btns"><a class="btn btn--wa btn--sm" target="_blank" rel="noopener" href="${waLink('Hello Falcon Eye, I want to share a review of my cameras.')}">${icon('wa')} Share on WhatsApp</a>${C.facebook ? `<a class="btn btn--ghost btn--sm" target="_blank" rel="noopener" href="${C.facebook.replace(/\/$/, '')}/reviews">${icon('fb')} Review on Facebook</a>` : ''}</div></div>`;

/* ---------- Newsletter ---------- */
$('#newsForm').addEventListener('submit', e => { e.preventDefault(); e.target.reset(); toast('Subscribed! Your 10% code: <b>FALCON10</b>'); });

hydrateMedia();
})();
