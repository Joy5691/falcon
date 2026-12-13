/* =========================================================
   FALCON EYE — Kit Builder (4-step configurator)
   Every camera records to its own microSD card, so the builder
   matches a card size to each camera instead of a recorder.
   ========================================================= */
(() => {
'use strict';
const { $, $$, icon, money, byId, catOf, media, hydrateMedia, addToCart, esc, waLink, toast, scrollToEl, partnerLogo, resLabel } = window.FE;
const C = window.CONFIG, P = window.PRODUCTS.filter(p => !p.hidden);
const params = new URLSearchParams(location.search);
const SD = byId('sd-card');

const TYPES = [
  { id: 'home', name: 'Home', icon: 'home', blurb: 'House, flat or villa', sys: 'wifi', cams: { 'c9ts-u': 2, 'w3-u': 2 } },
  { id: 'shop', name: 'Shop / Retail', icon: 'store', blurb: 'Counter, cash & stock', sys: 'wifi', cams: { 'c9ts-u': 3, 'w8-u': 1 } },
  { id: 'office', name: 'Office', icon: 'office', blurb: 'Reception, desks, doors', sys: 'wifi', cams: { 'c9ts-u': 4, 'w3-u': 1 } },
  { id: 'warehouse', name: 'Warehouse', icon: 'warehouse', blurb: 'Racks, loading bay', sys: 'wifi', cams: { 'w14-u': 2, 'w3-u': 2 } },
  { id: 'factory', name: 'Factory', icon: 'factory', blurb: 'Large compound & gates', sys: 'wifi', cams: { 'w19c-u': 2, 'w10z-u': 1, 'w14-u': 1 } },
  { id: 'farm', name: 'Farm / Remote site', icon: 'farm', blurb: 'No power line nearby', sys: 'solar', cams: { 'g4q3-u': 2 } }
];
const rank = list => list.sort((a, b) => (b.badge ? 1 : 0) - (a.badge ? 1 : 0) || b.reviews - a.reviews).map(p => p.id);
const SYSTEMS = {
  wifi: { name: 'Wi-Fi smart cameras', icon: 'wifi', blurb: 'Plug-in power and your home or office Wi-Fi. Indoor and outdoor.', cams: rank(P.filter(p => p.cat === 'indoor' || p.cat === 'outdoor')) },
  solar: { name: 'Solar & 4G', icon: 'solar', blurb: 'No electricity or Wi-Fi needed. Solar panel and a 4G SIM card.', cams: rank(P.filter(p => p.cat === 'solar')) },
  battery: { name: 'Battery wire-free', icon: 'battery', blurb: 'Rechargeable. Mount anywhere in minutes, records on motion.', cams: rank(P.filter(p => p.cat === 'battery')) }
};
const STEPS = ['Property', 'Cameras', 'Recording', 'Extras'];

const typeId = TYPES.find(t => t.id === params.get('type')) ? params.get('type') : 'home';
const T0 = TYPES.find(t => t.id === typeId);
const s = { step: 0, type: typeId, sys: T0.sys, cams: { ...T0.cams }, days: 7, cards: true, install: true, survey: false };
if (params.get('cams')) { const n = Math.max(1, Math.min(16, +params.get('cams') || 1)); s.sys = 'wifi'; s.cams = { 'c9ts-u': Math.ceil(n / 2) }; if (n > 1) s.cams['w3-u'] = Math.floor(n / 2); }

const camCount = () => Object.values(s.cams).reduce((a, b) => a + b, 0);
const BR = { 2: 1.5, 3: 2, 4: 2.5, 5: 3 }; // Mbps per lens before compression
const CARDS = [64, 128, 256];
/* GB a camera writes per day: battery cameras only record on motion (about 15% of the day) */
const gbDay = p => (BR[p.res] || 2) * (p.lenses || 1) * .6 * 3600 * 24 / 8 / 1000 * (p.power === 'battery' ? .15 : 1);

function compute() {
  const lines = [];
  Object.entries(s.cams).forEach(([id, q]) => q && lines.push({ id, q, name: byId(id).name, model: byId(id).model, price: byId(id).price, brand: byId(id).brand }));
  const n = camCount();
  const cardQty = {}; let warn = '';
  Object.entries(s.cams).forEach(([id, q]) => {
    if (!q) return;
    const need = gbDay(byId(id)) * s.days * 1.08, size = CARDS.find(c => c >= need) || 256;
    if (!CARDS.find(c => c >= need)) warn = `${byId(id).model} writes about ${Math.round(gbDay(byId(id)))} GB a day, so a 256 GB card keeps around ${Math.floor(256 / gbDay(byId(id)))} days. Add cloud backup for longer.`;
    cardQty[size] = (cardQty[size] || 0) + q;
  });
  const cards = Object.entries(cardQty).map(([size, q]) => ({ id: 'sd-card', q, size: +size, name: `microSD card ${size} GB`, price: SD.variantPrice[size + ' GB'], variant: 'Capacity: ' + size + ' GB' }));
  if (s.cards) lines.push(...cards);
  const install = s.install ? n * C.installPerCamera : 0;
  const total = lines.reduce((a, l) => a + l.q * l.price, 0) + install;
  return { lines, cards, install, total, warn, n };
}

/* ---------- UI ---------- */
function stepsUI() {
  $('#kbSteps').innerHTML = STEPS.map((t, i) => `<button class="kb__step ${i === s.step ? 'is-active' : ''} ${i < s.step ? 'is-done' : ''}" data-go="${i}"><i>${i < s.step ? '✓' : i + 1}</i>${t}</button>`).join('');
}
function panes() {
  const T = TYPES.find(t => t.id === s.type);
  const c = compute();
  const sw = `<span class="switch" aria-hidden="true"></span>`;
  $('#kbPanes').innerHTML = [
  /* 1 property */
  `<div class="kb__pane ${s.step === 0 ? 'is-active' : ''}">
    <h2>What are you protecting?</h2>
    <div class="finder__options kb__types">${TYPES.map(t => `<button class="opt ${t.id === s.type ? 'is-active' : ''}" data-type="${t.id}"><span class="ic">${icon(t.icon)}</span><b>${t.name}</b><small>${t.blurb}</small></button>`).join('')}</div>
    <h3 class="h-3" style="margin-top:10px">Choose a system type</h3>
    <div class="kb__grid">${Object.entries(SYSTEMS).map(([k, v]) => `<button class="opt ${k === s.sys ? 'is-active' : ''}" data-sys="${k}"><span class="ic">${icon(v.icon)}</span><b>${v.name}${k === T.sys ? ' <span class="tag tag--orange" style="font-size:10px">Recommended</span>' : ''}</b><small>${v.blurb}</small></button>`).join('')}</div>
  </div>`,
  /* 2 cameras */
  `<div class="kb__pane ${s.step === 1 ? 'is-active' : ''}">
    <h2>Pick your cameras <span style="color:var(--muted);font-size:.6em;font-weight:700">· ${c.n} selected</span></h2>
    <p class="lead">We pre-filled a good starting point for a ${T.name.toLowerCase()}. Change the quantities as you like.</p>
    <div style="display:grid;gap:12px">${SYSTEMS[s.sys].cams.map(id => { const p = byId(id), q = s.cams[id] || 0; return `<div class="kb__cam ${q ? 'has-qty' : ''}">${media(IMG.product(id, 1), { icon: catOf(p.cat).icon, alt: p.name })}<div><span class="kb__camhead"><b>${esc(p.name)}</b>${p.brand ? `<span class="kb__plogo">${partnerLogo(p.brand)}</span>` : ''}</span><small>${esc(p.model)} · ${esc(resLabel(p) || '')} · ${esc(p.highlights[0])}</small><div class="row"><strong>${money(p.price)}</strong><div class="stepper stepper--sm" data-cam="${id}"><button data-d="-1" aria-label="Fewer">${icon('minus')}</button><input value="${q}" inputmode="numeric" aria-label="Quantity of ${esc(p.name)}"><button data-d="1" aria-label="More">${icon('plus')}</button></div></div></div></div>`; }).join('')}</div>
  </div>`,
  /* 3 recording */
  `<div class="kb__pane ${s.step === 2 ? 'is-active' : ''}">
    <h2>How long should recordings be kept?</h2>
    <p class="lead">Each camera records onto its own microSD card. No recorder or hard drive needed. ${s.sys === 'battery' ? 'Battery cameras record only when they detect motion, so a small card lasts a long time.' : 'When the card is full, the oldest video is replaced automatically.'}</p>
    <div class="field"><label for="kbDays">Keep recordings for <output id="kbDaysOut">${s.days} days</output></label><input class="range" type="range" id="kbDays" min="3" max="30" value="${s.days}" style="--fill:${(s.days - 3) / 27 * 100}%"></div>
    <div class="kb__grid" style="grid-template-columns:1fr 1fr">${c.cards.length ? c.cards.map(k => `<div class="toggle-card" style="cursor:default"><span class="ic">${icon('hdd')}</span><span><b>${k.q} × ${k.size} GB card</b><small>${money(k.price)} each · one per camera</small></span></div>`).join('') : `<div class="toggle-card" style="cursor:default"><span class="ic">${icon('hdd')}</span><span><b>Add cameras first</b><small>We match a card to each camera</small></span></div>`}
      <div class="toggle-card" style="cursor:default"><span class="ic">${icon('cloud')}</span><span><b>Optional cloud backup</b><small>Keep clips safe even if a camera is stolen. Set up in the app.</small></span></div></div>
    ${c.warn ? `<div class="kb__warn" style="background:var(--orange-100);color:var(--orange-700)">${icon('info')}<span>${esc(c.warn)}</span></div>` : ''}
  </div>`,
  /* 4 extras */
  `<div class="kb__pane ${s.step === 3 ? 'is-active' : ''}">
    <h2>Installation & extras</h2>
    <div style="display:grid;gap:12px">
      <div class="toggle-card ${s.cards ? 'is-on' : ''}" data-tg="cards" role="switch" aria-checked="${s.cards}" tabindex="0"><span class="ic">${icon('hdd')}</span><span><b>Memory cards</b><small>${c.cards.map(k => k.q + ' × ' + k.size + ' GB').join(', ') || 'Matched to your cameras'}</small></span><span class="price-tag">${money(c.cards.reduce((a, k) => a + k.q * k.price, 0))}</span>${sw}</div>
      <div class="toggle-card ${s.install ? 'is-on' : ''}" data-tg="install" role="switch" aria-checked="${s.install}" tabindex="0"><span class="ic">${icon('tool')}</span><span><b>Professional installation</b><small>Mounting, ${s.sys === 'solar' ? 'solar panel, SIM card' : 'power'} and phone app setup</small></span><span class="price-tag">${money(C.installPerCamera)} × ${c.n}</span>${sw}</div>
      <div class="toggle-card ${s.survey ? 'is-on' : ''}" data-tg="survey" role="switch" aria-checked="${s.survey}" tabindex="0"><span class="ic">${icon('pin')}</span><span><b>Free site survey</b><small>An engineer visits first to confirm camera positions${s.sys === 'solar' ? ' and 4G signal' : ''}</small></span><span class="price-tag" style="color:var(--success)">FREE</span>${sw}</div>
    </div>
    ${s.sys === 'solar' ? `<div class="kb__warn" style="background:var(--blue-50);color:var(--blue-700)">${icon('signal')}<span>4G cameras need a data SIM card (any local operator). We'll check the signal at your site before installing.</span></div>` : ''}
  </div>`].join('') +
  `<div class="kb__nav"><button class="btn btn--ghost" id="kbBack" ${s.step === 0 ? 'style="visibility:hidden"' : ''}>${icon('chevL')} Back</button>
    ${s.step < 3 ? `<button class="btn" id="kbNext">Next: ${STEPS[s.step + 1]} ${icon('arrow', 'arrow')}</button>` : `<button class="btn btn--accent" data-kb-add>${icon('bag')} Add kit to cart</button>`}</div>`;
  hydrateMedia($('#kbPanes'));
}

function houseSvg(n) {
  const spots = [[70, 40], [250, 40], [70, 110], [250, 110], [160, 30], [40, 75], [280, 75], [160, 125], [110, 40], [210, 40], [110, 110], [210, 110], [20, 20], [300, 20], [20, 130], [300, 130]];
  return `<svg viewBox="0 0 320 150"><rect x="8" y="8" width="304" height="134" rx="8" fill="none" stroke="rgba(255,255,255,.15)" stroke-dasharray="4 4"/>
    <rect x="90" y="50" width="140" height="56" rx="3" fill="rgba(75,130,230,.15)" stroke="#4b82e6"/><path d="M160 50v56M90 78h70" stroke="#4b82e6" opacity=".6"/>
    ${spots.slice(0, Math.min(n, 16)).map(([x, y], i) => `<g style="animation:fadeUp .4s ${i * .05}s both"><circle cx="${x}" cy="${y}" r="13" fill="#fca830" opacity=".18"><animate attributeName="r" values="8;16;8" dur="2.4s" begin="${i * .2}s" repeatCount="indefinite"/></circle><circle cx="${x}" cy="${y}" r="5" fill="#fca830"/></g>`).join('')}
    <text x="160" y="82" text-anchor="middle" font-family="JetBrains Mono" font-size="10" fill="#8fa0c4">${n} CAMERA${n === 1 ? '' : 'S'}</text></svg>`;
}
function summary() {
  const c = compute();
  $('#kbSum').innerHTML = `<h3>Your ${TYPES.find(t => t.id === s.type).name.toLowerCase()} kit</h3>
    <div class="kb__house">${houseSvg(c.n)}</div>
    <div class="kb__lines" data-lenis-prevent>${c.lines.map(l => `<div class="kb__line"><span>${l.q} × ${esc(l.name)}</span><b>${money(l.q * l.price)}</b></div>`).join('') || '<span style="color:#8fa0c4;font-size:14px">Add cameras to start.</span>'}
      ${c.install ? `<div class="kb__line"><span>Installation (${c.n} camera${c.n === 1 ? '' : 's'})</span><b>${money(c.install)}</b></div>` : ''}
      ${s.survey ? `<div class="kb__line"><span>Site survey</span><b>FREE</b></div>` : ''}</div>
    <div class="kb__total"><div><small style="color:#8fa0c4;font-size:12px;letter-spacing:.08em;text-transform:uppercase">Total</small><br><b>${money(c.total)}</b></div><span class="chip chip--dark">${c.n} cams · ${SYSTEMS[s.sys].name}</span></div>
    <button class="btn btn--accent btn--block" data-kb-add ${c.n ? '' : 'disabled'}>${icon('bag')} Add kit to cart</button>
    <a class="btn btn--ghost-light btn--block" target="_blank" rel="noopener" href="${waLink(`Hello Falcon Eye, please quote this kit:\n${c.lines.map(l => `• ${l.q} × ${l.name}${l.model ? ' (' + l.model + ')' : ''}`).join('\n')}${c.install ? `\n• Installation for ${c.n} cameras` : ''}${s.survey ? '\n• Free site survey requested' : ''}\nEstimated total: ${money(c.total)}`)}">${icon('wa')} Get quote on WhatsApp</a>`;
}
function render() { stepsUI(); panes(); summary(); }

/* ---------- Events ---------- */
document.addEventListener('click', e => {
  const t = e.target;
  let el;
  if ((el = t.closest('[data-go]'))) { s.step = +el.dataset.go; render(); return; }
  if ((el = t.closest('[data-type]'))) { const T = TYPES.find(x => x.id === el.dataset.type); s.type = T.id; s.sys = T.sys; s.cams = { ...T.cams }; render(); return; }
  if ((el = t.closest('[data-sys]'))) { if (s.sys !== el.dataset.sys) { s.sys = el.dataset.sys; s.cams = { [SYSTEMS[s.sys].cams[0]]: Math.min(4, Math.max(1, camCount())) }; } render(); return; }
  if ((el = t.closest('[data-cam] [data-d]'))) { const id = el.closest('[data-cam]').dataset.cam; s.cams[id] = Math.max(0, Math.min(32, (s.cams[id] || 0) + +el.dataset.d)); render(); return; }
  if ((el = t.closest('[data-tg]'))) { s[el.dataset.tg] = !s[el.dataset.tg]; render(); return; }
  if (t.closest('#kbNext')) { if (s.step === 1 && !camCount()) { toast('Add at least one camera', 'info'); return; } s.step++; render(); scrollToEl($('.kb')); return; }
  if (t.closest('#kbBack')) { s.step--; render(); return; }
  if ((el = t.closest('[data-kb-add]'))) {
    const c = compute(); if (!c.n) return;
    c.lines.forEach((l, i) => setTimeout(() => addToCart(l.id, { qty: l.q, price: l.price, name: l.name, variant: [l.variant, 'Kit'].filter(Boolean).join(' · '), from: i ? null : el }), i * 120));
    if (c.install) setTimeout(() => addToCart('svc-install', { qty: c.n, variant: 'Kit' }), c.lines.length * 120 + 50);
  }
});
document.addEventListener('change', e => {
  const st = e.target.closest('[data-cam]'); if (st) { s.cams[st.dataset.cam] = Math.max(0, Math.min(32, parseInt(e.target.value) || 0)); render(); }
  if (e.target.id === 'kbDays') { render(); $('#kbDays')?.focus(); }
});
document.addEventListener('input', e => { if (e.target.id === 'kbDays') { s.days = +e.target.value; $('#kbDaysOut').textContent = s.days + ' days'; e.target.style.setProperty('--fill', (s.days - 3) / 27 * 100 + '%'); summary(); } });
document.addEventListener('keydown', e => { const tg = e.target.closest?.('[data-tg]'); if (tg && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tg.click(); } });

render();
})();
