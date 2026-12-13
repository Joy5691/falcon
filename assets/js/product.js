/* =========================================================
   FALCON EYE — Product detail page
   ========================================================= */
(() => {
'use strict';
const { $, $$, icon, money, byId, catOf, media, hydrateMedia, productCard, addToCart, store, esc, waLink, partnerLogo, resLabel, connLabel, powerLabel } = window.FE;
const C = window.CONFIG, P = window.PRODUCTS.filter(x => !x.hidden), PT = window.PARTNERS;
const id = new URLSearchParams(location.search).get('id') || P[0].id;
const p = byId(id) || P[0];
const cat = catOf(p.cat);
const isCam = !['kit', 'acc'].includes(p.cat);
const pt = PT[p.brand];
const WARRANTY = '1 year'; // SAMPLE: confirm the warranty period with Falcon Eye

document.title = `${p.name} (${p.model}) | Falcon Eye`;
document.querySelector('meta[name=description]').content = p.short;

/* Product structured data for search engines */
const ld = document.createElement('script'); ld.type = 'application/ld+json';
ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'Product', name: p.name, sku: p.model, brand: { '@type': 'Brand', name: 'Falcon Eye' }, description: p.short, image: [IMG.product(p.id, 1)], offers: { '@type': 'Offer', price: p.price, priceCurrency: C.currencyCode, availability: p.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock' } });
document.head.append(ld);

$('#pdCrumbs').innerHTML = `<a href="index.html">Home</a>${icon('chevR')}<a href="shop.html">Shop</a>${icon('chevR')}<a href="shop.html?cat=${cat.id}">${cat.name}</a>${icon('chevR')}<span>${esc(p.model)}</span>`;

/* ---------- Variant state ---------- */
const sel = {};
Object.entries(p.variants || {}).forEach(([k, v]) => sel[k] = v[0]);
const variantStr = () => Object.entries(sel).map(([k, v]) => `${k}: ${v}`).join(', ');
const curPrice = () => { const v = Object.values(sel)[0]; return p.variantPrice && p.variantPrice[v] ? p.variantPrice[v] : p.price; };
let qty = 1;

const off = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
/* gallery: extra photos (-2, -3, -4) show up automatically once the files are added; kits show their cameras */
const gal = [{ src: IMG.product(p.id, 1) }];
if (p.items) p.items.forEach(([iid]) => gal.push({ src: IMG.product(iid, 1), id: iid }));
else [2, 3, 4].forEach(n => gal.push({ src: IMG.product(p.id, n), probe: true }));
$('#pd').innerHTML = `
  <div class="gallery gallery--single" data-reveal="left">
    <div class="gallery__thumbs"></div>
    <div class="gallery__main" id="gMain">
      ${media(IMG.product(p.id, 1), { icon: cat.icon, alt: p.name })}
      <div class="vf"><i></i><i></i><i></i><i></i></div>
      <div class="hud hud--tl"><span class="rec-dot"></span> ${esc(p.model)}</div>
      <div class="hud hud--br">${icon('expand')} HOVER TO ZOOM</div>
      ${pt ? `<span class="pcard__partner">${partnerLogo(p.brand)}</span>` : ''}
    </div>
  </div>
  <div class="pd__info">
    <div class="pd__top"><span class="chip">${icon(cat.icon)} ${cat.name}</span>${p.badge ? `<span class="tag tag--orange">${esc(p.badge)}</span>` : ''}<span class="stock ${p.stock < 10 ? 'low' : ''}">${p.stock < 10 ? `Only ${p.stock} left` : 'In stock'}</span></div>
    <h1 class="pd__title">${esc(p.name)}</h1>
    ${pt ? `<a class="pd__partner" href="shop.html?brand=${p.brand}" style="--pb:${pt.color}"><small>Official product partner</small>${partnerLogo(p.brand)}<span class="pd__partner-go">More from this partner ${icon('arrow')}</span></a>` : ''}
    ${isCam ? `<div class="pd__chips">${[resLabel(p), p.pan ? 'Pan & tilt' : '', p.zoom ? p.zoom + '× zoom' : '', connLabel[p.conn], powerLabel[p.power]].filter(Boolean).map(t => `<span class="chip">${esc(t)}</span>`).join('')}</div>` : ''}
    <div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap"><span class="rating"><i class="stars" style="--v:${p.rating / 5 * 100}%"></i><b style="color:var(--ink)">${p.rating}</b> (${p.reviews} reviews)</span><span class="pcard__model">Model: ${esc(p.model)}</span></div>
    <div class="pd__price"><b id="pdPrice">${money(curPrice())}</b>${p.oldPrice ? `<s>${money(p.oldPrice)}</s><span class="tag tag--sale">Save ${money(p.oldPrice - p.price)} (${off}%)</span>` : ''}</div>
    <p class="pd__short">${esc(p.short)}</p>
    <ul class="pd__hl">${p.highlights.map(h => `<li>${icon('check')}${esc(h)}</li>`).join('')}</ul>
    ${Object.entries(p.variants || {}).map(([k, vals]) => `<div class="variant" data-k="${k}"><span class="variant__label">${k}: <span data-sel>${sel[k]}</span></span><div class="swatches">${vals.map(v => `<button class="swatch ${v === sel[k] ? 'is-on' : ''}" data-v="${v}">${v}${p.variantPrice ? ` · ${money(p.variantPrice[v])}` : ''}</button>`).join('')}</div></div>`).join('')}
    <div class="pd__buy">
      <div class="stepper" id="qty"><button data-d="-1" aria-label="Decrease">${icon('minus')}</button><input value="1" inputmode="numeric" aria-label="Quantity"><button data-d="1" aria-label="Increase">${icon('plus')}</button></div>
      <button class="btn btn--lg" id="addBtn">${icon('bag')} Add to cart</button>
      <button class="btn btn--accent btn--lg" id="buyBtn">Buy now</button>
    </div>
    <div style="display:flex;gap:10px;flex-wrap:wrap">
      <a class="btn btn--wa btn--sm" id="waBtn" target="_blank" rel="noopener" href="#">${icon('wa')} Order on WhatsApp</a>
      <button class="btn btn--ghost btn--sm ${store.get('wish', []).includes(p.id) ? 'is-on' : ''}" data-wish="${p.id}">${icon('heart')} Wishlist</button>
      <button class="btn btn--ghost btn--sm" data-compare="${p.id}">${icon('compare')} Compare</button>
    </div>
    <div class="pd__meta">
      <div>${icon('truck')}<span><b>Fast delivery</b>1–3 days · COD</span></div>
      <div>${icon('shield')}<span><b>${WARRANTY}</b>Replacement warranty</span></div>
      <div>${icon('tool')}<span><b>Installation</b>${isCam ? money(C.installPerCamera) + ' / camera' : 'Available on request'}</span></div>
    </div>
  </div>`;

/* gallery */
const gMain = $('#gMain'), thumbs = $('.gallery__thumbs');
const probe = src => new Promise(r => { const i = new Image(); i.onload = () => r(true); i.onerror = () => r(false); i.src = src; });
Promise.all(gal.map(g => g.probe ? probe(g.src) : true)).then(ok => {
  const list = gal.filter((_, i) => ok[i]);
  if (list.length < 2) return;
  thumbs.innerHTML = list.map((g, i) => `<button class="${i ? '' : 'is-active'}" data-src="${g.src}" aria-label="${g.id ? esc(byId(g.id).name) : 'Image ' + (i + 1)}">${media(g.src, { icon: cat.icon })}</button>`).join('');
  $('.gallery').classList.remove('gallery--single');
  hydrateMedia(thumbs);
});
thumbs.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  $$('button', thumbs).forEach(x => x.classList.toggle('is-active', x === b));
  const m = $('.media', gMain); const nm = document.createElement('div'); nm.innerHTML = media(b.dataset.src, { icon: cat.icon, alt: p.name }); m.replaceWith(nm.firstElementChild); hydrateMedia(gMain);
});
gMain.addEventListener('mousemove', e => { const r = gMain.getBoundingClientRect(); gMain.style.setProperty('--zx', (e.clientX - r.left) / r.width * 100 + '%'); gMain.style.setProperty('--zy', (e.clientY - r.top) / r.height * 100 + '%'); });
gMain.addEventListener('mouseenter', () => { if ($('.media', gMain).classList.contains('is-loaded')) gMain.classList.add('is-zoom'); });
gMain.addEventListener('mouseleave', () => gMain.classList.remove('is-zoom'));

/* variants */
$$('.variant').forEach(v => v.addEventListener('click', e => {
  const b = e.target.closest('.swatch'); if (!b) return;
  sel[v.dataset.k] = b.dataset.v; $$('.swatch', v).forEach(x => x.classList.toggle('is-on', x === b)); $('[data-sel]', v).textContent = b.dataset.v;
  $('#pdPrice').textContent = money(curPrice());
  updateWa();
}));
/* qty */
const qIn = $('#qty input');
$('#qty').addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (!b) return; qty = Math.max(1, Math.min(99, qty + +b.dataset.d)); qIn.value = qty; updateWa(); });
qIn.addEventListener('change', () => { qty = Math.max(1, Math.min(99, parseInt(qIn.value) || 1)); qIn.value = qty; updateWa(); });
const add = from => addToCart(p.id, { qty, variant: variantStr(), price: curPrice(), name: p.name + (p.variantPrice ? ' ' + Object.values(sel)[0] : ''), from });
$('#addBtn').onclick = e => add(e.currentTarget);
$('#buyBtn').onclick = () => { add(); setTimeout(() => location.href = 'checkout.html', 350); };
function updateWa() { $('#waBtn').href = waLink(`Hello Falcon Eye, I want to order:\n${qty} × ${p.name} (${p.model})${variantStr() ? '\n' + variantStr() : ''}\nPrice: ${money(curPrice() * qty)}`); }
updateWa();

