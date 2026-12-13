# Falcon Eye: e-commerce strategy for a security camera brand

## 1. What kind of store fits CCTV?

CCTV is not an impulse buy. Customers are buying **peace of mind**, and most of them don't know
which camera, how many, which memory card, or whether Wi-Fi, 4G or solar suits their place. A plain "grid of products"
store (like a fashion shop) converts badly for this category.

The best fit is a **hybrid "Solution Store"**:

| Layer | Who it serves | What it does on the site |
|---|---|---|
| **D2C product catalog** | DIY buyers, technicians, repeat buyers | Shop with spec filters (partner, resolution, lenses, Wi-Fi/4G, solar/battery, indoor/outdoor), compare, quick view, cart |
| **Ready kits / bundles** | Homes and small shops (largest group) | "Home Starter Kit", "Shop & Office Kit", "Solar Farm Kit": one click, cameras and memory cards included |
| **Guided Kit Builder** | Buyers who don't know what they need | Pick property and system type, choose cameras, memory cards are matched for them, add installation, see the live total |
| **Service + B2B quote** | Offices, factories, warehouses | "Request site survey", installation booking, WhatsApp order, bulk quote |

## 2. What makes a CCTV buyer trust and buy

1. **Proof of image quality:** day/night comparison, resolution demo, real sample footage.
2. **Coverage clarity:** "Will this camera see my whole gate?" Answered with the interactive coverage planner.
3. **Total cost clarity:** camera + memory card + installation shown together.
4. **After-sales trust:** warranty, installation, hotline/WhatsApp, cash on delivery.
5. **Specs that are easy to scan:** icons and chips, not walls of text.

## 3. Features built into this site

- Branded loading animation (the logo's orange orbit draws itself, the falcon mark fades in, then an aperture opening reveals the page)
- Smooth scrolling (Lenis), scroll-reveal animations, parallax, magnetic buttons, animated counters
- Mega menu, live search (Ctrl/⌘ + K), cart drawer, wishlist, compare (up to 3), quick view
- **Interactive visualizations:**
  - Coverage Planner: drag cameras on a floor plan, change the lens, see the field of view and coverage %
 - Day/Night slider (uses your images)
  - Recording calculator: resolution × lenses × days = GB per camera, with the recommended microSD card
  - "Save power for future" solar section with an energy gauge
- Product partners section (Lenovo and TCL), shown with logos and partner colours, never as text in specs
- Product page: gallery, partner logo, coverage diagram, "frequently bought together" bundle, WhatsApp order
- Kit Builder: a 4-step configurator with a live price summary
- Checkout: Cash on Delivery / Card / Mobile wallet, delivery or installation slot, coupon

## 4. Design language (from the logo)

- **Royal Blue `#0C48A8`**: trust, primary actions, headings
- **Falcon Orange `#FCA830`**: energy, highlights, the "orbit" motif (from the logo swoosh)
- **Deep Night Navy `#061634`**: hero/night-vision sections (a security mood, and the white logo sits on it well)
- **Ink black**: the "SECURITY SOLUTION" serif, used for wide uppercase labels
- Motifs: orbit ellipse (swoosh), camera viewfinder corner brackets on every image frame, REC/timestamp HUD text

## 5. Before launch

- Replace sample prices, ratings, office hours and warranty in `assets/js/data.js` (see `CONFIG` at the top)
- Replace the sample ratings and testimonials with real customer reviews; don't launch with sample ones
- Connect checkout to a real backend / payment gateway (the current checkout is a front-end demo)
- Drop images into `assets/images/...` using the exact file names in `IMAGE-GUIDE.md`; they appear automatically
