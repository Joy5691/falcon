# Falcon Eye: image guide & AI prompts

Every image slot on the site already exists. Save a file with the **exact file name** below into the
folder shown and it appears on the site automatically, with a fade-in. No code changes are needed.
Until a lifestyle photo is added, the site shows the real camera photo in its place.

## Global rules (apply to every image)

- **Format:** `.webp`, quality 80–85. Keep product images under ~150 KB and large banners under ~350 KB.
  (Convert with squoosh.app or `cwebp -q 82 in.png -o out.webp`.)
- **Brand look:** deep night navy `#061634`, royal blue `#0C48A8` light, and small warm orange `#FCA830` accents
  (rim light, LED, sunset). Clean, premium, sharp and realistic. No cartoon or CGI look.
- **Never include:** text, watermarks, people's faces that look like real celebrities, or the **JOOAN** logo.
  A Lenovo logo is fine only where it is physically printed on a Lenovo product.
- **How to use the prompts:** upload the real product photo as the *reference / input image*, then paste the prompt.
  Wherever it says **[PRODUCT]**, write the product name (e.g. "5MP solar 4G PTZ camera").
  Add this line to every prompt to keep the product exact:
  > *Keep the product exactly as in the reference image: same shape, color, proportions, lens. Do not redesign it.
  > Remove any brand logo or text printed on the camera body.*

---

## A. Product images

Folder: `assets/images/products/`  ·  Names: `<id>-1.webp` (done) and optional `<id>-2.webp` … `<id>-4.webp`

The main photo (`-1`) of every product is already made from the photos you supplied (white background, 1200 × 1200).
Extra angles are optional: save `<id>-2.webp`, `-3`, `-4` and they appear as thumbnails on the product page.

| Product id | Model | Partner | Needs a clean photo? |
|---|---|---|---|
| `c9ts-u` | C9TS-U | TCL | **Yes**: JOOAN logo on body |
| `a2r-u` | A2R-U | TCL | |
| `a6m-u` | A6M-U | TCL | |
| `a7m-u` | A7M-U | TCL | |
| `w8-u` | W8-U | TCL | |
| `w3-u` | W3-U | TCL | |
| `w3-u-dg` | W3-U DG | Lenovo | |
| `q3r-u` | Q3R-U | TCL | |
| `w10z-u` | W10Z-U | TCL | |
| `w14-u` | W14-U | TCL | |
| `w11c-u` | W11C-U | TCL | **Yes**: JOOAN logo on body |
| `w19c-u` | W19C-U | TCL | **Yes**: JOOAN logo on body |
| `xw1-aeu` | XW1-AEU | Lenovo | |
| `g4q3-u` | G4Q3-U | TCL | |
| `s3-u` | S3-U | TCL | |
| `g4s4-u-aeu` | G4S4-U AEU | TCL | |
| `g4w19c-u` | G4W19C-U | TCL | **Yes**: JOOAN logo on body |
| `g4w21-u` | G4W21-U | Lenovo | **Yes**: JOOAN logo on body |
| `s7-u` | S7-U | TCL | |
| `g4s8c-u` | G4S8C-U | TCL | |
| `sd-card` | microSD card | none | Replace the drawn card with a real photo |
| `kit-home`, `kit-shop`, `kit-farm` | Bundle kits | mixed | Made from the camera photos |

### Clean main photo (only for the five marked "Yes") · **1200 × 1200**
> Professional e-commerce studio packshot of the [PRODUCT] from the reference image, same angle as the reference,
> centered with generous empty space around it (product fills about 75% of the frame). Pure white background,
> soft diffused light, gentle contact shadow. Remove the logo printed on the camera body and leave that area plain.
> Ultra sharp, true-to-life materials. No text.

### `-2.webp`: Side / back angle · **1200 × 1200**
> Same studio setup, pure white background. The [PRODUCT] from the reference image shown from the side / rear 3/4 angle
> showing the mount, antenna and solar panel bracket. Same lighting and scale. No text, no logos.