/* ---------- Tabs ---------- */
$('.ptabs__nav').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('.ptabs__nav button').forEach(x => x.classList.toggle('is-active', x === b)); $$('.ptabs__panel').forEach(x => x.classList.toggle('is-active', x.dataset.p === b.dataset.t)); });

const featIcons = [['human|track|AI', 'ai'], ['night|IR|light|color', 'moon'], ['talk|audio|siren', 'mic'], ['pan|tilt|355', 'move'], ['zoom|lens', 'target'], ['solar|battery|power|mAh', 'solar'], ['4G|SIM', 'signal'], ['Wi-Fi|app|phone', 'wifi'], ['IP6|weather|rain', 'drop'], ['microSD|record|card|GB', 'hdd'], ['camera|×', 'camera']];
const iconFor = t => (featIcons.find(([re]) => new RegExp(re, 'i').test(t)) || [, 'check'])[1];
const hasFov = isCam && (p.fov || p.pan);
$('#tabOverview').innerHTML = `
  <div class="${hasFov ? 'fov' : ''}" style="${hasFov ? '' : 'display:grid;gap:24px'}">
    <div style="display:grid;gap:18px;align-content:start">
      <h2 class="h-2">Why you'll love the ${esc(p.model)}</h2>
      <p class="lead">${esc(p.short)}</p>
      <div class="why" style="grid-template-columns:repeat(2,1fr);gap:12px">${p.highlights.map(h => `<div class="toggle-card" style="cursor:default"><span class="ic">${icon(iconFor(h))}</span><b style="font-size:14.5px">${esc(h)}</b></div>`).join('')}</div>
    </div>
    ${hasFov ? `<div style="display:grid;gap:12px"><div class="fov__vis"><svg id="fovSvg" viewBox="0 0 520 320" role="img" aria-label="Coverage diagram"></svg></div><p style="font-size:13px;color:var(--muted)">Top view: the shaded area is what the camera ${p.pan ? 'can turn to see' : 'sees'}. Rings mark distance in metres${p.ir ? '; the orange line is the night-vision range' : ''}.</p></div>` : ''}
  </div>`;
