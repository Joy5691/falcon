/* =========================================================
   FALCON EYE — STORE DATA
   Everything editable lives here: contact info, currency,
   partners, categories and products.
   Specs come from the manufacturer's product pages.
   PRICES, ratings, review counts and stock are SAMPLE values:
   replace them with real numbers before launch.
   ========================================================= */

window.CONFIG = {
  brand: 'Falcon Eye',
  currency: '৳',
  currencyCode: 'BDT',
  locale: 'en-IN',                 // 1,23,456 style grouping (used in Bangladesh too)
  phone: '+880 1935-559999',       // shown on the site
  phoneRaw: '+8801935559999',      // used for tel: links
  whatsapp: '8801935559999',       // digits only, used for wa.me links
  imo: '+880 1935-559999',
  wechat: 'LITON1974',
  email: 'samsul.liton@gmail.com',
  email2: 'shamsulalamliton@yahoo.com',
  officeLabel: 'Corporate Office',
  address: ['Suite-8/A, 7th Floor, Noakhali Tower', '55/B Purana Paltan, Dhaka-1000'],
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Noakhali+Tower+55%2FB+Purana+Paltan+Dhaka+1000',
  /* live map on the Contact section (Google Maps, no API key needed). mapQuery is what the pin points at:
     an address, a place name, or exact coordinates like '23.7339,90.4137' */
  mapQuery: 'Noakhali Tower, 55/B Purana Paltan, Dhaka 1000',
  mapZoom: 17,
  hours: 'Sat–Thu, 10am–8pm',      // SAMPLE: confirm office hours
  freeShippingOver: 5000,
  installPerCamera: 650,           // SAMPLE: installation price per camera
  coupons: { FALCON10: 0.10, SECURE5: 0.05 },
  musicSrc: 'assets/audio/ambient.m4a',  // background music (3-minute seamless loop cut from the client's track)
  messenger: 'https://m.me/YOUR-FACEBOOK-PAGE',   // SAMPLE: put the Facebook page's m.me link here
  facebook: '',                    // Facebook page URL for the footer icon
  youtube: '',                     // YouTube channel URL for the footer icon
  warrantyMonths: 12,              // SAMPLE: confirm warranty period
  orderApi: '',                    // optional: URL that returns order status JSON (see support.js)
  /* Help videos on the Support page: paste the YouTube video ID (the part after watch?v=) */
  helpVideos: [
    { title: 'Set up the Cam720 app', length: '3 min', youtube: '' },
    { title: 'Watch live view and recordings', length: '2 min', youtube: '' },
    { title: 'Share camera access with family', length: '1 min', youtube: '' },
    { title: 'Insert and format a microSD card', length: '2 min', youtube: '' },
    { title: 'Set up a 4G SIM camera', length: '3 min', youtube: '' },
    { title: 'Install a solar camera', length: '4 min', youtube: '' }
  ],
  /* Installation gallery on the home page ("Our work").
     Put real job photos in assets/images/site/ with these names (4:3, 1200 px wide).
     Until a photo exists, the camera's product image (fb) is shown instead.
     Replace the titles with real jobs, e.g. 'Pharmacy, Mirpur 10'. */
  projects: [
    { img: 'work-1.webp', title: 'Home security', detail: 'Indoor pan-tilt + outdoor dual-lens', fb: 'w11c-u' },
    { img: 'work-2.webp', title: 'Shop & retail', detail: 'Counter and entrance cover', fb: 'c9ts-u' },
    { img: 'work-3.webp', title: 'Farm & remote site', detail: 'Solar 4G, no electricity needed', fb: 'xw1-aeu' },
    { img: 'work-4.webp', title: 'Office', detail: 'Reception, corridors and parking', fb: 'w3-u' },
    { img: 'work-5.webp', title: 'Warehouse', detail: 'Wide-angle cover for loading bays', fb: 'g4w21-u' }
  ],
  /* Customer reviews: add REAL reviews only (with the customer's permission). Example:
     { name: 'Rahim U.', place: 'Dhanmondi, Dhaka', product: 'Home kit', stars: 5, text: 'Installed in one day…', photo: 'review-1.webp' } */
  reviews: [],
  /* bKash / Nagad / Rocket: connect a payment gateway (e.g. SSLCommerz, bKash PGW) in checkout.js placeOrder() */
  /* logos live in assets/brand/pay/ (cut from _originals/brand/pay system logo.jpg) */
  wallets: [
    { id: 'bkash', name: 'bKash', color: '#E2136E' },
    { id: 'nagad', name: 'Nagad', color: '#EC1C24' },
    { id: 'rocket', name: 'Rocket', color: '#8C3494' },
    { id: 'upay', name: 'Upay', color: '#FFC600' }
  ],
  cards: [
    { id: 'visa', name: 'Visa' },
    { id: 'mastercard', name: 'Mastercard' },
    { id: 'amex', name: 'American Express' }
  ]
};

/* Image path helper. Product photos: assets/images/products/<id>-1.webp (-2, -3, -4 for extra angles).
   Transparent cut-outs (used as stand-ins on dark or circular frames until the lifestyle photos arrive):
   assets/images/cutouts/<id>.webp. Only xw1-aeu and g4q3-u exist.
   Speed: every product photo also needs a 480 px copy in assets/images/products/sm/ (same file name).
   Cards and lists load that small copy; the big one is only used on the product page. */
window.IMG = {
  product: (id, n = 1) => `assets/images/products/${id}-${n}.webp`,
  cutout: (id) => `assets/images/cutouts/${id}.webp`,
  site: (name) => `assets/images/site/${name}`,
  /* Website photos you have added to assets/images/site/. Until a name is listed here, the site shows its
     stand-in picture straight away (no wasted request). Example: ['work-1.webp', 'work-2.webp', 'solar-farm.webp'] */
  siteReady: []
};

/* Product partners. Shown by LOGO everywhere on the site (never as text in specs).
   color = the partner's own brand colour, used for its badges and panels. */
