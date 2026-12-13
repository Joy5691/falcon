/* =========================================================
   FALCON EYE: Falcon Assistant (demo chatbot)
   Loaded the first time the visitor opens the chat. Rule-based: it answers
   common questions from the store data (products, prices, delivery, warranty,
   payment, installation, office) and hands over to WhatsApp for anything else.
   To connect a real AI or live-chat service later, replace reply() below.
   ========================================================= */
(() => {
'use strict';
const { $, icon, money, byId, esc, waLink, payLogo, store } = window.FE;
const C = window.CONFIG, P = window.PRODUCTS.filter(p => !p.hidden && p.cat !== 'svc');
const BN = document.documentElement.lang === 'bn';
const L = (en, bn) => (BN ? bn : en);
const KEY = 'fe_bot';
let hist = JSON.parse(sessionStorage.getItem(KEY) || '[]');
const save = () => sessionStorage.setItem(KEY, JSON.stringify(hist.slice(-40)));

/* ---------- building blocks ---------- */
const top = (cat, n = 3) => P.filter(p => p.cat === cat).sort((a, b) => b.rating - a.rating).slice(0, n);
const card = p => `<div class="cb-prod"><a href="product.html?id=${p.id}"><img src="${IMG.product(p.id, 1)}" alt="" loading="lazy"><span><b>${esc(p.name)}</b><small>${esc(p.model)} · ${money(p.price)}</small></span></a><button data-add="${p.id}" aria-label="${L('Add to cart', 'কার্টে যোগ করুন')}">${icon('bag')}</button></div>`;
const cards = list => `<div class="cb-prods">${list.map(card).join('')}</div>`;
const btn = (href, text, cls = '', ext = false) => `<a class="cb-link ${cls}" href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''}>${text}</a>`;
const wa = (text = 'Hello Falcon Eye, I have a question.') => btn(waLink(text), `${icon('wa')} ${L('Chat with our team', 'আমাদের টিমের সাথে চ্যাট')}`, 'cb-link--wa', true);
const MAIN = () => [L('Recommend a camera', 'ক্যামেরা সাজেস্ট করুন'), L('Prices', 'দাম'), L('Installation', 'ইনস্টলেশন'), L('Delivery & payment', 'ডেলিভারি ও পেমেন্ট'), L('Warranty', 'ওয়ারেন্টি'), L('Track my order', 'অর্ডার ট্র্যাক')];
const WHERE = () => [L('For my home', 'বাড়ির জন্য'), L('Shop or office', 'দোকান বা অফিস'), L('Outdoor / gate', 'বাইরে / গেট'), L('No electricity (solar)', 'বিদ্যুৎ নেই (সোলার)'), L('Wire-free battery', 'তারবিহীন ব্যাটারি')];

/* ---------- answers ---------- */
const INTENTS = [
  [/^(hi|hello|hey|salam|assalam|হাই|হ্যালো|সালাম|আসসালামু)/i, () => ({ html: L('Hello! 👋 How can I help you today?', 'হ্যালো! 👋 আজ কীভাবে সাহায্য করতে পারি?'), chips: MAIN() })],
  [/(FE-\d{6})/i, m => {
    const o = store.get('orders', []).find(x => x.id === m[1].toUpperCase());
    return o ? { html: L(`Order <b>${o.id}</b> (${money(o.total)}) is <b>received</b> and our team will call you to confirm delivery.`, `অর্ডার <b>${o.id}</b> (${money(o.total)}) <b>গ্রহণ করা হয়েছে</b>, ডেলিভারি নিশ্চিত করতে আমাদের টিম আপনাকে কল করবে।`) + btn(`support.html?order=${o.id}#track`, L('See order status', 'অর্ডারের অবস্থা দেখুন')) }
      : { html: L(`I can't see order <b>${esc(m[1].toUpperCase())}</b> on this device. Our team can check it for you:`, `এই ডিভাইসে <b>${esc(m[1].toUpperCase())}</b> অর্ডারটি দেখা যাচ্ছে না। আমাদের টিম চেক করে দেবে:`) + wa(`Hello Falcon Eye, what is the status of my order ${m[1].toUpperCase()}?`) };
  }],
  [/home|house|room|indoor|বাড়ি|ঘর|ইনডোর/i, () => ({ html: L('For homes, these are customer favourites. Pan-tilt indoor cameras turn to follow movement, and the Home Kit covers inside and outside:', 'বাড়ির জন্য এগুলো গ্রাহকদের পছন্দের। প্যান-টিল্ট ইনডোর ক্যামেরা নড়াচড়া অনুসরণ করে ঘোরে, আর হোম কিট ভেতর-বাইরে দুটোই কভার করে:') + cards([...top('indoor', 2), byId('kit-home')].filter(Boolean)), chips: [L('Installation', 'ইনস্টলেশন'), L('Prices', 'দাম')] })],
  [/shop|office|store|business|দোকান|অফিস|ব্যবসা/i, () => ({ html: L('For shops and offices, cover the counter, the entrance and the stock room. The Shop Kit is the easiest start:', 'দোকান ও অফিসে কাউন্টার, প্রবেশপথ ও স্টোর রুম কভার করুন। শপ কিট দিয়ে শুরু করা সবচেয়ে সহজ:') + cards([byId('kit-shop'), ...top('indoor', 1), ...top('outdoor', 1)].filter(Boolean)) + btn('support.html#quote', L('Need many cameras? Get a business quote', 'অনেক ক্যামেরা লাগবে? ব্যবসায়িক কোটেশন নিন')) })],
  [/outdoor|gate|yard|garden|roof|বাইরে|গেট|ছাদ|আউটডোর/i, () => ({ html: L('Outdoor cameras are weatherproof, see in colour at night and can track people. Top picks:', 'আউটডোর ক্যামেরা বৃষ্টি-রোদে টেকে, রাতে রঙিন দেখায় এবং মানুষকে অনুসরণ করতে পারে। সেরা পছন্দ:') + cards(top('outdoor', 3)) })],
  [/solar|electric|power|4g|sim|farm|সোলার|বিদ্যুৎ|সিম|খামার/i, () => ({ html: L('No electricity or Wi-Fi? Solar 4G cameras charge from the sun and send video over a mobile SIM. Perfect for farms, sites and gates:', 'বিদ্যুৎ বা ওয়াই-ফাই নেই? সোলার 4G ক্যামেরা সূর্যের আলোয় চার্জ হয় এবং মোবাইল সিমে ভিডিও পাঠায়। খামার, সাইট ও গেটের জন্য আদর্শ:') + cards(top('solar', 3)) })],
  [/battery|wire.?free|wireless|ব্যাটারি|তারবিহীন/i, () => ({ html: L('Battery cameras need no wires at all. Charge every few months and mount anywhere:', 'ব্যাটারি ক্যামেরায় কোনো তার লাগে না। কয়েক মাস পরপর চার্জ দিন, যেকোনো জায়গায় লাগান:') + cards(top('battery', 3)) })],
  [/recommend|suggest|which camera|best camera|choose|help me|সাজেস্ট|কোন ক্যামেরা|পরামর্শ/i, () => ({ html: L('Happy to help! Where do you want to put the camera?', 'অবশ্যই! ক্যামেরাটি কোথায় লাগাতে চান?'), chips: WHERE() })],
  [/price|cost|cheap|budget|how much|দাম|খরচ|কত টাকা|বাজেট/i, () => {
    const cams = P.filter(p => !['kit', 'acc'].includes(p.cat)), min = Math.min(...cams.map(p => p.price)), cheapest = cams.slice().sort((a, b) => a.price - b.price).slice(0, 2);
    return { html: L(`Cameras start from <b>${money(min)}</b>. Bundle kits save more, and delivery is free over ${money(C.freeShippingOver)}. Lowest-priced today:`, `ক্যামেরার দাম শুরু <b>${money(min)}</b> থেকে। বান্ডেল কিটে আরও সাশ্রয়, আর ${money(C.freeShippingOver)}-এর বেশি অর্ডারে ডেলিভারি ফ্রি। আজকের সবচেয়ে কম দামের:`) + cards(cheapest) + btn('shop.html', L('See all products', 'সব পণ্য দেখুন')) };
  }],
  [/install|setup|set up|technician|ইনস্টল|লাগানো|সেটআপ|টেকনিশিয়ান/i, () => ({ html: L(`Our own technicians install for <b>${money(C.installPerCamera)} per camera</b>: mounting, memory card and phone app setup. Not sure what you need? The site survey is free.`, `আমাদের নিজস্ব টেকনিশিয়ান <b>প্রতি ক্যামেরা ${money(C.installPerCamera)}</b>-এ লাগিয়ে দেন: মাউন্টিং, মেমোরি কার্ড ও ফোন অ্যাপ সেটআপসহ। কী লাগবে নিশ্চিত নন? সাইট সার্ভে ফ্রি।`) + btn('support.html#install', L('Book installation', 'ইনস্টলেশন বুক করুন')) })],
  [/deliver|shipping|courier|how long|ডেলিভারি|কুরিয়ার|কতদিন/i, () => ({ html: L(`We deliver across Bangladesh with <b>cash on delivery</b>. Standard 2–4 days (৳120), express next day (৳250), or pick up from our office. Free standard delivery over ${money(C.freeShippingOver)}.`, `সারা বাংলাদেশে <b>ক্যাশ অন ডেলিভারি</b>তে পৌঁছে দিই। স্ট্যান্ডার্ড ২–৪ দিন (৳120), এক্সপ্রেস পরের দিন (৳250), অথবা অফিস থেকে নিয়ে যান। ${money(C.freeShippingOver)}-এর বেশি অর্ডারে স্ট্যান্ডার্ড ডেলিভারি ফ্রি।`), chips: [L('Payment methods', 'পেমেন্ট পদ্ধতি')] })],
  [/memory|sd card|storage|record|hard ?disk|hdd|মেমোরি|রেকর্ড|হার্ড ডিস্ক|স্টোরেজ/i, () => ({ html: L('Each camera records onto its own microSD card. For longer backup, add a hard disk. Our calculator picks the right card size:', 'প্রতিটি ক্যামেরা নিজের মাইক্রোএসডি কার্ডে রেকর্ড করে। দীর্ঘ ব্যাকআপের জন্য হার্ড ডিস্ক যোগ করুন। ক্যালকুলেটর সঠিক কার্ড বেছে দেবে:') + cards([byId('sd-card'), byId('hdd')].filter(Boolean)) + btn('index.html#storage', L('Recording calculator', 'রেকর্ডিং ক্যালকুলেটর')) })],
  [/pay|bkash|nagad|rocket|upay|card|cash|পেমেন্ট|বিকাশ|নগদ|রকেট|কার্ড/i, () => ({ html: L('You can pay with cash on delivery, mobile banking or card:', 'ক্যাশ অন ডেলিভারি, মোবাইল ব্যাংকিং বা কার্ডে পেমেন্ট করতে পারেন:') + `<div class="cb-pay">${[...C.wallets, ...C.cards].map(p => payLogo(p)).join('')}</div>` })],
  [/warrant|guarantee|repair|replace|broken|ওয়ারেন্টি|গ্যারান্টি|নষ্ট|মেরামত/i, () => ({ html: L(`Every camera has a <b>${C.warrantyMonths / 12 === 1 ? '1 year' : C.warrantyMonths + ' month'}</b> replacement warranty. Check yours or start a claim here:`, `প্রতিটি ক্যামেরায় <b>${C.warrantyMonths / 12 === 1 ? '১ বছরের' : C.warrantyMonths + ' মাসের'}</b> রিপ্লেসমেন্ট ওয়ারেন্টি আছে। এখানে দেখুন বা ক্লেইম করুন:`) + btn('support.html#warranty', L('Warranty check', 'ওয়ারেন্টি চেক')) })],
  [/track|order status|where is my order|ট্র্যাক|অর্ডার কোথায়/i, () => ({ html: L('Type your order number (it starts with FE-) and I\'ll look it up, or use the tracking page:', 'আপনার অর্ডার নম্বর লিখুন (FE- দিয়ে শুরু), আমি দেখে দিচ্ছি, অথবা ট্র্যাকিং পেজ ব্যবহার করুন:') + btn('support.html#track', L('Track order', 'অর্ডার ট্র্যাক করুন')) })],
  [/night|dark|\bir\b|রাত|অন্ধকার/i, () => ({ html: L('All our cameras see at night. Infrared gives clear black-and-white video in total darkness, and many models switch on spotlights for <b>colour night vision</b>. See the day/night demo on the home page.', 'আমাদের সব ক্যামেরা রাতে দেখতে পারে। ইনফ্রারেড একদম অন্ধকারেও পরিষ্কার সাদা-কালো ভিডিও দেয়, আর অনেক মডেল স্পটলাইট জ্বালিয়ে <b>রঙিন নাইট ভিশন</b> দেয়। হোম পেজে দিন/রাতের ডেমো দেখুন।') + btn('index.html#night', L('See day vs night', 'দিন বনাম রাত দেখুন')) })],
  [/human|agent|person|talk|call|whatsapp|মানুষ|কথা বল|কল/i, () => ({ html: L('Sure, our team is happy to help on WhatsApp or by phone:', 'অবশ্যই, আমাদের টিম হোয়াটসঅ্যাপ বা ফোনে সাহায্য করবে:') + wa() + btn(`tel:${C.phoneRaw}`, `${icon('phone')} ${esc(C.phone)}`) })]
  [/app|phone|mobile view|watch|cam720|অ্যাপ|মোবাইলে দেখ/i, () => ({ html: L('Watch live and recorded video on your phone with the free <b>Cam720</b> app, from anywhere. Our technician sets it up and you can share access with family.', 'ফ্রি <b>Cam720</b> অ্যাপে যেকোনো জায়গা থেকে লাইভ ও রেকর্ড করা ভিডিও দেখুন। আমাদের টেকনিশিয়ান সেটআপ করে দেন, পরিবারের সাথেও শেয়ার করতে পারবেন।') + btn('support.html#videos', L('Help videos', 'হেল্প ভিডিও')) })],
  [/discount|coupon|offer|promo|ছাড়|অফার|কুপন/i, () => ({ html: L('Use code <b>FALCON10</b> at checkout for 10% off your first order. Bundle kits are already discounted too.', 'প্রথম অর্ডারে ১০% ছাড়ের জন্য চেকআউটে <b>FALCON10</b> কোড ব্যবহার করুন। বান্ডেল কিটে আগে থেকেই ছাড় আছে।') + btn('index.html#kits', L('See kits', 'কিট দেখুন')) })],
  [/address|office|location|where are you|visit|contact|ঠিকানা|অফিস কোথায়|যোগাযোগ/i, () => ({ html: `<b>${esc(C.officeLabel)}</b><br>${C.address.map(esc).join('<br>')}<br>${esc(C.hours)} · <a href="tel:${C.phoneRaw}">${esc(C.phone)}</a>` + btn(C.mapUrl, L('Open in Maps', 'ম্যাপে খুলুন'), '', true) })],
];
function reply(text) {
  const model = P.find(p => text.toUpperCase().includes(p.model.toUpperCase()));
  if (model) return { html: L('Here it is:', 'এই যে:') + cards([model]) };
  for (const [re, fn] of INTENTS) { const m = text.match(re); if (m) return fn(m); }
  return { html: L('I\'m not sure about that one, but our team can answer right away. Or pick a topic:', 'এটি নিয়ে নিশ্চিত নই, তবে আমাদের টিম এখনই উত্তর দিতে পারবে। অথবা একটি বিষয় বেছে নিন:') + wa('Hello Falcon Eye, ' + text), chips: MAIN() };
}

/* ---------- UI ---------- */
const box = document.createElement('div');
box.className = 'cb'; box.id = 'chatbot'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', L('Falcon Assistant chat', 'Falcon অ্যাসিস্ট্যান্ট চ্যাট'));
box.innerHTML = `
  <div class="cb__head"><span class="cb__av"><img src="assets/brand/falcon-icon-white.png" alt=""></span>
    <span><b>Falcon Assistant</b><small><i></i>${L('Online · replies instantly', 'অনলাইন · সাথে সাথে উত্তর')}</small></span>
    <button class="cb__x" data-bot-close aria-label="${L('Close chat', 'চ্যাট বন্ধ করুন')}">${icon('x')}</button></div>
  <div class="cb__body" data-lenis-prevent aria-live="polite"></div>
  <div class="cb__chips"></div>
  <form class="cb__form"><input placeholder="${L('Type your question…', 'আপনার প্রশ্ন লিখুন…')}" aria-label="${L('Message', 'মেসেজ')}" autocomplete="off" maxlength="300"><button aria-label="${L('Send', 'পাঠান')}">${icon('arrow')}</button></form>
  <p class="cb__fine">${L('Automated assistant (demo). For orders and complex questions, our team replies on WhatsApp.', 'স্বয়ংক্রিয় অ্যাসিস্ট্যান্ট (ডেমো)। অর্ডার ও জটিল প্রশ্নে আমাদের টিম হোয়াটসঅ্যাপে উত্তর দেয়।')}</p>`;
document.body.append(box);
const body = $('.cb__body', box), chipsEl = $('.cb__chips', box), input = $('input', box);

const scrollEnd = () => { body.scrollTop = body.scrollHeight; };
function addMsg(from, html, keep = true) {
  const m = document.createElement('div'); m.className = 'cb-msg cb-msg--' + from; m.innerHTML = html;
  body.append(m); scrollEnd();
  m.querySelectorAll('img').forEach(i => i.addEventListener('load', scrollEnd, { once: true }));
  if (keep) { hist.push({ from, html }); save(); }
}
function setChips(list = []) { chipsEl.innerHTML = list.map(c => `<button type="button">${esc(c)}</button>`).join(''); }
let busy = false;
function ask(text) {
  text = text.trim(); if (!text || busy) return;
  busy = true; addMsg('me', esc(text)); setChips();
  const typing = document.createElement('div'); typing.className = 'cb-msg cb-msg--bot cb-typing'; typing.innerHTML = '<i></i><i></i><i></i>';
  body.append(typing); scrollEnd();
  const r = reply(text);
  setTimeout(() => { typing.remove(); addMsg('bot', r.html); setChips(r.chips || []); busy = false; }, 650 + Math.min(900, r.html.length * 2));
}

/* the conversation starts with a greeting already in place */
if (!hist.length) {
  hist = [
    { from: 'bot', html: L('Hi! 👋 I\'m <b>Falcon Assistant</b>. I can help you choose a camera, check prices, book installation or track an order.', 'হাই! 👋 আমি <b>Falcon অ্যাসিস্ট্যান্ট</b>। ক্যামেরা বাছাই, দাম জানা, ইনস্টলেশন বুকিং বা অর্ডার ট্র্যাক করতে সাহায্য করতে পারি।') },
    { from: 'bot', html: L('What are you looking for today?', 'আজ কী খুঁজছেন?') }
  ];
  save();
}
hist.forEach(m => addMsg(m.from, m.html, false));
setChips(MAIN());

chipsEl.addEventListener('click', e => { const b = e.target.closest('button'); if (b) ask(b.textContent); });
$('.cb__form', box).addEventListener('submit', e => { e.preventDefault(); ask(input.value); input.value = ''; });
box.addEventListener('click', e => { if (e.target.closest('[data-bot-close]')) api.close(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && box.classList.contains('is-open')) api.close(); });

const api = {
  open() { box.classList.add('is-open'); document.body.classList.add('cb-open'); $('#botFab')?.setAttribute('aria-expanded', 'true'); setTimeout(() => { scrollEnd(); if (matchMedia('(pointer:fine)').matches) input.focus(); }, 50); },
  close() { box.classList.remove('is-open'); document.body.classList.remove('cb-open'); $('#botFab')?.setAttribute('aria-expanded', 'false'); },
  toggle() { box.classList.contains('is-open') ? api.close() : api.open(); }
};
window.FEBot = api;
})();
