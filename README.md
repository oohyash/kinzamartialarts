# Kinza Martial Arts Website

Fast, mobile-friendly static website for **Kinza Martial Arts** (Sensei Mohin Bagwan), ready for GitHub Pages and `kinzamartialarts.in`.

---

## 1. How to Edit Website Text, Fees, Batches, Reviews & Gallery

Everything you need to edit is inside **one file**: [`config.js`](config.js).

Rules for editing `config.js`:
- Edit only the text inside quotes (`"..."`).
- Keep all commas (`,`) and brackets (`{ } [ ]`).
- Every text entry has 3 languages:
  - `en` = English
  - `hi` = Hindi
  - `mr` = Marathi

### Common Examples
- **Change fees:** Search for `fees:` in `config.js` and change `amount: 1000` or `amount: 2000`.
- **Add a parent review:** Go to `testimonials:` in `config.js`, copy one `{ name: ..., role: ..., rating: 5, text: ... }` block, paste it, and edit the details.
- **Reorder or hide gallery items:** Go to `gallery: { items: [ ... ] }`. The order in `config.js` is the exact order shown on `gallery.html`. To hide an item without deleting it, change `hidden: false` to `hidden: true`.
- **Add a new video to the gallery:** Copy one `{ type: "video", ... }` line, change `src:` to `"kinza gallary/your-video.mp4"`, and update `title` and `cats`.
- **Add a new photo cleanly:** Run `./tools/optimize-images.sh "kinza gallary/photo.jpeg" my-slug` and point `src` and `thumb` to `assets/gallery/photos/my-slug.webp` and `-sm.webp`.
- **Add Google Maps & Google Review links later:** Search for `mapEmbedUrl`, `mapDirectionsUrl`, and `googleReviewUrl` inside `config.js` and paste your links between the quotes.

---

## 2. Check for Mistakes Before Publishing

Run these commands in Terminal from the project folder:

```bash
node --check config.js assets/js/app.js assets/js/gallery.js assets/js/admission.js
node tools/check-config.mjs
```

If everything is valid, you will see `Config OK`.

---

## 3. Publish Changes to GitHub

```bash
git add -A
git commit -m "Update website content"
git push origin main
```

GitHub Pages usually updates within **1–2 minutes** (browser cache can take up to 10 minutes; hard refresh to see right away).

---

## 4. Connect GitHub Pages & Custom Domain (`kinzamartialarts.in`)

### Step A — GitHub Repository Settings
1. Open your GitHub repository: `https://github.com/oohyash/kinzamartialarts`
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. Under **Custom domain**, enter **`kinzamartialarts.in`** and click **Save**.
6. Once DNS finishes propagating and the certificate is ready, tick **Enforce HTTPS**.

### Step B — Domain Registrar DNS Settings
Log in to your domain provider for `kinzamartialarts.in` and set these DNS records (remove any old parking or forwarding records):

1. **Four `A` records** for `@` (root domain) pointing to GitHub Pages:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
2. *(Optional)* **Four `AAAA` records** for `@` (IPv6):
   - `2606:50c0:8000::153`
   - `2606:50c0:8001::153`
   - `2606:50c0:8002::153`
   - `2606:50c0:8003::153`
3. **One `CNAME` record** for `www` pointing to:
   - `oohyash.github.io`

DNS changes can take anywhere from 15 minutes up to 24 hours to become active worldwide.