window.PARTNERS = {
  lenovo: { name: 'Lenovo', logo: 'assets/brand/partners/lenovo.svg', logoDark: 'assets/brand/partners/lenovo.svg', color: '#E2231A', ink: '#111111', boxed: true },
  tcl:    { name: 'TCL',    logo: 'assets/brand/partners/tcl.png',    logoDark: 'assets/brand/partners/tcl-white.png', color: '#E60012', ink: '#1A1A1A', boxed: false }
};

window.CATEGORIES = [
  { id: 'indoor',  name: 'Indoor Cameras',    short: 'Indoor',   icon: 'dome',    hero: 'c9ts-u',  blurb: 'Pan-tilt and mini cameras for rooms, shops and offices' },
  { id: 'outdoor', name: 'Outdoor Wi-Fi PTZ', short: 'Outdoor',  icon: 'ptz',     hero: 'w11c-u',  blurb: 'Dual and triple-lens weatherproof cameras with tracking' },
  { id: 'solar',   name: 'Solar & 4G',        short: 'Solar 4G', icon: 'solar',   hero: 'xw1-aeu', blurb: 'No electricity, no Wi-Fi: runs on the sun and a SIM card' },
  { id: 'battery', name: 'Battery Wire-free', short: 'Battery',  icon: 'battery', hero: 's7-u',    blurb: 'Rechargeable cameras you can mount anywhere' },
  { id: 'kit',     name: 'Bundle Kits',       short: 'Kits',     icon: 'kit',     hero: 'kit-home',blurb: 'Matched camera sets at a bundle price' },
  { id: 'acc',     name: 'Memory & Storage',  short: 'Memory',   icon: 'hdd',     hero: null,      blurb: 'microSD cards and hard disks for recording' }
];

/* Shared spec text */
const APP = 'Cam720 app (Android / iPhone)';
const BOX_PLUG = ['Camera', 'Power adapter', 'USB-C cable', 'Screw pack', 'User manual'];