### `-3.webp`: Detail close-up · **1200 × 1200**
> Macro close-up of the [PRODUCT] lenses and night-vision lights from the reference image. Dark navy background
> (#061634), a thin warm orange rim light on the housing edge, shallow depth of field. No text, no logos.

### `-4.webp`: Installed in real life · **1200 × 1200**
> The [PRODUCT] from the reference image installed on [a house wall near the main gate / a shop ceiling above the
> counter / a warehouse pillar / a pole at a fish farm]. Blue-hour evening light, realistic Bangladeshi urban or rural
> setting, camera sharp in the center, background softly blurred. Photorealistic. No text, no logos.

---

## B. Website images (not products)

Folder: `assets/images/site/`

### 1. ~~`hero-main.webp`~~: **not used any more**
The home hero now shows the transparent cut-out `assets/images/cutouts/xw1-aeu.webp` standing directly on the page
background (one scene, no photo box). To change the hero camera, replace that cut-out with another transparent
WebP of about 800 × 900 px. The prompt below is kept only in case you want a campaign photo for ads or social media.
> Cinematic dusk photo of the solar 4G PTZ camera from the reference image mounted on a pole at a gate, camera
> centered. Deep navy blue atmosphere (#061634), soft blue light, a warm orange (#FCA830) sunset rim light on the
> solar panel and camera edge, tiny bokeh lights behind. Premium security brand campaign, dark empty corners. No text.

### 2. ~~`compare-day.webp` + `compare-night.webp`~~: **not needed any more**
The Night vision section now plays the client's day and night video footage (`assets/video/`). Kept below only for reference.
Both must have **identical framing** because they are layered on top of each other.
Make the day image first, then use it as the reference for the night one.
> **Day:** Wide-angle security-camera view looking down at a house driveway and front gate from about 3 m high: a parked
> car, potted plants, a person walking in at the gate. Bright natural daylight, slight wide-angle distortion. No text.

> **Night (use the day image as reference):** Exactly the same scene, camera angle and objects, but at midnight in
> **full-color night vision**: true colors of the car, clothes and plants still visible, soft warm white light from the
> camera, dark navy sky, slight sensor grain. Identical composition. No text, no overlays.

### 3. `solar-farm.webp`: "Save power for future" section · **1200 × 1200** (shown as a circle)
> The solar 4G camera from the reference image with its solar panel, mounted on a pole above a green fish farm /
> poultry farm at golden hour. Warm orange sunlight on the panel, soft blue sky, rural Bangladesh landscape blurred
> behind. Camera and panel in the exact center (the image is cropped to a circle). Photorealistic. No text.

### 4. Category pictures: not needed
The quick-shop row under the hero uses the camera photos you already supplied, so no category images are required.

### 6. `mega-solar-promo.webp`: Shop menu promo panel · **640 × 800** (portrait), dark
Text sits on the bottom, so keep the bottom half dark.
> Vertical night shot of the solar 4G camera from the reference image on a pole, the solar panel catching the last
> orange sunset glow, deep navy sky, product in the upper third, bottom half fading into dark navy. No text.

### 7. `og-cover.jpg`: Social share preview (WhatsApp / Facebook link card) · **1200 × 630**
> Wide banner: two cameras from the reference images on the right side, deep navy background with a large soft orange
> elliptical light streak circling behind them, empty space on the left half for a logo. Premium, sharp. No text.

Then place the white logo (`_originals/brand/exports/logo-white.png`) on the left half in any editor and export as JPG.

---

## C. Partner logos

Folder: `assets/brand/partners/`

| File | Status |
|---|---|
| `tcl.png`, `tcl-white.png` | Made from the TCL logo you supplied (red #E60012 and white). |
| `lenovo.svg` | **Temporary stand-in** (red box with the word Lenovo). Replace with the official Lenovo logo SVG, same file name. |

---

## Checklist

- [ ] Clean photos for C9TS-U, W11C-U, W19C-U, G4W19C-U, G4W21-U (JOOAN logo removed)
- [ ] Real microSD card photo (`sd-card-1.webp`)
- [ ] Official Lenovo logo (`assets/brand/partners/lenovo.svg`)
- [ ] hero-main · solar-farm
- [ ] mega-solar-promo · og-cover
