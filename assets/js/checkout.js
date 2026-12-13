/* =========================================================
   FALCON EYE — Checkout (front-end demo: connect to your
   order API / payment gateway in placeOrder())
   ========================================================= */
(() => {
'use strict';
const { $, $$, icon, money, byId, catOf, media, hydrateMedia, esc, waLink, toast, store, scrollToEl } = window.FE;
const C = window.CONFIG;
const root = $('#coRoot');
const DELIVERY = { standard: { name: 'Standard', fee: 120, eta: '2–4 days' }, express: { name: 'Express', fee: 250, eta: 'Next day' }, pickup: { name: 'Showroom pickup', fee: 0, eta: 'Today' } };
let coupon = store.get('coupon', '');

function totals() {
  const cart = FE.cart, sub = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const del = $('input[name=delivery]:checked')?.value || 'standard';
  const rate = C.coupons[coupon] || 0, disc = Math.round(sub * rate);
  const fee = del === 'standard' && sub >= C.freeShippingOver ? 0 : DELIVERY[del].fee;
  return { sub, disc, fee, total: sub - disc + fee, del };
}

function render() {
  if (!FE.cart.length) {
    root.innerHTML = `<div class="empty" style="padding:100px 10px"><div class="ic">${icon('bag')}</div><b style="color:var(--ink);font-size:22px">Your cart is empty</b><p>Add some cameras or build a complete kit to check out.</p><div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><a class="btn" href="shop.html">Shop products</a><a class="btn btn--ghost" href="kit-builder.html">Kit Builder</a></div></div>`;
    return;
  }
  const hasInstall = FE.cart.some(i => i.id === 'svc-install');
  root.innerHTML = `<form class="co" id="coForm" novalidate>
    <div>
      <div class="co__card" data-reveal>
        <h3><i>1</i> Contact & delivery address</h3>
        <div class="form-grid">
          <div class="input"><label for="fName">Full name *</label><input id="fName" name="name" autocomplete="name" required><span class="err">Please enter your name</span></div>
          <div class="input"><label for="fPhone">Mobile number *</label><input id="fPhone" name="phone" type="tel" autocomplete="tel" inputmode="tel" required><span class="err">Enter a valid phone number</span></div>
          <div class="input full"><label for="fEmail">Email (for invoice)</label><input id="fEmail" name="email" type="email" autocomplete="email"><span class="err">Enter a valid email</span></div>
          <div class="input"><label for="fCity">City / District *</label><input id="fCity" name="city" autocomplete="address-level2" required><span class="err">Please enter your city</span></div>
          <div class="input"><label for="fArea">Area / Thana</label><input id="fArea" name="area" autocomplete="address-level3"></div>
          <div class="input full"><label for="fAddr">Full address *</label><input id="fAddr" name="address" autocomplete="street-address" placeholder="House, road, landmark" required><span class="err">Please enter your address</span></div>
          <div class="input full"><label for="fNote">Notes for the technician (optional)</label><textarea id="fNote" name="note" placeholder="e.g. 2-storey house, call before coming"></textarea></div>
        </div>
      </div>
      <div class="co__card" data-reveal>
        <h3><i>2</i> Delivery</h3>
        <div class="radio-cards">${Object.entries(DELIVERY).map(([k, d], i) => `<label class="rcard"><input type="radio" name="delivery" value="${k}" ${i ? '' : 'checked'}><span class="ic">${icon(k === 'pickup' ? 'store' : k === 'express' ? 'zap' : 'truck')}</span><b>${d.name}</b><small>${d.eta} · ${k === 'standard' ? `${money(d.fee)}, free over ${money(C.freeShippingOver)}` : d.fee ? money(d.fee) : 'Free'}</small></label>`).join('')}</div>
        ${hasInstall ? `<div class="form-grid"><div class="input"><label for="fDate">Preferred installation date</label><input id="fDate" name="installDate" type="date" min="${new Date(Date.now() + 864e5).toISOString().slice(0, 10)}"></div>
        <div class="input"><label for="fSlot">Time slot</label><select id="fSlot" name="slot"><option>Morning (9am – 12pm)</option><option>Afternoon (12pm – 4pm)</option><option>Evening (4pm – 8pm)</option></select></div></div>` : ''}
      </div>
      <div class="co__card" data-reveal>
        <h3><i>3</i> Payment</h3>
        <div class="radio-cards">
          <label class="rcard"><input type="radio" name="pay" value="cod" checked><span class="ic">${icon('cash')}</span><b>Cash on delivery</b><small>Pay when you receive</small></label>
          ${C.wallets.map(w => `<label class="rcard rcard--pay"><input type="radio" name="pay" value="${w.id}">${FE.payLogo(w, 'pay-logo--lg')}<b class="sr-only">${w.name}</b><small>Pay from your ${w.name} account</small></label>`).join('')}
          <label class="rcard rcard--pay"><input type="radio" name="pay" value="card"><span class="pay-logos">${C.cards.map(c => FE.payLogo(c)).join('')}</span><b>Debit / credit card</b><small>Visa, Mastercard, Amex</small></label>
        </div>
        <p id="payNote" style="font-size:13.5px;color:var(--muted)">Pay in cash to the delivery person or technician. Please keep the exact amount ready.</p>
        <label class="check" style="padding:0"><input type="checkbox" id="fTerms" required><span class="box"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span>I agree to the <a href="#" style="color:var(--blue);font-weight:700;margin-left:4px">terms & warranty policy</a></label>
      </div>
    </div>
    <aside class="co__sum">
      <div class="co__card">
        <h3>Order summary <span class="chip" style="margin-left:auto">${FE.cart.reduce((s, i) => s + i.qty, 0)} items</span></h3>
        <div data-lenis-prevent style="max-height:340px;overflow:auto;margin:-8px 0">${FE.cart.map(i => { const p = byId(i.id); return `<div class="citem" style="grid-template-columns:60px 1fr auto">${media(IMG.product(i.id, 1), { icon: catOf(p.cat).icon })}<div><b>${esc(i.name)}</b><small>${i.qty} × ${money(i.price)}${i.variant ? ' · ' + esc(i.variant) : ''}</small></div><b style="font-family:var(--f-display)">${money(i.price * i.qty)}</b></div>`; }).join('')}</div>
        <div class="coupon"><input id="couponIn" placeholder="Coupon code" value="${esc(coupon)}" aria-label="Coupon code"><button type="button" class="btn btn--dark btn--sm" id="couponBtn" style="height:46px">Apply</button></div>
        <div style="display:grid;gap:10px" id="sumRows"></div>
        <button class="btn btn--accent btn--lg btn--block" type="submit" id="placeBtn">${icon('lock')} Place order</button>
        <p class="secure-note">${icon('shield')} Secure checkout · Warranty on every product</p>
      </div>
    </aside>
  </form>`;
  hydrateMedia(root);
  FE.initReveal(root);
  bind(); sums();
}
function sums() {
  const t = totals();
  $('#sumRows').innerHTML = `<div class="sum-row"><span>Subtotal</span><span>${money(t.sub)}</span></div>
    ${t.disc ? `<div class="sum-row" style="color:var(--success)"><span>Discount (${esc(coupon)})</span><span>−${money(t.disc)}</span></div>` : ''}
    <div class="sum-row"><span>Delivery · ${DELIVERY[t.del].name}</span><span>${t.fee ? money(t.fee) : 'Free'}</span></div>
    <div class="sum-row total"><span>Total</span><b>${money(t.total)}</b></div>`;
}
function bind() {
  const f = $('#coForm');
  f.addEventListener('change', e => {
    if (e.target.name === 'delivery') sums();
    if (e.target.name === 'pay') {
      const w = C.wallets.find(x => x.id === e.target.value);
      $('#payNote').textContent = w ? `After you place the order we'll send our ${w.name} merchant number by SMS / WhatsApp. Pay the total, then reply with the transaction ID (TrxID).`
        : { cod: 'Pay in cash to the delivery person or technician. Please keep the exact amount ready.', card: 'After placing the order you will be taken to the bank\'s secure payment page. Card details are never stored on this site.' }[e.target.value];
    }
  });
  f.addEventListener('input', e => e.target.closest('.input')?.classList.remove('is-error'));
  $('#couponBtn').onclick = () => {
    const v = $('#couponIn').value.trim().toUpperCase();
    if (C.coupons[v]) { coupon = v; store.set('coupon', v); toast(`Coupon applied: ${Math.round(C.coupons[v] * 100)}% off`); }
    else { coupon = ''; store.set('coupon', ''); toast('That coupon code is not valid', 'info'); }
    sums();
  };
  f.addEventListener('submit', e => {
    e.preventDefault();
    let first = null;
    $$('input[required]', f).forEach(i => {
      const ok = i.type === 'checkbox' ? i.checked : i.id === 'fPhone' ? i.value.replace(/\D/g, '').length >= 8 : i.value.trim();
      if (!ok) { i.closest('.input')?.classList.add('is-error'); first = first || i; }
    });
    const em = $('#fEmail'); if (em.value && !em.checkValidity()) { em.closest('.input').classList.add('is-error'); first = first || em; }
    if (first) { if (first.id === 'fTerms') toast('Please accept the terms to continue', 'info'); scrollToEl(first.closest('.co__card')); setTimeout(() => first.focus({ preventScroll: true }), 500); return; }
    placeOrder(Object.fromEntries(new FormData(f)));
  });
}

/* Replace this with a real API call (e.g. fetch('/api/orders', {method:'POST', body})) */
function placeOrder(data) {
  const btn = $('#placeBtn'); btn.disabled = true; btn.innerHTML = 'Placing order…';
  const t = totals(), id = 'FE-' + Date.now().toString().slice(-6);
  const lines = FE.cart.map(i => `• ${i.qty} × ${i.name}`).join('\n');
  const payName = (C.wallets.find(w => w.id === data.pay) || {}).name || { cod: 'Cash on delivery', card: 'Card' }[data.pay];
  /* keep a copy on this device so the customer can find it on support.html#track */
  store.set('orders', [{ id, phone: data.phone, total: t.total, date: Date.now(), pay: payName, items: FE.cart.map(i => ({ qty: i.qty, name: i.name })) }].concat(store.get('orders', [])).slice(0, 20));
  setTimeout(() => {
    FE.setCart([]); store.set('coupon', '');
    root.innerHTML = `<div class="success">
      <svg class="success__check" viewBox="0 0 110 110"><circle cx="55" cy="55" r="50"/><path d="M33 57l15 15 30-32"/></svg>
      <span class="eyebrow">Order received</span>
      <h2 class="h-1">Thank you, ${esc(data.name.split(' ')[0])}!</h2>
      <p class="lead">Your order <b style="color:var(--ink)">${id}</b> for <b style="color:var(--ink)">${money(t.total)}</b> has been placed. We'll call <b style="color:var(--ink)">${esc(data.phone)}</b> shortly to confirm ${data.installDate ? 'delivery and your installation slot' : 'delivery'}.</p>
      <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center">
        <a class="btn btn--wa" target="_blank" rel="noopener" href="${waLink(`Hello Falcon Eye, my order ${id}:\n${lines}\nTotal: ${money(t.total)}\nPayment: ${payName}`)}">${icon('wa')} Confirm on WhatsApp</a>
        <a class="btn btn--ghost" href="support.html?order=${id}#track">${icon('truck')} Track this order</a>
        <a class="btn btn--ghost" href="index.html">Back to home</a></div></div>`;
    scrollTo(0, 0);
  }, 900);
}

render();
/* cart changed from the drawer: re-render but keep what the customer typed */
document.addEventListener('fe:cart', () => {
  if ($('.success')) return;
  const f = $('#coForm'), saved = f ? [...f.elements].filter(e => e.name || e.id).map(e => [e.id || e.name, e.type, e.type === 'radio' || e.type === 'checkbox' ? e.checked : e.value, e.value]) : [];
  render();
  saved.forEach(([key, type, v, val]) => { const e = type === 'radio' ? $(`input[name="${key}"][value="${val}"]`) : $('#' + key); if (!e) return; if (type === 'radio' || type === 'checkbox') e.checked = v; else e.value = v; });
  if ($('#coForm')) sums();
});
})();