window.PRODUCTS = [
  /* ---------------- INDOOR ---------------- */
  {
    id: 'c9ts-u', model: 'C9TS-U', name: 'Smart Pan-Tilt Indoor Camera', brand: 'tcl', cat: 'indoor',
    price: 2950, oldPrice: 3500, rating: 4.8, reviews: 286, badge: 'Best Seller',
    res: 3, lenses: 1, ir: 6, night: 'dual', conn: 'wifi', power: 'adapter', env: 'indoor', pan: '355° / 45°',
    features: ['Auto tracking', 'Human detection', 'Dual-band Wi-Fi', 'Two-way talk'],
    short: 'Turns to follow movement around the room and alerts you when a person is detected. Desk or ceiling mount.',
    highlights: ['355° pan and 45° tilt, desk or ceiling', 'Human detection with auto tracking', 'Dual-band Wi-Fi (2.4 / 5 GHz)', 'Color night vision: 8 IR + 2 white LEDs'],
    specs: { 'Resolution': '2304 × 1296 (3MP)', 'Image sensor': '1/3" CMOS', 'Pan / tilt': '355° / 45°', 'Night vision': 'IR (8 × 850 nm) + 2 white lights, 0–6 m', 'Compression': 'H.264', 'Smart detection': 'Motion, human, auto tracking', 'Audio': 'Two-way (built-in mic & speaker)', 'Storage': 'microSD 8–256 GB, cloud', 'Network': '2.4 / 5 GHz Wi-Fi, Bluetooth pairing', 'Compatibility': 'ONVIF, Alexa', 'Power': '5V / 1.5A, USB-C', 'Size / weight': '77 × 77 × 120 mm · 365 g', 'Operating temp.': '-20°C to 55°C', 'App': APP },
    inBox: ['Camera', 'Power adapter', 'USB-C cable', 'Ceiling bracket', 'Screw pack', 'User manual'], variants: {}, stock: 42
  },
  {
    id: 'a2r-u', model: 'A2R-U', name: 'Pan-Tilt Rotor Camera 3MP', brand: 'tcl', cat: 'indoor',
    price: 2450, oldPrice: 2900, rating: 4.6, reviews: 198, badge: null,
    res: 3, lenses: 1, night: 'dual', conn: 'wifi', power: 'adapter', env: 'indoor', pan: '355° / 90°',
    features: ['355° pan', 'Motion tracking', 'Two-way talk', 'Siren alarm'],
    short: 'Covers a whole room from one spot. Follows movement, talks back and sounds a siren when needed.',
    highlights: ['3MP (2304 × 1296) clear video', '355° pan and 90° tilt', 'Automatic motion tracking', 'Two-way talk and siren alarm'],
    specs: { 'Resolution': '2304 × 1296 (3MP)', 'Image sensor': '1/4.5" CMOS', 'Pan / tilt': '355° / 90°', 'Night vision': 'IR + white-light color night vision', 'Compression': 'H.264', 'Smart detection': 'Motion, sound, auto tracking', 'Audio': 'Two-way, custom alert voice', 'Storage': 'microSD card, cloud', 'Network': '2.4 GHz Wi-Fi, Bluetooth pairing', 'Compatibility': 'ONVIF, Alexa', 'Power': '5V / 1.5A, USB-C', 'Size / weight': '115 × 93 × 70 mm · 198 g', 'Operating temp.': '-20°C to 55°C', 'App': APP },
    inBox: BOX_PLUG, variants: {}, stock: 55
  },
  {
    id: 'a6m-u', model: 'A6M-U', name: 'Mini Cube Camera 3MP', brand: 'tcl', cat: 'indoor',
    price: 1850, oldPrice: 2200, rating: 4.5, reviews: 164, badge: 'Budget Pick',
    res: 3, lenses: 1, night: 'color', conn: 'wifi', power: 'adapter', env: 'both', pan: null,
    features: ['Color night', 'Two-way talk', 'Detection zones', 'Weatherproof'],
    short: 'Small, simple and affordable. Watch the shop counter, baby room or front door from your phone.',
    highlights: ['3MP 2K video', 'Full-color night vision', 'Two-way audio', 'Motion alerts with detection zones'],
    specs: { 'Resolution': '2304 × 1296 (3MP)', 'Image sensor': '1/4.5" CMOS', 'Night vision': 'Full-color night vision', 'Compression': 'H.264', 'Smart detection': 'Motion, sound, detection zones', 'Audio': 'Two-way, custom alarm sound', 'Storage': 'microSD card, cloud', 'Network': '2.4 GHz Wi-Fi, Bluetooth pairing', 'Compatibility': 'ONVIF, Alexa', 'Weatherproof': 'Yes', 'Power': '5V / 1.5A, USB-C', 'Size / weight': '55 × 35 × 103 mm · 198 g', 'Operating temp.': '-10°C to 55°C', 'App': APP },
    inBox: BOX_PLUG, variants: {}, stock: 70
  },
  {
    id: 'a7m-u', model: 'A7M-U', name: 'No-Drill Window Camera', brand: 'tcl', cat: 'indoor',
    price: 2350, oldPrice: 2750, rating: 4.6, reviews: 92, badge: 'No Drilling',
    res: 3, lenses: 1, ir: 6, night: 'dual', conn: 'wifi', power: 'adapter', env: 'indoor', pan: null,
    features: ['No drilling', 'Dual-band Wi-Fi', 'Spotlight & siren', 'Two-way talk'],
    short: 'Sticks to glass or a window frame and watches outside. Ideal for flats and rented homes.',
    highlights: ['Mounts on glass with tape or magnetic base', 'Dual-band 2.4 / 5 GHz Wi-Fi', 'Spotlight, siren and instant alerts', 'Color night vision up to 6 m'],
    specs: { 'Resolution': '2304 × 1296 (3MP)', 'Image sensor': '1/3" CMOS', 'Night vision': 'IR + color with spotlight, 0–6 m', 'Compression': 'H.264', 'Smart detection': 'Motion, advanced motion, sound', 'Audio': 'Two-way', 'Mounting': 'Fixed, no-drill (tape / magnetic)', 'Storage': 'microSD card, cloud', 'Network': '2.4 / 5 GHz Wi-Fi, Bluetooth pairing', 'Compatibility': 'ONVIF, Alexa', 'Power': '5V / 1.5A, USB-C', 'Operating temp.': '-20°C to 55°C', 'App': APP },
    inBox: ['Camera', 'Power adapter', 'USB-C cable', 'Bracket', 'EVA foam pad', 'Screw pack', 'User manual'], variants: {}, stock: 30
  },
  {
    id: 'w8-u', model: 'W8-U', name: 'Dual-Lens Pan-Tilt Camera', brand: 'tcl', cat: 'indoor',
    price: 3650, oldPrice: 4200, rating: 4.7, reviews: 77, badge: 'Dual Lens',
    res: 3, lenses: 2, night: 'dual', conn: 'wifi', power: 'adapter', env: 'both', pan: '355° / 90°',
    features: ['Two lenses', 'Human detection', 'Auto tracking', 'Dual-band Wi-Fi'],
    short: 'Two cameras in one body: a fixed wide view plus a moving view that follows people.',
    highlights: ['Two lenses: fixed view + pan-tilt view', '355° pan and 90° tilt', 'Human detection and auto tracking', 'Dual-band Wi-Fi, weatherproof'],
    specs: { 'Resolution': '3MP per lens', 'Lenses': '2 (fixed + pan-tilt)', 'Pan / tilt': '355° / 90°', 'Night vision': 'IR + color night vision', 'Compression': 'H.265', 'Smart detection': 'Motion, human, auto tracking', 'Audio': 'Two-way', 'Storage': 'microSD 8–256 GB, cloud', 'Network': '2.4 / 5 GHz Wi-Fi', 'Weatherproof': 'Yes', 'Power': '5V / 1.5A', 'Size / weight': '123 × 87 × 87 mm · 489 g', 'App': APP },
    inBox: BOX_PLUG, variants: {}, stock: 24
  },

  /* ---------------- OUTDOOR WI-FI ---------------- */
  {
    id: 'w3-u', model: 'W3-U', name: 'Outdoor Dual-Lens PTZ Camera', brand: 'tcl', cat: 'outdoor',
    price: 3750, oldPrice: 4400, rating: 4.8, reviews: 241, badge: 'Popular',
    res: 3, lenses: 2, ir: 20, night: 'dual', conn: 'wifi', power: 'adapter', env: 'outdoor', pan: '330° / 90°',
    features: ['Two live views', 'Auto tracking', 'Color night 20 m', 'Dual-band Wi-Fi'],
    short: 'Watches the gate and the yard at the same time. One fixed lens, one that turns and follows.',
    highlights: ['Two lenses, two live views', '330° pan and 90° tilt', 'Color night vision up to 20 m', 'Dual-band Wi-Fi, weatherproof'],
    specs: { 'Resolution': '2304 × 1296 (3MP) per lens', 'Lenses': '2 (fixed + pan-tilt)', 'Pan / tilt': '330° / 90°', 'Night vision': 'IR + color, 0–20 m', 'Compression': 'H.264', 'Smart detection': 'Motion, auto tracking', 'Audio': 'Two-way', 'Storage': 'microSD card, cloud', 'Network': '2.4 / 5 GHz Wi-Fi', 'Weatherproof': 'Yes', 'Power': '5V / 1.5A', 'Size': '153 × 134 × 98 mm', 'App': APP },
    inBox: ['Camera', 'Power adapter', 'Wall bracket', 'Waterproof kit', 'Screw pack', 'User manual'], variants: {}, stock: 48
  },
  {
    id: 'w3-u-dg', model: 'W3-U DG', name: 'Dual-Lens PTZ with Strobe Alarm', brand: 'lenovo', cat: 'outdoor',
    price: 4350, oldPrice: 4990, rating: 4.8, reviews: 63, badge: 'Strobe Alarm',
    res: 3, lenses: 2, ir: 20, night: 'dual', conn: 'wifi', lan: true, power: 'adapter', env: 'outdoor', pan: '330° / 90°',
    features: ['Red-blue strobe', 'Dual lens', '5× zoom', 'Wi-Fi + Ethernet'],
    short: 'Flashing red and blue lights and an audio alarm scare intruders away. Connect by Wi-Fi or cable.',
    highlights: ['Dual lens, 3MP each', 'Red and blue strobe alarm', '330° pan, 90° tilt, 5× zoom', 'Wi-Fi or Ethernet (RJ45) cable'],
    specs: { 'Resolution': '3MP per lens', 'Lenses': '2 (fixed + pan-tilt)', 'Pan / tilt': '330° / 90°', 'Zoom': '5× digital', 'Night vision': 'IR + color, 0–20 m', 'Deterrence': 'Red-blue strobe light + audio alarm', 'Compression': 'H.264', 'Smart detection': 'Motion, auto tracking', 'Alerts': 'App push notifications, audio alarm', 'Storage': 'microSD 8–256 GB (replaceable), cloud', 'Network': '2.4 GHz Wi-Fi + Ethernet (RJ45)', 'Size': '153 × 134 × 98 mm', 'App': APP },
    inBox: ['Camera', 'Power adapter', 'Wall bracket', 'Waterproof kit', 'Screw pack', 'User manual'], variants: {}, stock: 18
  },
  {
    id: 'q3r-u', model: 'Q3R-U', name: 'Outdoor PTZ Dome Camera', brand: 'tcl', cat: 'outdoor',
    price: 2650, oldPrice: 3100, rating: 4.5, reviews: 118, badge: null,
    res: 2, lenses: 1, ir: 6, night: 'dual', conn: 'wifi', power: 'adapter', env: 'outdoor', pan: '355° / 90°',
    features: ['355° pan', 'Auto tracking', 'Color night', 'Weatherproof'],
    short: 'An affordable outdoor camera that turns to follow movement across the yard or entrance.',
    highlights: ['355° pan and 90° tilt', 'Auto tracking of movement', 'Color night vision', 'Weatherproof, two-way talk'],
    specs: { 'Resolution': '1920 × 1080', 'Pan / tilt': '355° / 90°', 'Night vision': 'IR + color, 0–6 m', 'Compression': 'H.264', 'Smart detection': 'Motion, auto tracking', 'Audio': 'Two-way', 'Storage': 'microSD card, cloud', 'Network': '2.4 GHz Wi-Fi', 'Weatherproof': 'Yes', 'Power': '5V / 1.5A', 'App': APP },
    inBox: ['Camera', 'Power adapter', 'Wall bracket', 'Screw pack', 'User manual'], variants: {}, stock: 36
  },
  {
    id: 'w10z-u', model: 'W10Z-U', name: 'Dual-Lens 10× Zoom PTZ Camera', brand: 'tcl', cat: 'outdoor',
    price: 5650, oldPrice: 6500, rating: 4.8, reviews: 54, badge: '10× Zoom',
    res: 3, lenses: 2, ir: 20, night: 'dual', conn: 'wifi', power: 'adapter', env: 'outdoor', pan: '330° / 90°', zoom: 10,
    features: ['10× optical zoom', 'Dual lens', 'Auto tracking', 'Color night 20 m'],
    short: 'Zoom in 10× to read faces and plates far away, while the second lens keeps the wide view.',
    highlights: ['10× optical zoom', 'Dual lens: wide view + zoom view', '330° pan, 90° tilt with tracking', 'Color night vision up to 20 m'],
    specs: { 'Resolution': '2304 × 1296 (3MP)', 'Lenses': '2 (wide + zoom)', 'Zoom': '10× optical', 'Pan / tilt': '330° / 90°', 'Night vision': 'IR + color, 0–20 m', 'Compression': 'H.264', 'Smart detection': 'Motion, auto tracking', 'Storage': 'microSD 8–256 GB, cloud', 'Network': '2.4 GHz Wi-Fi', 'Weatherproof': 'Yes', 'Power': '5V / 1.5A', 'Size / weight': '230 × 170 × 110 mm · 623 g', 'App': APP },
    inBox: ['Camera', 'Power adapter', 'Wall bracket', 'Waterproof kit', 'Screw pack', 'User manual'], variants: {}, stock: 15
  },
  {
    id: 'w14-u', model: 'W14-U', name: 'Triple-Lens Outdoor PTZ Camera', brand: 'tcl', cat: 'outdoor',
    price: 5250, oldPrice: 5990, rating: 4.7, reviews: 71, badge: 'Triple Lens',
    res: 2, lenses: 3, ir: 20, night: 'dual', conn: 'wifi', power: 'adapter', env: 'outdoor', pan: '355° / 90°',
    features: ['Three lenses', 'Human detection', 'Auto tracking', 'Dual-band Wi-Fi'],
    short: 'Three lenses show three areas at once, so one camera covers what usually needs two or three.',
    highlights: ['Three lenses, three views at once', '355° pan and 90° tilt', 'Human detection and auto tracking', 'Dual-band Wi-Fi, color night 20 m'],
    specs: { 'Resolution': '1920 × 1080 / 2960 × 1665', 'Lenses': '3', 'Pan / tilt': '355° / 90°', 'Night vision': 'IR + color, 0–20 m', 'Compression': 'H.265', 'Smart detection': 'Motion, human, auto tracking', 'Storage': 'microSD 8–256 GB, cloud', 'Network': '2.4 / 5 GHz Wi-Fi', 'Weatherproof': 'Yes', 'Power': '5V', 'App': APP },
    inBox: ['Camera', 'Power adapter', 'Wall bracket', 'Waterproof kit', 'Screw pack', 'User manual'], variants: {}, stock: 22
  },
  {
    id: 'w11c-u', model: 'W11C-U', name: 'Wi-Fi + 4G Dual-Lens Camera', brand: 'tcl', cat: 'outdoor',
    price: 6450, oldPrice: 7300, rating: 4.7, reviews: 48, badge: 'Wi-Fi + 4G',
    res: 3, lenses: 2, lens: 3.6, fov: 86, ir: 20, night: 'dual', conn: 'wifi4g', power: 'adapter', env: 'outdoor', pan: 'Pan-tilt tracking',
    features: ['Wi-Fi or 4G SIM', 'Dual 3MP', 'Auto tracking', 'Color night 20 m'],
    short: 'Use Wi-Fi where you have it, or a 4G SIM where you don\'t. Two 3MP lenses with tracking.',
    highlights: ['Works on Wi-Fi or a 4G SIM', 'Dual 3MP lenses', 'Pan-tilt auto tracking', 'Color night vision up to 20 m'],
    specs: { 'Resolution': '3MP + 3MP', 'Lens': '3.6 mm', 'Night vision': 'IR + color, 0–20 m', 'Compression': 'H.264+ / H.265', 'Smart detection': 'Motion, human, sound, pan-tilt tracking', 'Alerts': 'App push notifications, buzzer alarm', 'Storage': 'microSD 8–256 GB', 'Network': 'Wi-Fi / 4G SIM', 'Weatherproof': 'Yes', 'Size': '140 × 180 × 240 mm', 'App': APP },
    inBox: ['Camera', 'Power adapter', 'Wall bracket', 'Antennas', 'Screw pack', 'User manual'], variants: {}, stock: 16
  },
  {
    id: 'w19c-u', model: 'W19C-U', name: 'Wi-Fi + 4G Triple-Lens Camera', brand: 'tcl', cat: 'outdoor',
    price: 7650, oldPrice: 8600, rating: 4.8, reviews: 39, badge: 'Triple Lens',
    res: 3, lenses: 3, lens: 6, fov: 54, ir: 20, night: 'dual', conn: 'wifi4g', power: 'adapter', env: 'outdoor', pan: 'Pan-tilt tracking',
    features: ['Three 3MP lenses', 'Wi-Fi or 4G', 'Human detection', 'Color night 20 m'],
    short: 'Three 3MP cameras in one housing for wide compounds, gates and parking. Wi-Fi or 4G SIM.',
    highlights: ['Three 3MP lenses for wide coverage', 'Wi-Fi or 4G SIM connection', 'Human detection and auto tracking', 'Color night vision up to 20 m'],
    specs: { 'Resolution': '3MP + 3MP + 3MP (2304 × 1296)', 'Lens': '6 mm', 'Zoom': '5× digital', 'Night vision': 'IR + color, 0–20 m', 'Compression': 'H.265', 'Smart detection': 'Motion, human, auto tracking', 'Alerts': 'App push notifications, buzzer alarm', 'Storage': 'microSD 8–256 GB', 'Network': 'Wi-Fi / 4G SIM', 'Weatherproof': 'Yes', 'Power': '12V adapter', 'Size': '307 × 103 × 280 mm', 'App': APP },
    inBox: ['Camera', '12V power adapter', 'Wall bracket', 'Antennas', 'Screw pack', 'User manual'], variants: {}, stock: 12
  },

  /* ---------------- SOLAR & 4G ---------------- */
  {
    id: 'xw1-aeu', model: 'XW1-AEU', name: '5MP 4G Solar PTZ Camera', brand: 'lenovo', cat: 'solar',
    price: 13900, oldPrice: 15500, rating: 4.9, reviews: 44, badge: '5MP',
    res: 5, lenses: 1, lens: 4, fov: 93, ir: 20, night: 'dual', conn: '4g', power: 'solar', env: 'outdoor', pan: '355° / 90°',
    features: ['5MP', '7W solar', '12000 mAh', 'AI detection'],
    short: 'Our sharpest solar camera. 5MP video over 4G, powered by a 7W panel and a 12000 mAh battery.',
    highlights: ['5MP (2960 × 1665) sharp video', '7W solar panel + 12000 mAh battery', '4G SIM, 355° pan and 90° tilt', 'Detects people, vehicles and pets'],
    specs: { 'Resolution': '5MP · 2960 × 1665', 'Image sensor': '1/3" CMOS', 'Lens': '4 mm · 93° diagonal', 'Zoom': '5× digital', 'Pan / tilt': '355° / 90°', 'Min. illumination': 'Color 0.01 Lux, B/W 0.001 Lux @ F1.2', 'Night vision': 'IR + color (4 dual-colour LEDs): people 20 m, faces 5 m', 'Compression': 'H.265 dual stream', 'Audio': 'Two-way, 2W speaker (100 dB)', 'Smart detection': 'Motion, human, vehicle, pet, sound, auto tracking, zones', 'Alerts': 'App push notifications, siren', 'Storage': 'microSD 8–256 GB', 'Network': '4G SIM', 'Power': '7W solar panel, 12000 mAh battery', 'Size': '140 × 160 × 290 mm', 'App': APP },
    inBox: ['Camera with battery', '7W solar panel', 'Bracket', 'Charging cable', 'Screw pack', 'User manual'], variants: {}, stock: 10
  },
  {
    id: 'g4q3-u', model: 'G4Q3-U', name: '4G Solar PTZ Dome Camera', brand: 'tcl', cat: 'solar',
    price: 6950, oldPrice: 7900, rating: 4.8, reviews: 132, badge: 'Save Power',
    res: 3, lenses: 1, ir: 20, night: 'dual', conn: '4g', power: 'solar', env: 'outdoor', pan: '355° / 90°',
    features: ['Solar powered', '4G SIM', '9000 mAh', 'Human detection'],
    short: 'For farms, plots and sites with no electricity or Wi-Fi. Charges from the sun, connects by 4G.',
    highlights: ['Solar panel + 9000 mAh battery', 'Works on a 4G SIM, no Wi-Fi needed', '355° pan and 90° tilt', 'Human detection and tracking'],
    specs: { 'Resolution': '2304 × 1296 (3MP)', 'Image sensor': '1/3" CMOS', 'Pan / tilt': '355° / 90°', 'Night vision': 'IR + color, up to 20 m', 'Compression': 'H.264', 'Smart detection': 'Motion, human, auto tracking', 'Audio': 'Two-way', 'Storage': 'microSD 8–256 GB', 'Network': '4G SIM', 'Battery': '2 × 21700 cells, 9000 mAh', 'Charging': 'Solar panel or USB-C', 'Weatherproof': 'Yes', 'Operating temp.': '-10°C to 55°C', 'App': APP },
    inBox: ['Camera with battery', 'Solar panel', 'Charging cable', 'Screw pack', 'Warning sticker', 'User manual'], variants: {}, stock: 26
  },
  {
    id: 's3-u', model: 'S3-U', name: 'Solar Dual-Lens Wi-Fi Camera', brand: 'tcl', cat: 'solar',
    price: 6750, oldPrice: 7600, rating: 4.7, reviews: 58, badge: null,
    res: 3, lenses: 2, ir: 20, night: 'dual', conn: 'wifi', power: 'solar', env: 'outdoor', pan: '330° / 90°',
    features: ['Solar powered', 'Dual lens', 'Human detection', 'Color night 20 m'],
    short: 'No power cable needed: a solar panel keeps the 9000 mAh battery charged. Connects to your Wi-Fi.',
    highlights: ['Solar powered, 9000 mAh battery', 'Dual lens with 330° pan', 'Human detection and tracking', 'Color night vision up to 20 m'],
    specs: { 'Resolution': '2304 × 1296 (3MP)', 'Lenses': '2', 'Pan / tilt': '330° / 90°', 'Night vision': 'IR + color, 0–20 m', 'Compression': 'H.264', 'Smart detection': 'Motion, human, auto tracking', 'Storage': 'microSD 8–256 GB, cloud', 'Network': '2.4 GHz Wi-Fi', 'Battery': '9000 mAh', 'Charging': 'Solar panel', 'Size': '153 × 134 × 98 mm', 'App': APP },
    inBox: ['Camera with battery', 'Solar panel', 'Bracket', 'Charging cable', 'Screw pack', 'User manual'], variants: {}, stock: 20
  },
  {
    id: 'g4s4-u-aeu', model: 'G4S4-U AEU', name: '4G Solar AOV Dual-Lens Camera', brand: 'tcl', cat: 'solar',
    price: 10900, oldPrice: 12500, rating: 4.8, reviews: 27, badge: 'AOV 24/7',
    res: 3, lenses: 2, lens: 3.6, fov: 86, ir: 20, night: 'dual', conn: '4g', power: 'solar', env: 'outdoor', pan: 'Pan-tilt tracking',
    features: ['AOV always-on', 'Dual lens', '4G + solar', '22 night LEDs'],
    short: 'AOV (always-on video) records around the clock at low power. Two lenses, 4G SIM and solar panel.',
    highlights: ['Dual 3MP lenses: fixed + pan-tilt', 'AOV always-on low-power recording', '4G SIM and solar power', 'Color night vision up to 20 m, 22 LEDs'],
    specs: { 'Resolution': '3MP + 3MP (2304 × 1296)', 'Lenses': '3.6 mm + 3.6 mm', 'Zoom': '5× digital', 'Min. illumination': 'Color 0.01 Lux, B/W 0.001 Lux @ F1.2', 'Night vision': 'IR + color, 0–20 m, 22 LEDs', 'Compression': 'H.264+ / H.265', 'Audio': 'Two-way, 2W speaker (100 dB)', 'Smart detection': 'Motion, human, sound, pan-tilt tracking', 'Monitoring': 'AOV, dual-picture view, multi-user', 'Storage': 'microSD 8–256 GB', 'Network': '4G SIM', 'Protocols': 'RTSP / FTP / HTTP / DHCP / DDNS / NTP / UPnP', 'Battery': '6 × 2000 mAh 18650 cells', 'Weatherproof': 'Yes', 'Size': '140 × 180 × 240 mm', 'App': APP },
    inBox: ['Camera with battery', 'Solar panel', 'Bracket', 'Charging cable', 'Screw pack', 'User manual'], variants: {}, stock: 9
  },
  {
    id: 'g4w19c-u', model: 'G4W19C-U', name: '4G Solar Triple-Lens Camera', brand: 'tcl', cat: 'solar',
    price: 12900, oldPrice: 14500, rating: 4.8, reviews: 21, badge: 'Triple Lens',
    res: 3, lenses: 3, lens: 4, fov: 90, ir: 20, night: 'dual', conn: '4g', power: 'solar', env: 'outdoor', pan: 'Pan-tilt tracking',
    features: ['Three lenses', '4G + solar', 'Auto tracking', 'Color night 20 m'],
    short: 'Three 3MP views from one solar camera. Covers large land, gates and construction sites over 4G.',
    highlights: ['Three 3MP lenses, three views', '4G SIM and solar, no wiring', 'Pan-tilt auto tracking of people', 'Color night vision up to 20 m'],
    specs: { 'Resolution': '3MP + 3MP + 3MP (2304 × 1296)', 'Lens': '4 mm', 'Zoom': '5× digital', 'Night vision': 'IR + color, 0–20 m', 'Compression': 'H.265', 'Smart detection': 'Motion, human, auto tracking', 'Alerts': 'App push notifications, buzzer alarm', 'Storage': 'microSD 8–256 GB', 'Network': '4G SIM', 'Battery': '6 × 2000 mAh 18650 cells', 'Weatherproof': 'Yes', 'Size': '307 × 165 × 280 mm', 'App': APP },
    inBox: ['Camera with battery', 'Solar panel', 'Bracket', 'Charging cable', 'Screw pack', 'User manual'], variants: {}, stock: 8
  },
  {
    id: 'g4w21-u', model: 'G4W21-U', name: '4G Solar Multi-Lens Strobe Camera', brand: 'lenovo', cat: 'solar',
    price: 14900, oldPrice: 16900, rating: 4.9, reviews: 17, badge: 'Strobe Alarm',
    res: 3, lenses: 3, lens: 4, fov: 90, ir: 20, night: 'dual', conn: '4g', power: 'solar', env: 'outdoor', pan: 'Pan-tilt tracking',
    features: ['Multi-lens', 'Red-blue strobe', '4G + solar', 'Auto tracking'],
    short: 'Our flagship remote-site camera: multi-angle coverage, red-blue strobe alarm, 4G and solar power.',
    highlights: ['Multi-angle lenses with 3MP sensors', '4G SIM and solar power', 'Red and blue strobe alarm', 'Pan-tilt auto tracking of people'],
    specs: { 'Resolution': '3MP + 3MP + 3MP (2304 × 1296)', 'Lens': '4 mm', 'Zoom': '5× digital', 'Night vision': 'IR + color, 0–20 m', 'Deterrence': 'Red-blue strobe light', 'Compression': 'H.265', 'Smart detection': 'Motion, human, auto tracking', 'Alerts': 'App push notifications, buzzer alarm', 'Storage': 'microSD 8–256 GB', 'Network': '4G SIM', 'Battery': '6 × 2000 mAh 18650 cells', 'Weatherproof': 'Yes', 'Size': '307 × 165 × 280 mm', 'App': APP },
    inBox: ['Camera with battery', 'Solar panel', 'Bracket', 'Charging cable', 'Screw pack', 'User manual'], variants: {}, stock: 6
  },

  /* ---------------- BATTERY ---------------- */
  {
    id: 's7-u', model: 'S7-U', name: 'Wire-free Battery Camera', brand: 'tcl', cat: 'battery',
    price: 3950, oldPrice: 4600, rating: 4.6, reviews: 104, badge: 'Wire-free',
    res: 3, lenses: 1, ir: 20, night: 'dual', conn: 'wifi', power: 'battery', env: 'outdoor', pan: null,
    features: ['5200 mAh battery', 'Human detection', 'Color night 20 m', 'Weatherproof'],
    short: 'No cables at all. Mount it anywhere in minutes and recharge the battery when needed.',
    highlights: ['Wire-free with 5200 mAh battery', 'Human detection, fewer false alerts', 'Color night vision up to 20 m', 'Weatherproof for outdoor use'],
    specs: { 'Resolution': '2304 × 1296 (3MP)', 'Night vision': 'IR + color, 0–20 m', 'Compression': 'H.264', 'Smart detection': 'Motion, human', 'Audio': 'Two-way', 'Storage': 'microSD 8–256 GB, cloud', 'Network': '2.4 GHz Wi-Fi', 'Battery': '5200 mAh rechargeable', 'Weatherproof': 'Yes', 'App': APP },
    inBox: ['Camera with battery', 'Wall mount', 'Charging cable', 'Screw pack', 'User manual'], variants: {}, stock: 28
  },
  {
    id: 'g4s8c-u', model: 'G4S8C-U', name: '4G Low-Power Battery Camera', brand: 'tcl', cat: 'battery',
    price: 5250, oldPrice: 5990, rating: 4.6, reviews: 33, badge: '4G SIM',
    res: 3, lenses: 1, lens: 2.9, fov: 130, ir: 8, night: 'ir', conn: '4g', power: 'battery', env: 'both', pan: null,
    features: ['4G SIM', 'AOV low-power', '130° wide', 'People / pet / vehicle'],
    short: 'A compact 4G camera with a built-in battery and smart wake-up. Place it where there is no Wi-Fi.',
    highlights: ['4G SIM, works without Wi-Fi', 'AOV low-power with smart wake-up', '130° wide view, 2.9 mm lens', 'Detects people, pets and vehicles'],
    specs: { 'Resolution': '2304 × 1296 (3MP)', 'Image sensor': '1/3" CMOS', 'Lens': '2.9 mm, F2.0', 'Field of view': '130°', 'Zoom': '5× digital', 'Night vision': 'Infrared, 2 × 940 nm LEDs, up to 8 m', 'Compression': 'H.265 dual stream', 'Audio': 'Two-way, 1.5W speaker', 'Smart detection': 'Motion, human, pet, vehicle, sound, zones', 'Monitoring': 'AOV low-power, smart wake-up', 'Recording': 'Continuous, event or scheduled', 'Storage': 'microSD 8–256 GB', 'Network': '4G (built-in SIM + SIM slot)', 'Battery': '3600 mAh, USB-C charging', 'Size / weight': '45 × 65 × 83 mm · 215 g', 'App': APP },
    inBox: ['Camera with battery', 'Stand', 'USB-C charging cable', 'Screw pack', 'User manual'], variants: {}, stock: 14
  },

  /* ---------------- MEMORY ---------------- */
  {
    id: 'sd-card', model: 'FE-SD', name: 'microSD Card for Cameras', brand: 'lenovo', cat: 'acc', noImage: true,
    price: 650, oldPrice: null, rating: 4.8, reviews: 312, badge: null,
    features: ['High-endurance', 'Class 10 / U3', 'Plug in & record'],
    short: 'High-endurance memory card for 24/7 recording inside the camera. One card per camera.',
    highlights: ['Made for continuous recording', 'Class 10 / U3 speed', 'Fits every camera in this store', 'Pick the size with our calculator'],
    specs: { 'Type': 'microSD (TF), high-endurance', 'Speed': 'Class 10 / U3', 'Works with': 'All cameras in this store (8–256 GB)' },
    inBox: ['microSD card', 'SD adapter'],
    variants: { Capacity: ['64 GB', '128 GB', '256 GB'] },
    variantPrice: { '64 GB': 650, '128 GB': 1050, '256 GB': 1950 }, stock: 120
  },
  {
    /* SAMPLE prices: confirm. Photo shows a Western Digital drive, so no partner logo is shown (brand: null). */
    id: 'hdd', model: 'FE-HDD', name: 'Hard Disk for NVR & Backup', brand: null, cat: 'acc',
    price: 5500, oldPrice: 5900, rating: 4.7, reviews: 58, badge: null,
    features: ['Long-term backup', '24/7 recording', 'Up to 4 TB'],
    short: 'Keep months of recordings on an NVR / DVR recorder or back up camera clips to your computer.',
    highlights: ['Stores months of video from many cameras', 'For NVR / DVR recorders and computers', 'Built for round-the-clock recording', 'Our technician can install and set it up'],
    specs: { 'Type': '3.5" internal hard disk', 'Capacity': '1 TB, 2 TB or 4 TB', 'Works with': 'NVR / DVR recorders and computers', 'Use': 'Long-term recording and backup' },
    inBox: ['Hard disk', 'Screw pack'],
    variants: { Capacity: ['1 TB', '2 TB', '4 TB'] },
    variantPrice: { '1 TB': 5500, '2 TB': 7500, '4 TB': 12500 }, stock: 25
  }
];

