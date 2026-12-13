# Falcon Eye: security camera e-commerce website

A static, fast, animated storefront built from the Falcon Eye logo. No build step is needed.
English and Bangla (switch in the header and the mobile menu).

## Run it locally
Any static server works. From this folder:

```powershell
npx serve .
```
Then open the printed address. (Opening `index.html` by double-click also mostly works, but a server is better.)

## Folder layout
| Folder / file | What it is | Upload to the web? |
|---|---|---|
| `index.html`, `shop.html`, `product.html`, `kit-builder.html`, `checkout.html` | The pages | Yes |
| `assets/css/` | All styles (`style.css`) | Yes |
| `assets/js/` | `data.js` (products, prices, contact details), `app.js` (shared), one file per page, `i18n.js` (Bangla text) | Yes |
| `assets/brand/` | Falcon Eye logos and tab icons; partner logos in `partners/` | Yes |
| `assets/images/` | Product photos (`products/`), cut-outs (`cutouts/`), site photos (`site/`) | Yes |
| `assets/video/` | Day and night footage for the Night vision section (compressed) | Yes |
| `assets/audio/` | Background music (`ambient.m4a`, 3-minute seamless loop, 2 MB) | Yes |
| `docs/` | `IMAGE-GUIDE.md` (which photos to add and AI prompts), `STRATEGY.md` (e-commerce analysis) | No |
| `_originals/` | The client's original files: logo PSD, product photos (.avif), raw videos, the full 3-hour music file (180 MB) | **No** |

## Pages
| File | What it is |
|---|---|
| `index.html` | Home: loader (first visit only), hero with quick-shop categories, best sellers, product partners, kits, solution finder, day/night footage loop, solar, coverage planner, microSD recording calculator, FAQ, office contact |
| `shop.html` | Catalog with filters (partner, category, resolution, lenses, connection, power, placement, features, price), sort, grid/list, wishlist (`?wish=1`), category (`?cat=solar`), partner (`?brand=lenovo` or `?brand=tcl`) |
| `product.html?id=…` | Product page: gallery + zoom, partner logo, specs, coverage diagram, memory-card bundle, related |
| `kit-builder.html` | 4-step system configurator (`?type=home|shop|office|warehouse|factory|farm`, `?cams=4`) |
| `checkout.html` | Checkout (front-end demo): cash on delivery, bKash, Nagad, Rocket, card |
| `support.html` | Support center: track order, warranty check / register / claim, installation or free site survey booking, business & bulk quote, help videos. Links: `#track`, `#warranty`, `#install`, `#quote`, `#videos` |

The home page also has **Our work** (installation gallery + customer reviews). On phones every page has a bottom bar (Home, Shop, Support, Cart, Chat), and the Chat button offers WhatsApp, Messenger and a phone call.

## Product partners
- Each product has `brand: 'lenovo' | 'tcl'` in `assets/js/data.js`.
- The site always shows the partner **logo**, never the brand name as text.
- Partner colours and logo files are set in `window.PARTNERS` in `data.js`. Lenovo uses red `#E2231A` on near-black; TCL uses red `#E60012` on white.
- Brand assignment today: **Lenovo** = XW1-AEU, W3-U DG, G4W21-U, the 3 bundle kits and the microSD card. **TCL** = all other cameras. Only XW1-AEU is confirmed (Lenovo is printed on it). Confirm the rest with the supplier. The hard disk has no partner logo (`brand: null`) because its photo shows a Western Digital drive.

## Chatbot, planner, payment logos
- **Falcon Assistant:** the round blue button on the right of every page (on phones: Chat in the bottom bar). It is a demo bot that answers common questions from the store data (product suggestions with add-to-cart, prices, installation, delivery, payment, warranty, order tracking, office address) and hands over to WhatsApp for anything else. A greeting bubble pops up once per visit after 5 seconds. Edit the answers in `assets/js/chatbot.js`; it only downloads when someone opens the chat.
- **Coverage planner (home page):** a realistic site plan. Walls block each camera's view, the dashed arc shows where faces stay clear, red hatching marks blind spots, and Night switches to the shorter infrared range. The plan is drawn in `assets/js/home.js` (the `WALLS` list sets which walls block the view).
- **Payment logos:** `assets/brand/pay/` (bKash, Nagad, Rocket, Upay, Visa, Mastercard, Amex), cut from `_originals/brand/pay system logo.jpg`. The list is `CONFIG.wallets` and `CONFIG.cards`.

## Music, language, footage
- **Music:** `CONFIG.musicSrc` in `data.js`. Browsers only allow sound after the visitor's first tap, click or key press, so it starts then. The on/off button is bottom-left and the choice is remembered.
- **Bangla:** all translations are in `assets/js/i18n.js`, one line each: `English text => বাংলা`. Edit or add lines there.
- **Footage:** `assets/video/day.mp4` and `night.mp4` play one after the other in a loop.

## Where to edit
- **Products, prices, partners, phone, WhatsApp, WeChat, emails, office address, coupons, music file:** `assets/js/data.js` (`CONFIG` at the top)
- **In `CONFIG` (data.js) for the new features:**
  - `messenger`: the Facebook page's `https://m.me/…` link (Messenger buttons). Leave empty `''` to hide them.
  - `facebook`, `youtube`: page links for the footer icons.
  - `warrantyMonths`: warranty length used by the warranty check.
  - `helpVideos`: paste each YouTube video ID; until then the card shows "Coming soon".
  - `projects`: installation gallery. Put real job photos in `assets/images/site/work-1.webp` … `work-5.webp` and rename the titles.
  - `reviews`: add real customer reviews only (with permission). While empty, the section asks customers to send one.
  - `wallets`: bKash / Nagad / Rocket shown at checkout and in the footer.
  - `orderApi`: optional link to your order system so tracking shows live status (see `assets/js/support.js`).
- **Colors, fonts, spacing:** `assets/css/style.css` (`:root` variables)
- **Images:** see `docs/IMAGE-GUIDE.md` (drop files with the given names). Two speed rules:
  - every product photo also needs a 480 px wide copy with the same name in `assets/images/products/sm/` (cards and lists load that small copy)
  - when you add a website photo to `assets/images/site/` (our-work photos, solar-farm, mega-solar-promo), add its file name to `IMG.siteReady` in `assets/js/data.js`; until then the site shows the stand-in picture straight away
- **Logo files:** `assets/brand/` (exported from `_originals/brand/FALCON LOGO LAST.psd`); partner logos in `assets/brand/partners/`
- **Tab icon:** `assets/brand/favicon.svg` shows a white falcon on dark browser tabs and a blue one on light tabs; `falcon-icon.png` is the fallback

## Before going live
1. Replace all SAMPLE data: prices, ratings, reviews, office hours, warranty period, installation price.
2. Replace `assets/brand/partners/lenovo.svg` with the official Lenovo logo. (`_originals/brand/File_Lenovo_logo_2015.svg` is a saved web page, not the logo itself.)
3. Have a native Bangla speaker review `assets/js/i18n.js`.
4. Confirm the footage and music are licensed for commercial use.
5. Connect `placeOrder()` in `assets/js/checkout.js` to your order system and a payment gateway (SSLCommerz, bKash PGW, Nagad). Until then bKash/Nagad/Rocket orders are paid by sending money to your merchant number and replying with the TrxID.
6. Cart, wishlist, compare and the customer's own orders are saved in the visitor's browser (localStorage). Order tracking therefore only finds orders placed on the same phone/computer until `orderApi` is set.
7. Set `CONFIG.messenger` to the real Facebook page (it is a placeholder now) and confirm the hard disk prices.
