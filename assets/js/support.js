/* =========================================================
   FALCON EYE: Support center
   Track order · Warranty check · Installation / site survey booking ·
   Business quote · Help videos.
   Front-end only: forms send their details to WhatsApp. Order tracking finds
   orders placed on this device; to show live status from your order system,
   set CONFIG.orderApi in data.js.
   ========================================================= */
(() => {
'use strict';
const { $, $$, icon, esc, waLink, store, scrollToEl, toast } = window.FE;
const C = window.CONFIG, P = window.PRODUCTS;
const root = $('#supRoot');
const q = new URLSearchParams(location.search);
const T = s => (window.T ? window.T(s) : s);
const tomorrow = new Date(Date.now() + 864e5).toISOString().slice(0, 10);
const fmtDate = d => d.toLocaleDateString(document.documentElement.lang === 'bn' ? 'bn-BD-u-nu-latn' : 'en-GB',{ day: 'numeric', month: 'short', year: 'numeric' });
const field = (id, label, attrs = '', err = '', cls = '') => `<div class="input ${cls}"><label for="${id}">${label}</label><input id="${id}" name="${id}" ${attrs}>${err ? `<span class="err">${err}</span>` : ''}</div>`;
const select = (id, label, opts, cls = '') => `<div class="input ${cls}"><label for="${id}">${label}</label><select id="${id}" name="${id}">${opts.map(o => `<option>${o}</option>`).join('')}</select></div>`;
const send = text => window.open(waLink(text), '_blank', 'noopener');
const cams = P.filter(p => !p.hidden && p.cat !== 'kit' && p.cat !== 'acc');

const SECTIONS = [
  ['track', 'truck', 'Track order', 'See where your order is'],
  ['warranty', 'shield', 'Warranty check', 'Check or register a camera'],
  ['install', 'tool', 'Book installation', 'Or a free site survey'],
  ['quote', 'office', 'Business quote', 'Offices, dealers, projects'],
  ['videos', 'play', 'Help videos', 'Set up the app and cameras']
];

root.innerHTML = `
<nav class="sup__nav" aria-label="Support topics">${SECTIONS.map(([id, ic, t, s]) => `<a href="#${id}" data-goto="${id}"><span class="ic">${icon(ic)}</span><span><b>${t}</b><small>${s}</small></span></a>`).join('')}</nav>

<section class="sup__sec" id="track">
  <div class="sup__head"><span class="ic">${icon('truck')}</span><div><h2>Track your order</h2><p>Enter the order number from your confirmation (it starts with FE-) and the mobile number you used.</p></div></div>
  <div class="sup__grid">
    <form class="co__card" id="trackForm" novalidate>
      <div class="form-grid">
        ${field('tId', 'Order number *', 'placeholder="FE-123456" autocomplete="off" required', 'Enter your order number')}
        ${field('tPhone', 'Mobile number *', 'type="tel" inputmode="tel" autocomplete="tel" required', 'Enter a valid phone number')}
      </div>
      <button class="btn btn--block" type="submit">${icon('search')} Track order</button>
    </form>
    <div class="co__card sup__result" id="trackResult" aria-live="polite">
      <div class="sup__empty"><span class="ic">${icon('truck')}</span><p>Your order status will appear here.</p></div>
    </div>
  </div>
</section>

<section class="sup__sec" id="warranty">
  <div class="sup__head"><span class="ic">${icon('shield')}</span><div><h2>Warranty check</h2><p>Every camera has a ${C.warrantyMonths / 12 === 1 ? '1 year' : C.warrantyMonths + ' months'} replacement warranty from the purchase date. Check yours, register a new camera or start a claim.</p></div></div>
  <div class="sup__grid">
    <form class="co__card" id="warrantyForm" novalidate>
      <div class="form-grid">
        <div class="input full"><label for="wModel">Camera model *</label><select id="wModel" name="wModel">${cams.map(p => `<option value="${p.id}">${p.model} · ${esc(p.name)}</option>`).join('')}</select></div>
        ${field('wSerial', 'Serial number', 'placeholder="On the sticker under the camera" autocomplete="off"')}
        ${field('wDate', 'Purchase date *', `type="date" max="${new Date().toISOString().slice(0, 10)}" required`, 'Choose the purchase date')}
        ${field('wPhone', 'Mobile number', 'type="tel" inputmode="tel" autocomplete="tel"', '', 'full')}
      </div>
      <button class="btn btn--block" type="submit">${icon('shield')} Check warranty</button>
    </form>
    <div class="co__card sup__result" id="warrantyResult" aria-live="polite">
      <div class="sup__empty"><span class="ic">${icon('shield')}</span><p>Choose your camera and purchase date to see your cover.</p></div>
    </div>
  </div>
</section>

<section class="sup__sec" id="install">
  <div class="sup__head"><span class="ic">${icon('tool')}</span><div><h2>Book installation or a free site survey</h2><p>Our technicians mount the cameras, set up memory cards and connect everything to your phone. Not sure what you need? Book a free site survey first.</p></div></div>
  <form class="co__card" id="installForm" novalidate>
    <div class="radio-cards radio-cards--2">
      <label class="rcard"><input type="radio" name="iType" value="install" checked><span class="ic">${icon('tool')}</span><b>Install my cameras</b><small>${C.currency}${C.installPerCamera} per camera</small></label>
      <label class="rcard"><input type="radio" name="iType" value="survey"><span class="ic">${icon('target')}</span><b>Free site survey</b><small>We visit and plan camera positions</small></label>
    </div>
    <div class="form-grid">
      ${field('iName', 'Full name *', 'autocomplete="name" required', 'Please enter your name')}
      ${field('iPhone', 'Mobile number *', 'type="tel" inputmode="tel" autocomplete="tel" required', 'Enter a valid phone number')}
      ${field('iCity', 'City / District *', 'autocomplete="address-level2" required', 'Please enter your city')}
      ${field('iArea', 'Area / Thana', 'autocomplete="address-level3"')}
      ${field('iAddr', 'Full address *', 'autocomplete="street-address" placeholder="House, road, landmark" required', 'Please enter your address', 'full')}
      ${select('iPlace', 'Type of place', ['Home', 'Shop', 'Office', 'Warehouse / factory', 'Farm / site'])}
      ${field('iCams', 'Number of cameras', 'type="number" min="1" max="200" value="4" inputmode="numeric"')}
      ${field('iDate', 'Preferred date', `type="date" min="${tomorrow}"`)}
      ${select('iSlot', 'Time slot', ['Morning (9am – 12pm)', 'Afternoon (12pm – 4pm)', 'Evening (4pm – 8pm)'])}
      <div class="input full"><label for="iNote">Notes (optional)</label><textarea id="iNote" name="iNote" placeholder="e.g. 2-storey house, call before coming"></textarea></div>
    </div>
    <button class="btn btn--accent btn--lg btn--block" type="submit">${icon('calendar')} Send booking request</button>
    <p class="sup__fine">We'll call you to confirm the date. Your request opens in WhatsApp so you can send it with one tap.</p>
  </form>
</section>

<section class="sup__sec" id="quote">
  <div class="sup__head"><span class="ic">${icon('office')}</span><div><h2>Business & bulk quote</h2><p>Offices, factories, chains, dealers and projects: tell us what you need and we'll send a complete price with installation.</p></div></div>
  <form class="co__card" id="quoteForm" novalidate>
    <div class="radio-cards">
      <label class="rcard"><input type="radio" name="qType" value="Corporate" checked><span class="ic">${icon('office')}</span><b>Corporate</b><small>Offices, factories, chains</small></label>
      <label class="rcard"><input type="radio" name="qType" value="Dealer / reseller"><span class="ic">${icon('store')}</span><b>Dealer / reseller</b><small>Buy to resell</small></label>
      <label class="rcard"><input type="radio" name="qType" value="Project / tender"><span class="ic">${icon('layers')}</span><b>Project / tender</b><small>Sites, government, NGOs</small></label>
    </div>
    <div class="form-grid">
      ${field('qCompany', 'Company / organization *', 'autocomplete="organization" required', 'Please enter the company name')}
      ${field('qName', 'Contact person *', 'autocomplete="name" required', 'Please enter your name')}
      ${field('qPhone', 'Mobile number *', 'type="tel" inputmode="tel" autocomplete="tel" required', 'Enter a valid phone number')}
      ${field('qEmail', 'Email', 'type="email" autocomplete="email"', 'Enter a valid email')}
      ${select('qQty', 'Approx. number of cameras', ['5 – 10', '10 – 25', '25 – 50', '50 – 100', '100+'])}
      ${field('qLoc', 'Locations', 'placeholder="e.g. Dhaka, Chattogram (3 branches)"')}
      <div class="input full"><label for="qMsg">What do you need?</label><textarea id="qMsg" name="qMsg" placeholder="Areas to cover, indoor / outdoor, power or Wi-Fi availability, deadline"></textarea></div>
    </div>
    <div class="sup__btns">
      <button class="btn btn--accent btn--lg" type="submit">${icon('wa')} Send on WhatsApp</button>
      <button class="btn btn--ghost btn--lg" type="button" id="quoteMail">${icon('mail')} Send by email</button>
    </div>
  </form>
</section>

<section class="sup__sec" id="videos">
  <div class="sup__head"><span class="ic">${icon('play')}</span><div><h2>Help videos</h2><p>Short guides for the Cam720 app and our cameras.</p></div></div>
  <div class="vids">${C.helpVideos.map((v, i) => `<button class="vid" data-vid="${i}" ${v.youtube ? '' : 'disabled'}>
      <span class="vid__thumb">${v.youtube ? `<img src="https://i.ytimg.com/vi/${v.youtube}/hqdefault.jpg" alt="" loading="lazy">` : ''}<span class="vid__play">${icon('play')}</span>${v.youtube ? '' : '<span class="vid__soon">Coming soon</span>'}</span>
      <span class="vid__txt"><b>${v.title}</b><small>${v.length || ''}</small></span></button>`).join('')}</div>
</section>

<section class="sup__cta">
  <div><h3>Still need help?</h3><p>Call, WhatsApp or IMO our engineers. Remote setup help is always free.</p></div>
  <div class="sup__btns"><a class="btn btn--wa" href="${waLink('Hello Falcon Eye, I have a question about security cameras.')}" target="_blank" rel="noopener">${icon('wa')} WhatsApp us</a>
  ${C.messenger ? `<a class="btn btn--ms" href="${C.messenger}" target="_blank" rel="noopener">${icon('messenger')} Messenger</a>` : ''}
  <a class="btn btn--ghost-light" href="tel:${C.phoneRaw}">${icon('phone')} ${C.phone}</a>
  <a class="btn btn--ghost-light" href="index.html#support">FAQ</a></div>
</section>`;

/* ---------- shared validation ---------- */
const okPhone = v => v.replace(/\D/g, '').length >= 8;
function validate(form) {
  let first = null;
  $$('.input', form).forEach(w => w.classList.remove('is-error'));
  $$('input[required]', form).forEach(i => {
    const ok = i.type === 'tel' ? okPhone(i.value) : i.value.trim();
    if (!ok) { i.closest('.input').classList.add('is-error'); first = first || i; }
  });
  $$('input[type=email]', form).forEach(i => { if (i.value && !i.checkValidity()) { i.closest('.input').classList.add('is-error'); first = first || i; } });
  if (first) { first.focus({ preventScroll: true }); scrollToEl(first.closest('.co__card')); }
  return !first;
}
const val = id => ($('#' + id)?.value || '').trim();
root.addEventListener('input', e => e.target.closest('.input')?.classList.remove('is-error'));

/* ---------- Track order ---------- */
const STEPS = ['Order received', 'Confirmed by phone', 'Packed', 'Out for delivery', 'Delivered'];
function showOrder(o, live) {
  const done = live ? Math.max(0, STEPS.indexOf(o.status)) : 0;
  $('#trackResult').innerHTML = `
    <div class="sup__order"><span class="chip">${esc(o.id)}</span><b>${o.total ? FE.money(o.total) : ''}</b><small>${o.date ? fmtDate(new Date(o.date)) : ''}</small></div>
    ${o.items ? `<ul class="sup__items">${o.items.map(i => `<li>${i.qty} × ${esc(i.name)}</li>`).join('')}</ul>` : ''}
    <ol class="steps">${STEPS.map((s, i) => `<li class="${i < done ? 'is-done' : i === done ? 'is-now' : ''}"><i>${i <= done ? icon('check') : ''}</i><span>${s}</span></li>`).join('')}</ol>
    ${live ? '' : `<p class="sup__fine">We have received this order. For the latest delivery status, message us; we reply within minutes.</p>`}
    <a class="btn btn--wa btn--block" target="_blank" rel="noopener" href="${waLink(`Hello Falcon Eye, what is the status of my order ${o.id}?`)}">${icon('wa')} Ask about this order</a>`;
}
$('#trackForm').addEventListener('submit', async e => {
  e.preventDefault();
  if (!validate(e.target)) return;
  const id = val('tId').toUpperCase().replace(/\s+/g, ''), phone = val('tPhone').replace(/\D/g, '').slice(-8);
  const box = $('#trackResult');
  box.innerHTML = `<div class="sup__empty"><span class="ic spin">${icon('refresh')}</span><p>Checking…</p></div>`;
  if (C.orderApi) {   // expected reply: { id, status, total, date, items:[{qty,name}] }
    try { const r = await fetch(`${C.orderApi}?id=${encodeURIComponent(id)}&phone=${encodeURIComponent(val('tPhone'))}`); if (r.ok) { showOrder(await r.json(), true); return; } } catch (err) { /* fall through */ }
  }
  const o = store.get('orders', []).find(x => x.id === id && String(x.phone).replace(/\D/g, '').slice(-8) === phone);
  if (o) { showOrder(o, false); return; }
  box.innerHTML = `<div class="sup__empty"><span class="ic">${icon('info')}</span><p><b>We couldn't find that order here.</b><br>Check the number, or send it to us and we'll tell you the status.</p>
    <a class="btn btn--wa" target="_blank" rel="noopener" href="${waLink(`Hello Falcon Eye, what is the status of my order ${id}?`)}">${icon('wa')} Ask on WhatsApp</a></div>`;
});
/* prefill from the order confirmation link: support.html?order=FE-123456#track */
if (q.get('order')) {
  $('#tId').value = q.get('order');
  const o = store.get('orders', []).find(x => x.id === q.get('order'));
  if (o) { $('#tPhone').value = o.phone; showOrder(o, false); }
}

/* ---------- Warranty ---------- */
$('#warrantyForm').addEventListener('submit', e => {
  e.preventDefault();
  if (!validate(e.target)) return;
  const p = P.find(x => x.id === val('wModel')), bought = new Date(val('wDate'));
  const end = new Date(bought); end.setMonth(end.getMonth() + C.warrantyMonths);
  const left = Math.ceil((end - Date.now()) / 864e5), ok = left > 0;
  const info = `${p.model} (${p.name})${val('wSerial') ? ', serial ' + val('wSerial') : ''}, bought on ${fmtDate(bought)}`;
  $('#warrantyResult').innerHTML = `
    <div class="wres ${ok ? 'is-ok' : 'is-off'}"><span class="ic">${icon(ok ? 'shield' : 'info')}</span>
      <div><b>${ok ? 'Under warranty' : 'Warranty has ended'}</b><small>${ok ? `Covered until ${fmtDate(end)} · ${left} days left` : `Ended on ${fmtDate(end)}`}</small></div></div>
    <p class="sup__fine">${ok ? 'If the camera is faulty we replace it. Keep your invoice; we may ask for a photo of it.' : 'We can still repair it or help you upgrade. Paid service is available.'}</p>
    <div class="sup__btns">
      ${ok ? `<a class="btn btn--accent" target="_blank" rel="noopener" href="${waLink('Hello Falcon Eye, I want to make a warranty claim: ' + info + '.')}">${icon('tool')} Start a claim</a>` : `<a class="btn btn--accent" target="_blank" rel="noopener" href="${waLink('Hello Falcon Eye, I need service for my camera: ' + info + '.')}">${icon('tool')} Request service</a>`}
      <a class="btn btn--ghost" target="_blank" rel="noopener" href="${waLink('Hello Falcon Eye, please register my camera for warranty: ' + info + (val('wPhone') ? ', phone ' + val('wPhone') : '') + '.')}">${icon('check')} Register camera</a>
    </div>`;
});

/* ---------- Installation / site survey ---------- */
$('#installForm').addEventListener('submit', e => {
  e.preventDefault();
  if (!validate(e.target)) return;
  const survey = $('input[name=iType]:checked').value === 'survey';
  const lines = [
    survey ? 'Hello Falcon Eye, I want to book a free site survey.' : 'Hello Falcon Eye, I want to book an installation.',
    `Name: ${val('iName')}`, `Phone: ${val('iPhone')}`,
    `Address: ${val('iAddr')}, ${val('iArea') ? val('iArea') + ', ' : ''}${val('iCity')}`,
    `Place: ${val('iPlace')} · Cameras: ${val('iCams') || '-'}`,
    `Preferred: ${val('iDate') || 'any day'} · ${val('iSlot')}`
  ];
  if (val('iNote')) lines.push(`Notes: ${val('iNote')}`);
  send(lines.join('\n'));
  toast(survey ? 'Site survey request ready in WhatsApp' : 'Booking request ready in WhatsApp');
});

/* ---------- Business quote ---------- */
const quoteText = () => [
  'Hello Falcon Eye, we need a business quote.',
  `Type: ${$('input[name=qType]:checked').value}`, `Company: ${val('qCompany')}`, `Contact: ${val('qName')} · ${val('qPhone')}${val('qEmail') ? ' · ' + val('qEmail') : ''}`,
  `Cameras: ${val('qQty')}${val('qLoc') ? ' · Locations: ' + val('qLoc') : ''}`
].concat(val('qMsg') ? [`Details: ${val('qMsg')}`] : []).join('\n');
$('#quoteForm').addEventListener('submit', e => { e.preventDefault(); if (!validate(e.target)) return; send(quoteText()); toast('Quote request ready in WhatsApp'); });
$('#quoteMail').addEventListener('click', () => {
  if (!validate($('#quoteForm'))) return;
  location.href = `mailto:${C.email}?subject=${encodeURIComponent('Business quote: ' + val('qCompany'))}&body=${encodeURIComponent(T(quoteText()))}`;
});

/* ---------- Help videos: load YouTube only when clicked ---------- */
root.addEventListener('click', e => {
  const b = e.target.closest('.vid'); if (!b || b.disabled) return;
  const v = C.helpVideos[b.dataset.vid];
  b.querySelector('.vid__thumb').innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${v.youtube}?autoplay=1&rel=0" title="${esc(v.title)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
});

/* ---------- topic links ---------- */
root.addEventListener('click', e => { const a = e.target.closest('[data-goto]'); if (!a) return; e.preventDefault(); scrollToEl($('#' + a.dataset.goto)); history.replaceState(null, '', '#' + a.dataset.goto); });
document.addEventListener('fe:ready', () => { if (location.hash && $(location.hash)) setTimeout(() => scrollToEl($(location.hash)), 300); });
})();