/* ---------------- BUNDLE KITS ----------------
   Price is worked out from the items inside, minus the bundle discount,
   so kits stay correct when you change a camera's price. */
const KIT_DISCOUNT = 0.08;
const KITS = [
  { id: 'kit-home', model: 'FE-KIT-HOME', name: 'Home Starter Kit · 4 Cameras', badge: 'Most Popular', rating: 4.9, reviews: 214, stock: 20,
    items: [['c9ts-u', 2], ['w3-u', 2], ['sd-card', 4, '64 GB']],
    short: 'Two smart indoor cameras and two dual-lens outdoor cameras, with memory cards. Covers a typical home.' },
  { id: 'kit-shop', model: 'FE-KIT-SHOP', name: 'Shop & Office Kit · 5 Cameras', badge: 'Business Pick', rating: 4.8, reviews: 96, stock: 12,
    items: [['c9ts-u', 3], ['w8-u', 1], ['w14-u', 1], ['sd-card', 5, '128 GB']],
    short: 'Counter, stock room and entrance covered, plus a triple-lens camera for the front of the shop.' },
  { id: 'kit-farm', model: 'FE-KIT-FARM', name: 'Solar Farm Kit · 2 × 4G Cameras', badge: 'Save Power', rating: 4.8, reviews: 41, stock: 8,
    items: [['g4q3-u', 1], ['xw1-aeu', 1], ['sd-card', 2, '128 GB']],
    short: 'For land, poultry, fish farms and sites with no electricity or Wi-Fi. Solar powered, 4G connected.' }
];
KITS.forEach(k => {
  const find = id => window.PRODUCTS.find(p => p.id === id);
  const unit = ([id, , v]) => { const p = find(id); return v && p.variantPrice ? p.variantPrice[v] : p.price; };
  const full = k.items.reduce((s, it) => s + unit(it) * it[1], 0);
  const label = ([id, q, v]) => { const p = find(id); return `${q} × ${p.cat === 'acc' ? 'microSD ' + v : p.name}`; };
  window.PRODUCTS.push({
    /* kits have no logo of their own, so they are listed under the Lenovo partner (client request) */
    id: k.id, model: k.model, name: k.name, brand: k.brand || 'lenovo', cat: 'kit', badge: k.badge, rating: k.rating, reviews: k.reviews, stock: k.stock,
    price: Math.round(full * (1 - KIT_DISCOUNT) / 10) * 10, oldPrice: full,
    items: k.items, short: k.short,
    res: Math.max(...k.items.map(([id]) => find(id).res || 0)), conn: k.id === 'kit-farm' ? '4g' : 'wifi', env: 'outdoor', night: 'dual',
    features: ['Bundle price', 'Memory cards included'],
    highlights: k.items.map(label),
    specs: Object.fromEntries(k.items.map(([id, q, v], i) => { const p = find(id); return [p.cat === 'acc' ? 'Memory' : 'Camera ' + (i + 1), `${q} × ${p.cat === 'acc' ? 'microSD ' + v : p.model + ' · ' + p.name}`]; })),
    inBox: k.items.map(label), variants: {}
  });
});