$('#tabSpecs').innerHTML = `<table class="spec">${pt ? `<tr><th>Product partner</th><td><span class="spec__logo">${partnerLogo(p.brand)}</span></td></tr>` : ''}<tr><th>Model</th><td>${esc(p.model)}</td></tr>${Object.entries(p.specs).map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}${isCam ? `<tr><th>Warranty</th><td>${WARRANTY} replacement</td></tr>` : ''}</table>`;
$('#tabBox').innerHTML = `<div class="kb__grid">${p.inBox.map(b => `<div class="toggle-card" style="cursor:default"><span class="ic">${icon('kit')}</span><b>${esc(b)}</b></div>`).join('')}</div>`;
$('#tabSupport').innerHTML = `<div class="kb__grid">
  <div class="toggle-card" style="cursor:default;align-items:flex-start"><span class="ic">${icon('tool')}</span><span><b>Professional installation</b><small>Our technician mounts the camera, inserts the memory card and sets up the phone app for you. ${money(C.installPerCamera)} per camera.</small></span></div>
  <div class="toggle-card" style="cursor:default;align-items:flex-start"><span class="ic">${icon('shield')}</span><span><b>${WARRANTY} replacement warranty</b><small>Faulty within warranty? We replace it. Keep your invoice.</small></span></div>
  <div class="toggle-card" style="cursor:default;align-items:flex-start"><span class="ic">${icon('headset')}</span><span><b>Free remote support</b><small>Call or WhatsApp us for app setup and playback help, any time.</small></span></div></div>`;

