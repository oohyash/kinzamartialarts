# Kinza Martial Arts Website

Fast, mobile-first static website for **Kinza Martial Arts** (Sensei Mohin Bagwan), ready for GitHub Pages and `kinzamartialarts.in`.

---

## 1. Project Folder Structure

- `index.html`, `gallery.html`, `admission.html`, `404.html` — Website pages
- `config.js` — **The single file to edit** all text, translations (`en` / `hi` / `mr`), fees, batches, reviews, and gallery ordering
- `assets/` — Stylesheets, scripts, favicons, brand QR/logo WebPs, and program/hero images
- `media/` — Organized gallery & brand media by theme:
  - `media/brand-originals/` — Original logo, QR codes, and rules sheet
  - `media/photos/originals/` — Original full-resolution photos named by theme
  - `media/photos/web/` — Fast WebP full + `-sm` thumbnail versions used by the site
  - `media/videos/tournaments/` — Cage fights, championship & inter-club sparring videos
  - `media/videos/kids-training/` — Kids pad work, sparring & conditioning drills
  - `media/videos/adults-fitness/` — Adult boxing, MMA, battle ropes, tire & mudgar workouts
  - `media/videos/fun-events/` — Kids games, relays & dojo community activities
  - `media/videos/posters/` — Fast WebP video poster thumbnails
- `tools/` — Config validator (`check-config.mjs`) and image optimizer (`optimize-images.sh`)

---

## 2. How to Edit Text, Fees, Batches, Reviews & Gallery

Everything you need to edit is inside **[`config.js`](config.js)**.

Rules for editing `config.js`:
- Edit only the text inside quotes (`"..."`).
- Keep all commas (`,`) and brackets (`{ } [ ]`).
- Every text entry has 3 languages: `en` (English), `hi` (Hindi), and `mr` (Marathi).

### Common Examples
- **Change fees:** Search for `fees:` in `config.js` and change `amount: 1000` or `amount: 2000`.
- **Add a parent review:** Go to `testimonials:` in `config.js`, copy one `{ name: ..., role: ..., rating: 5, text: ... }` block, paste it, and edit the details.
- **Reorder or hide gallery items:** Go to `gallery: { items: [ ... ] }`. The order in `config.js` is the exact order shown on `gallery.html`. To hide an item without deleting it, add `hidden: true` inside its `{ ... }` block.
- **Add a new video to the gallery:** Place the `.mp4` inside `media/videos/<theme>/`, copy one `{ type: "video", ... }` block in `config.js`, update `src`, `title`, and `cats`.
- **Add a new photo cleanly:** Run `./tools/optimize-images.sh "media/photos/originals/my-photo.jpeg" my-photo` and point `src` and `thumb` to `media/photos/web/my-photo.webp` and `-sm.webp`.
- **Add Google Maps & Google Review links later:** Search for `mapEmbedUrl`, `mapDirectionsUrl`, and `googleReviewUrl` inside `config.js` and paste your links between the quotes.

---

## 3. Check for Mistakes Before Publishing

Run these commands in Terminal from the project folder:

```bash
node --check config.js assets/js/app.js assets/js/gallery.js assets/js/admission.js
node tools/check-config.mjs
```

If everything is valid, you will see `Config OK (63 gallery items, 0 missing/orphaned files)`.

---

## 4. Publish Changes to GitHub

```bash
git add -A
git commit -m "Update website content"
git push origin main
```

GitHub Pages usually updates within **1–2 minutes**.

---

## 5. GitHub Pages & Custom Domain (`kinzamartialarts.in`)

### GitHub Repository Settings
1. Open `https://github.com/oohyash/kinzamartialarts` → **Settings → Pages**.
2. Set **Source** to **Deploy from a branch** → **`main`** / **`/ (root)`** → **Save**.
3. Under **Custom domain**, enter **`kinzamartialarts.in`** → **Save**, then tick **Enforce HTTPS** once DNS check succeeds.

### GoDaddy DNS Records
- **4 `A` records** for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- **1 `CNAME` record** for `www`: `oohyash.github.io`
