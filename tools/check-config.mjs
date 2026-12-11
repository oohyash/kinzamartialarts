import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = process.cwd();
const errors = [];

const configSrc = fs.readFileSync(path.join(root, "config.js"), "utf8");
const sandbox = { window: {} };
vm.runInNewContext(configSrc, sandbox);
const C = sandbox.window.KINZA;

if (!C) {
  console.error("ERROR: window.KINZA not defined in config.js");
  process.exit(1);
}

// (a) & (b): Recursive check for {en, hi, mr} and media file existence
const MEDIA_RE = /\.(webp|jpg|jpeg|png|mp4)$/i;
function walk(val, loc) {
  if (typeof val === "string") {
    if (MEDIA_RE.test(val)) {
      const p = path.join(root, decodeURIComponent(val));
      if (!fs.existsSync(p)) {
        errors.push(`Missing media file at ${loc}: ${val}`);
      }
    }
    return;
  }
  if (Array.isArray(val)) {
    val.forEach((item, idx) => walk(item, `${loc}[${idx}]`));
    return;
  }
  if (val && typeof val === "object") {
    if (Object.hasOwn(val, "en")) {
      for (const k of ["en", "hi", "mr"]) {
        if (typeof val[k] !== "string" || val[k].trim() === "") {
          errors.push(`Missing/empty '${k}' translation at ${loc}`);
        }
      }
    }
    for (const [k, v] of Object.entries(val)) {
      walk(v, `${loc}.${k}`);
    }
  }
}
walk(C, "KINZA");

// (c): Check data-i18n*="path" in the 4 HTML files
const getPath = (obj, p) =>
  p.split(".").reduce((o, k) => (o == null ? undefined : o[k]), obj);

for (const htmlFile of ["index.html", "gallery.html", "admission.html", "404.html"]) {
  const html = fs.readFileSync(path.join(root, htmlFile), "utf8");
  const re = /data-i18n(?:-[a-z]+)?="([^"]+)"/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    const keyPath = m[1];
    if (getPath(C, keyPath) === undefined) {
      errors.push(`Unresolved ${m[0]} in ${htmlFile}`);
    }
  }
}

// (d): Batch times match HH:MM
const TIME_RE = /^\d{2}:\d{2}$/;
C.batches?.groups?.forEach((g, gi) => {
  g.slots?.forEach((s, si) => {
    if (!TIME_RE.test(s.start)) errors.push(`Invalid start time at batches.groups[${gi}].slots[${si}]: ${s.start}`);
    if (!TIME_RE.test(s.end)) errors.push(`Invalid end time at batches.groups[${gi}].slots[${si}]: ${s.end}`);
  });
});

// (e): Gallery types, category IDs, and duplicate src check
const catIds = new Set((C.gallery?.categories || []).map((c) => c.id));
const seenSrc = new Set();
const usedGalleryFiles = new Set();

C.gallery?.items?.forEach((it, idx) => {
  if (it.type !== "image" && it.type !== "video") {
    errors.push(`Invalid gallery item type at gallery.items[${idx}]: ${it.type}`);
  }
  (it.cats || []).forEach((cid) => {
    if (!catIds.has(cid)) {
      errors.push(`Unknown gallery category '${cid}' at gallery.items[${idx}]`);
    }
  });
  if (seenSrc.has(it.src)) {
    errors.push(`Duplicate gallery src at gallery.items[${idx}]: ${it.src}`);
  }
  seenSrc.add(it.src);
  if (it.src) usedGalleryFiles.add(it.src);
  if (it.thumb) usedGalleryFiles.add(it.thumb);
  if (it.poster) usedGalleryFiles.add(it.poster);
});

// (f): Orphaned media check (every .mp4 in media/videos/ and -sm.webp in media/photos/web/)
function listFiles(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) out.push(...listFiles(full));
    else out.push(path.relative(root, full).split(path.sep).join("/"));
  }
  return out;
}

for (const f of listFiles(path.join(root, "media/videos"))) {
  if (f.endsWith(".mp4") && !usedGalleryFiles.has(f)) {
    errors.push(`Orphaned video not listed in config.js: ${f}`);
  }
}
for (const f of listFiles(path.join(root, "media/photos/web"))) {
  if (f.endsWith("-sm.webp") && !usedGalleryFiles.has(f)) {
    errors.push(`Orphaned photo thumbnail not listed in config.js: ${f}`);
  }
}

if (errors.length) {
  console.error("Config check failed with " + errors.length + " error(s):");
  errors.forEach((e) => console.error(" - " + e));
  process.exit(1);
}

console.log(`Config OK (${C.gallery.items.length} gallery items, 0 missing/orphaned files)`);