/* ---------- FOV diagram ---------- */
function drawFov() {
  const svg = $('#fovSvg'); if (!svg) return;
  const pan = !!p.pan, fov = pan ? 355 : p.fov;
  const pxm = pan ? 8 : 14, cx = pan ? 260 : 40, cy = 160, ir = p.ir || 0, maxR = (pan ? 18 : 32) * pxm, rings = pan ? [5, 10, 15] : [5, 10, 15, 20, 25, 30];
  const start = pan ? -90 - fov / 2 : -fov / 2;
  const pts = n => { let d = `M${cx} ${cy}`; for (let i = 0; i <= 60; i++) { const a = (start + fov * i / 60) * Math.PI / 180; d += ` L${cx + Math.cos(a) * n} ${cy + Math.sin(a) * n}`; } return d + 'Z'; };
  svg.innerHTML = `<defs><radialGradient id="fg" cx="${cx}" cy="${cy}" r="${maxR}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#4b82e6" stop-opacity=".7"/><stop offset="1" stop-color="#4b82e6" stop-opacity=".04"/></radialGradient></defs>
    ${rings.map(m => `<circle cx="${cx}" cy="${cy}" r="${m * pxm}" fill="none" stroke="#2c4a8a" stroke-dasharray="3 5"/><text x="${cx + m * pxm - 8}" y="${cy + 14}" fill="#6d7fa6" font-family="JetBrains Mono" font-size="10">${m}m</text>`).join('')}
    <path d="${pts(maxR)}" fill="url(#fg)"><animate attributeName="opacity" from="0" to="1" dur=".6s"/></path>
    ${ir ? `<path d="${pts(ir * pxm)}" fill="none" stroke="#fca830" stroke-width="2.5"/>` : ''}
    <circle cx="${cx}" cy="${cy}" r="12" fill="#fca830"/><circle cx="${cx}" cy="${cy}" r="5" fill="#061634"/>
    <text x="${pan ? 20 : 70}" y="28" fill="#fff" font-family="Archivo" font-weight="800" font-size="18">${pan ? 'Pan ' + esc(p.pan.split('/')[0].trim()) + ' · full-room coverage' : fov + '° field of view'}</text>
    <text x="${pan ? 20 : 70}" y="48" fill="#8fa0c4" font-family="JetBrains Mono" font-size="11">${[p.lens ? p.lens + ' lens' : '', ir ? 'night range ' + ir + ' m' : ''].filter(Boolean).join(' · ')}</text>`;
}
drawFov();