/* Service item (hidden from the shop, used by cart / Kit Builder / checkout) */
window.PRODUCTS.push({
  id: 'svc-install', model: 'FE-SVC', name: 'Professional Installation (per camera)', cat: 'kit', hidden: true, noImage: true,
  price: window.CONFIG.installPerCamera, rating: 5, reviews: 0, short: 'Mounting, cabling, app setup and memory card setup.',
  highlights: [], specs: {}, inBox: [], variants: {}, stock: 999
});

/* SAMPLE testimonials: replace with real customer reviews before launch */
window.TESTIMONIALS = [
  { name: 'Customer name', role: 'Home owner', text: 'Installed the 4-camera home kit in one afternoon. The night view of our gate is clearer than I expected, and I check it from my phone every night.', rating: 5 },
  { name: 'Customer name', role: 'Pharmacy owner', text: 'The pan-tilt camera follows customers at the counter, and the color night view shows faces clearly even late at night.', rating: 5 },
  { name: 'Customer name', role: 'Poultry farm', text: 'There is no electricity line at our farm. The solar 4G camera has worked through the rainy season without stopping.', rating: 5 },
  { name: 'Customer name', role: 'Warehouse manager', text: 'The kit builder told us exactly what we needed. The triple-lens cameras cover the whole loading yard with just two units.', rating: 4 }
];

