/* =========================================================
   FALCON EYE — Shop listing: filters, sort, search, views
   ========================================================= */
(() => {
'use strict';
const { $, $$, icon, money, catOf, productCard, hydrateMedia, store, esc, waLink, partnerLogo } = window.FE;
const P = window.PRODUCTS.filter(p => !p.hidden), CATS = window.CATEGORIES, PT = window.PARTNERS;
const params = new URLSearchParams(location.search);

const prices = P.map(p => p.price);
const PMIN = Math.floor(Math.min(...prices) / 500) * 500, PMAX = Math.ceil(Math.max(...prices) / 500) * 500;
const state = {
  cat: new Set(params.get('cat') ? params.get('cat').split(',') : []),
  brand: new Set(params.get('brand') ? params.get('brand').split(',').filter(b => PT[b]) : []),
  res: new Set(), lenses: new Set(), conn: new Set(), power: new Set(), env: new Set(), feat: new Set(),
  min: PMIN, max: PMAX, q: params.get('q') || '', wish: params.get('wish') === '1',
  sort: 'featured', view: store.get('view', 'grid')
};

const tagsOf = p => {
  const t = new Set(), s = (p.features || []).concat(p.highlights || []).join(' ');
  if (/track|human|AI/i.test(s)) t.add('ai');
  if (/talk|audio/i.test(s)) t.add('audio');
  if (p.night && p.night !== 'ir') t.add('color');
  if (p.pan) t.add('pan');
  if (p.zoom) t.add('zoom');
  if (/siren|strobe|alarm/i.test(s)) t.add('alarm');
  return t;
};
const resKey = p => p.res ? (p.res === 2 ? '1080p' : p.res + 'MP') : null;

const GROUPS = [
  { key: 'brand', label: 'Product partner', type: 'logo', opts: Object.keys(PT).map(b => [b, PT[b].name]), test: (p, v) => p.brand === v },
  { key: 'cat', label: 'Category', type: 'check', opts: CATS.map(c => [c.id, c.name]), test: (p, v) => p.cat === v },
  { key: 'res', label: 'Resolution (per lens)', type: 'swatch', opts: [['1080p', '1080p'], ['3MP', '3MP'], ['4MP', '4MP'], ['5MP', '5MP']], test: (p, v) => resKey(p) === v },
  { key: 'lenses', label: 'Lenses', type: 'swatch', opts: [['1', 'Single'], ['2', 'Dual'], ['3', 'Triple']], test: (p, v) => p.res && String(p.lenses || 1) === v },
  { key: 'conn', label: 'Connection', type: 'check', opts: [['wifi', 'Wi-Fi'], ['4g', '4G SIM'], ['wifi4g', 'Wi-Fi + 4G']], test: (p, v) => p.conn === v },
  { key: 'power', label: 'Power', type: 'check', opts: [['adapter', 'Plug-in power'], ['battery', 'Rechargeable battery'], ['solar', 'Solar panel']], test: (p, v) => p.power === v },
  { key: 'env', label: 'Placement', type: 'swatch', opts: [['indoor', 'Indoor'], ['outdoor', 'Outdoor']], test: (p, v) => p.env === v || p.env === 'both' },
  { key: 'feat', label: 'Smart features', type: 'check', opts: [['ai', 'Human detection & tracking'], ['color', 'Color night vision'], ['pan', 'Pan & tilt'], ['zoom', 'Optical zoom'], ['audio', 'Two-way talk'], ['alarm', 'Siren / strobe alarm']], test: (p, v) => tagsOf(p).has(v) }
];
const labelOf = (g, v) => (GROUPS.find(x => x.key === g).opts.find(o => o[0] === v) || [, v])[1];

/* ---- build filter UI ---- */
function buildFilters() {
  const tick = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`;
  $('#filterGroups').innerHTML = GROUPS.map(g => `
    <div class="fgroup" data-g="${g.key}"><button aria-expanded="true">${g.label} ${icon('chevD')}</button>
      <div class="fgroup__body"><div>${g.type === 'logo' ? `<div class="swatches swatches--logo">${g.opts.map(([v, l]) => `<button class="swatch swatch--logo" data-v="${v}" style="--pb:${PT[v].color}" aria-label="${l}">${partnerLogo(v)}</button>`).join('')}</div>`
        : g.type === 'swatch' ? `<div class="swatches">${g.opts.map(([v, l]) => `<button class="swatch" data-v="${v}">${l}</button>`).join('')}</div>`
        : g.opts.map(([v, l]) => `<label class="check"><input type="checkbox" value="${v}"><span class="box">${tick}</span>${l}<span class="cnt" data-cnt="${v}"></span></label>`).join('')}</div></div></div>`).join('') +
    `<div class="fgroup" data-g="price"><button aria-expanded="true">Price ${icon('chevD')}</button><div class="fgroup__body"><div>
      <div class="dual"><div class="dual__track"><i id="priceFill"></i></div><input type="range" id="pMin" min="${PMIN}" max="${PMAX}" step="500" value="${state.min}" aria-label="Minimum price"><input type="range" id="pMax" min="${PMIN}" max="${PMAX}" step="500" value="${state.max}" aria-label="Maximum price"></div>
      <div class="price-out"><span id="pMinOut"></span><span id="pMaxOut"></span></div></div></div></div>`;
  $$('.fgroup > button').forEach(b => b.onclick = () => { const g = b.parentNode; g.classList.toggle('is-closed'); b.setAttribute('aria-expanded', !g.classList.contains('is-closed')); });
  $('#filterGroups').addEventListener('change', e => { const i = e.target; if (!i.matches('input[type=checkbox]')) return; const k = i.closest('.fgroup').dataset.g; i.checked ? state[k].add(i.value) : state[k].delete(i.value); apply(); });
  $('#filterGroups').addEventListener('click', e => { const s = e.target.closest('.swatch'); if (!s) return; const k = s.closest('.fgroup').dataset.g; state[k].has(s.dataset.v) ? state[k].delete(s.dataset.v) : state[k].add(s.dataset.v); apply(); });
  const pm = $('#pMin'), px = $('#pMax');
  const onPrice = () => { let a = +pm.value, b = +px.value; if (a > b - 500) { if (document.activeElement === pm) a = b - 500; else b = a + 500; } pm.value = state.min = a; px.value = state.max = b; apply(); };
  pm.oninput = px.oninput = onPrice;
}
function syncUI() {
  GROUPS.forEach(g => {
    $$(`.fgroup[data-g="${g.key}"] input`).forEach(i => i.checked = state[g.key].has(i.value));
    $$(`.fgroup[data-g="${g.key}"] .swatch`).forEach(s => s.classList.toggle('is-on', state[g.key].has(s.dataset.v)));
  });
  $('#pMin').value = state.min; $('#pMax').value = state.max;
  const a = (state.min - PMIN) / (PMAX - PMIN) * 100, b = (state.max - PMIN) / (PMAX - PMIN) * 100;
  $('#priceFill').style.left = a + '%'; $('#priceFill').style.right = (100 - b) + '%';
  $('#pMinOut').textContent = money(state.min); $('#pMaxOut').textContent = money(state.max);
  $$('#shopCats button').forEach(b => b.classList.toggle('is-active', b.dataset.cat === '' ? state.cat.size === 0 : state.cat.size === 1 && state.cat.has(b.dataset.cat)));
}

/* ---- category chips ---- */
$('#shopCats').innerHTML = `<button data-cat=""><span class="ic">${icon('grid')}</span>All</button>` + CATS.map(c => `<button data-cat="${c.id}"><span class="ic">${icon(c.icon)}</span>${c.short}</button>`).join('');
$('#shopCats').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; state.cat.clear(); if (b.dataset.cat) state.cat.add(b.dataset.cat); state.wish = false; apply(); });

/* ---- filtering ---- */
function matches(p, skipKey) {
  if (state.wish && !store.get('wish', []).includes(p.id)) return false;
  if (state.q) { const hay = [p.name, p.model, p.short, resKey(p) || '', p.lenses === 2 ? 'dual lens' : p.lenses === 3 ? 'triple lens' : '', p.zoom ? 'zoom' : '', p.conn || '', p.power || '', catOf(p.cat).name, PT[p.brand]?.name || '', ...(p.features || [])].join(' ').toLowerCase(); if (!state.q.toLowerCase().split(/\s+/).every(w => hay.includes(w))) return false; }
  if (p.price < state.min || p.price > state.max) return false;
  return GROUPS.every(g => g.key === skipKey || !state[g.key].size || [...state[g.key]].some(v => g.test(p, v)));
}
const sorters = {
  featured: (a, b) => (b.badge ? 1 : 0) - (a.badge ? 1 : 0) || b.reviews - a.reviews,
  'price-asc': (a, b) => a.price - b.price, 'price-desc': (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating, popular: (a, b) => b.reviews - a.reviews,
  discount: (a, b) => ((b.oldPrice ? 1 - b.price / b.oldPrice : 0) - (a.oldPrice ? 1 - a.price / a.oldPrice : 0))
};

function apply(scroll = true) {
  syncUI();
  const list = P.filter(p => matches(p)).sort(sorters[state.sort]);
  // options that would give no results are dimmed (product numbers are not shown)
  GROUPS.forEach(g => g.opts.forEach(([v]) => { const c = $(`.fgroup[data-g="${g.key}"] [data-cnt="${v}"]`); if (c) c.closest('label').classList.toggle('is-empty', !P.some(p => matches(p, g.key) && g.test(p, v))); }));
  // titles
  const one = state.cat.size === 1 ? CATS.find(c => state.cat.has(c.id)) : null;
  const brand = state.brand.size === 1 && !one && !state.q && !state.wish ? [...state.brand][0] : null;
  $('#shopTitle').textContent = state.wish ? 'Your wishlist' : state.q ? `Results for “${state.q}”` : one ? one.name : brand ? 'Partner collection' : 'All security products';
  $('#shopSub').textContent = state.wish ? 'Products you saved for later.' : one ? one.blurb + '.' : brand ? 'Genuine products from our official product partner, with Falcon Eye installation and warranty.' : 'Smart cameras, solar 4G cameras, memory cards and complete kits, all with warranty and installation support.';
  $('#crumbCur').textContent = state.wish ? 'Wishlist' : one ? one.name : brand ? 'Partner collection' : 'Shop';
  const pb = $('#phPartner'); pb.innerHTML = brand ? partnerLogo(brand) : ''; pb.hidden = !brand;
  document.title = `${$('#shopTitle').textContent} | Falcon Eye`;
  // chips
  const chips = [];
  GROUPS.forEach(g => state[g.key].forEach(v => chips.push(`<button class="afilter ${g.key === 'brand' ? 'afilter--logo' : ''}" data-g="${g.key}" data-v="${v}" aria-label="Remove filter ${esc(labelOf(g.key, v))}">${g.key === 'brand' ? partnerLogo(v) : esc(labelOf(g.key, v))} ${icon('x')}</button>`)));
  if (state.min > PMIN || state.max < PMAX) chips.push(`<button class="afilter" data-g="price">${money(state.min)} – ${money(state.max)} ${icon('x')}</button>`);
  if (state.q) chips.push(`<button class="afilter" data-g="q">“${esc(state.q)}” ${icon('x')}</button>`);
  if (state.wish) chips.push(`<button class="afilter" data-g="wish">Wishlist only ${icon('x')}</button>`);
  $('#activeFilters').innerHTML = chips.join('');
  // grid
  const grid = $('#shopGrid');
  grid.classList.toggle('is-list', state.view === 'list');
  grid.innerHTML = list.length ? list.map(productCard).join('') : `<div class="empty no-results"><div class="ic">${icon(state.wish ? 'heart' : 'search')}</div><b style="color:var(--ink);font-size:20px">${state.wish ? 'Your wishlist is empty' : 'No products match these filters'}</b><p>${state.wish ? 'Tap the heart on any product to save it here.' : 'Try removing a filter, or ask us. We probably have it.'}</p><button class="btn btn--sm" id="resetBtn">${state.wish ? 'Browse products' : 'Clear all filters'}</button></div>`;
  $$('.pcard', grid).forEach((c, i) => c.style.animation = `fadeUp .5s cubic-bezier(.22,.8,.2,1) ${Math.min(i, 9) * .04}s both`);
  hydrateMedia(grid);
  $('#resetBtn')?.addEventListener('click', clearAll);
  // url
  const u = new URLSearchParams(); if (state.cat.size) u.set('cat', [...state.cat].join(',')); if (state.brand.size) u.set('brand', [...state.brand].join(',')); if (state.q) u.set('q', state.q); if (state.wish) u.set('wish', 1);
  history.replaceState(null, '', 'shop.html' + (u.toString() ? '?' + u : ''));
}
function clearAll() { GROUPS.forEach(g => state[g.key].clear()); state.min = PMIN; state.max = PMAX; state.q = ''; state.wish = false; apply(); }

$('#activeFilters').addEventListener('click', e => {
  const c = e.target.closest('.afilter'); if (!c) return;
  const g = c.dataset.g;
  if (g === 'price') { state.min = PMIN; state.max = PMAX; } else if (g === 'q') state.q = ''; else if (g === 'wish') state.wish = false; else state[g].delete(c.dataset.v);
  apply();
});
$('#clearAll').onclick = clearAll;
$('#sortSel').onchange = e => { state.sort = e.target.value; apply(); };
$$('.view-toggle button').forEach(b => b.onclick = () => { state.view = b.dataset.view; store.set('view', state.view); $$('.view-toggle button').forEach(x => x.classList.toggle('is-active', x === b)); apply(); });
$$('.view-toggle button').forEach(x => x.classList.toggle('is-active', x.dataset.view === state.view));

// mobile filter drawer
const openF = () => { $('#filters').classList.add('is-open'); $('#filtersScrim').classList.add('is-open'); FE.lenis?.stop(); };
const closeF = () => { $('#filters').classList.remove('is-open'); $('#filtersScrim').classList.remove('is-open'); FE.lenis?.start(); };
$('#openFilters').onclick = openF; $('#filtersScrim').onclick = closeF; $('#applyFilters').onclick = closeF;

$('#shopWa').href = waLink('Hello Falcon Eye, I need help choosing the right security camera for my place.');
buildFilters();
apply(false);
})();