/* ---------- Bundle ---------- */
const sdSize = p.cat === 'solar' || (p.res || 0) * (p.lenses || 1) >= 6 ? '128 GB' : '64 GB';
const SD = byId('sd-card');
const pairWith = { indoor: 'w3-u', outdoor: 'c9ts-u', solar: 'g4q3-u', battery: 'c9ts-u' };
const bundleIds = p.cat === 'kit' || p.id === 'hdd' ? null : p.cat === 'acc' ? [p.id, 'c9ts-u'] : [p.id, 'sd-card', pairWith[p.cat] && pairWith[p.cat] !== p.id ? pairWith[p.cat] : 'w3-u'];
const bPrice = b => b.id === 'sd-card' ? SD.variantPrice[p.cat === 'acc' ? Object.values(sel)[0] : sdSize] : b.price;
if (bundleIds) {
  const items = bundleIds.map(byId);
  $('#bundleWrap').innerHTML = `<div class="sec-head"><div class="sec-head__text"><span class="eyebrow">Complete the system</span><h2 class="h-2">Frequently bought together</h2></div></div>
  <div class="bundle" data-reveal><div class="bundle__items">${items.map((b, i) => `${i ? '<span class="bundle__plus">+</span>' : ''}<div class="bundle__item"><label class="check" style="padding:0"><input type="checkbox" checked data-b="${b.id}"><span class="box"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span></label>${media(IMG.product(b.id, 1), { icon: catOf(b.cat).icon })}<a href="product.html?id=${b.id}">${esc(b.id === 'sd-card' ? 'microSD card ' + sdSize : b.name)}</a><span style="font-family:var(--f-display)">${money(bPrice(b))}</span></div>`).join('')}</div>
  <div class="bundle__sum"><small style="color:var(--muted)">Total for selected</small><b id="bundleTotal"></b><span class="chip chip--orange">Save 5% when bought together</span><button class="btn" id="bundleAdd">${icon('bag')} Add selected to cart</button></div></div>`;
  const upd = () => { const ids = $$('[data-b]:checked').map(i => i.dataset.b); const t = ids.reduce((s, x) => s + bPrice(byId(x)), 0); $('#bundleTotal').textContent = money(ids.length > 1 ? t * .95 : t); };
  $('#bundleWrap').addEventListener('change', upd); upd();
  $('#bundleAdd').onclick = e => { const ids = $$('[data-b]:checked').map(i => i.dataset.b); const disc = ids.length > 1 ? .95 : 1; ids.forEach((x, i) => setTimeout(() => { const sd = x === 'sd-card', v = p.cat === 'acc' ? Object.values(sel)[0] : sdSize; addToCart(x, { price: Math.round(bPrice(byId(x)) * disc), from: i ? null : e.currentTarget, variant: [sd ? 'Capacity: ' + v : '', ids.length > 1 ? 'Bundle price' : ''].filter(Boolean).join(', '), name: sd ? 'microSD card ' + v : undefined }); }, i * 150)); };
}

/* ---------- Related ---------- */
const related = P.filter(x => x.id !== p.id && x.cat !== 'acc' && (x.cat === p.cat || (p.brand && x.brand === p.brand) || x.conn === p.conn)).sort((a, b) => (b.cat === p.cat) - (a.cat === p.cat) || b.rating - a.rating).slice(0, 4);
$('#related').innerHTML = related.map(productCard).join('');
$('#related').setAttribute('data-stagger', '');

/* recently viewed */
const rv = store.get('recent', []).filter(x => x !== p.id); rv.unshift(p.id); store.set('recent', rv.slice(0, 8));
hydrateMedia();
})();