window.FAQS = [
  { q: 'How many cameras do I need?', a: 'Most homes need 3 to 4 (front gate, back door, driveway, main room). Shops usually need 3 to 6. Dual and triple-lens cameras cover more area with fewer units. Use the Kit Builder or Coverage Planner, or send us a WhatsApp photo of your place for a free suggestion.' },
  { q: 'Where are the recordings saved?', a: 'Each camera records onto its own microSD memory card (8 to 256 GB), and most models also support optional cloud backup. No DVR, NVR or hard drive is needed. Use the recording calculator on this page to choose a card size.' },
  { q: 'Do I need Wi-Fi?', a: 'Wi-Fi cameras need a home or office Wi-Fi network (2.4 GHz, some also 5 GHz). 4G cameras use a mobile SIM card and work where there is no Wi-Fi. Solar 4G cameras need neither Wi-Fi nor electricity.' },
  { q: 'Can I watch the cameras on my phone?', a: 'Yes. Every camera works with the free Cam720 app for Android and iPhone. You can watch live, play back recordings, talk through the camera, get motion alerts and share access with family.' },
  { q: 'Which brands do you sell?', a: 'Falcon Eye brings you cameras from our official product partners, shown by the partner logo on every product. Every camera is checked, covered by warranty and supported by our team in Dhaka.' },
  { q: 'Do you provide installation?', a: 'Yes. Our technicians mount the cameras, set up the memory cards and connect everything to your phone. Choose installation in the cart or Kit Builder.' },
  { q: 'What is the difference between IR and color night vision?', a: 'IR night vision shows a clear black-and-white picture in total darkness. Color night vision turns on a soft white light when needed, so you see real colors of clothes and vehicles at night.' },
  { q: 'Can I pay cash on delivery?', a: 'Yes. Cash on delivery is available, along with card and mobile wallet payments.' }
];
