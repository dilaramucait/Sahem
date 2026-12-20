import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import PRODUCTS from "./products";
import logo from "./images/unnamed.png";
import naturalOak from "./images/Natural Oak.png";
import Wenge from "./images/Wenge.jpeg";
import Black from "./images/Black.jpeg";
import naturalBeech from "./images/Natural Beech.png";
import tobaccoOak from "./images/Tobacco Oak.png";
import Wood from "./images/wood.jpeg";
import Fabric from "./images/fabric.jpeg";
import image1 from "./images/feanor/image-gen3.png";
import image2 from "./gallery/g5.jpg"
import image3 from "./gallery/g17.jpg"
import image4 from "./gallery/g29.jpg"
import image5 from "./gallery/g30.jpg"

/* ─────────────────────────── Constants ─────────────────────────── */

const CATEGORIES = ["All", "Chairs", "Sofas", "Benches"];
const SORT_OPTIONS = ["Featured", "Name A–Z", "Category"];
const CONTACT_EMAIL = "info@sahemhromos.com.mk";
/* Add the real number in international format, e.g. "+389 70 123 456".
   While this is empty, the phone and WhatsApp options stay hidden. */
const CONTACT_PHONE = "+389 71 643 571";
const PHONE_DIGITS = CONTACT_PHONE.replace(/\D/g, "");
const ADDRESS_LINES = ["S. Gorna Banjica B.B.", "1230 Gostivar", "North Macedonia"];
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Gorna Banjica, 1230 Gostivar, North Macedonia")}`;

const NAV_ITEMS = [
  ["catalogue", "Catalogue"],
  ["materials", "Materials"],
  ["about", "About"],
  ["contact", "Contact"],
];


/* ── Hero slideshow ─────────────────────────────────────────────
   Edit this array to add, remove or reorder hero images.
   alt:   optional description for screen readers.
   (The hero text now sits on a dark overlay, so the old "theme" field is no longer needed.)
   Each image needs an import at the top of this file. */
const HERO_SLIDES = [
  { src: image1 },
  { src: image2} ,
  { src: image3 },
  { src: image4 },
  { src: image5 }
];
const HERO_INTERVAL_MS = 9000;

/* Photos for the two picture sections on the home page ("A closer look at what matters" and
   "Made slowly"). Swap in your own: import a photo at the top and point these at it. */
const HOME_IMAGES = { details: image3, philosophy: image5 };

/* Product shown on each category card on the home page, by product id. Leave empty to use the
   first product of each category that has a photo. Example: { Chairs: 3, Sofas: 14, Benches: 40 } */
const CATEGORY_COVER_IDS = {};

/* Shown in the footer when filled in, e.g. "https://instagram.com/yourpage". */
const INSTAGRAM_URL = "";

const WOOD_TONES = {
  Birch: "#D4C5A9", Oak: "#C4A882", Ash: "#B8A99A",
  Beech: "#C9B99A", Pine: "#C6A87A", Walnut: "#8B6347",
  Rattan: "#C8A96E", Marble: "#DDDAD4", Steel: "#9AA3A8",
};

function swatch(material = "") {
  for (const [key, value] of Object.entries(WOOD_TONES)) {
    if (material.includes(key)) return value;
  }
  return "#B8A99A";
}

/* ── Materials page content ─────────────────────────────────────
   To add a wood / finish / fabric: add one line to the right `swatches` array.
     color: the circle colour (and fallback)   image: optional close-up photo   note: optional short line
   To add a whole group (e.g. Rattan & Metal), copy one group object.
   photo: optional big image for a section; without it the section shows a block of its own swatches. */
const MATERIAL_GROUPS = [
  {
    id: "wood",
    label: "Wood",
    title: "Our woods.",
    aside: "Solid wood, nothing less.",
    text:
      "Every frame is cut from solid regional hardwood: no veneers, no particleboard. Solid wood can be sanded, repaired and refinished, so a piece stays in service for decades instead of seasons.",
    points: ["Solid hardwood frames", "Hand-joined in Gostivar", "Repairable for life"],
    photo: null,
    swatches: [
      { name: "Natural Beech", color: "#C9B99A", image: naturalBeech, note: "Fine, even texture" },
      { name: "Natural Oak", color: "#A87C4F", image: naturalOak, note: "OR · warm, golden tone" },
      { name: "Tobacco Oak", color: "#7A5438", image: tobaccoOak, note: "T.OR · deep, smoky tone" },
      { name: "Wenge", color: "#3B2A1F", image: Wenge, note: "Dark brown wood" },
      { name: "Black", color: "#1E1B19", image: Black, note: "Black finish" },
    ],
  },
  {
    id: "finishes",
    label: "Finishes",
    title: "Our finishes.",
    aside: "Finished by hand, made to be used.",
    text:
      "Each piece is finished to order, so the same chair can sit in a bright café or a dark, intimate restaurant. Our finishes are chosen to protect the wood and stand up to everyday cleaning.",
    points: ["Finished to order", "Easy to clean", "Matched across a whole project"],
    photo: null,
    // The workshop's real finishes. Photos live in public/finishes/ (grain from the sample photo,
    // colour corrected to the real tone).
    // examples: product names from products.js shown in that finish, e.g. ["Feanor", "Dante"].
    // Visitors click a finish to see those chairs; a finish with no examples just shows its swatch.
    swatches: [
      { name: "Natural Beech", color: "#E4D6BE", image: "/finishes/natural-beech.jpg", note: "Light, natural", examples: [] },
      { name: "Natural Oak", color: "#A87C4F", image: naturalOak, note: "OR", examples: [] },
      { name: "Tobacco Oak", color: "#6E4D36", image: "/finishes/t-or.jpg", note: "T.OR", examples: [] },
      { name: "Wenge", color: "#3B2A1F", image: Wenge, note: "Dark brown", examples: [] },
      { name: "Black", color: "#1E1B19", image: Black, note: "Black finish", examples: [] },
    ],
  },
  {
    id: "upholstery",
    label: "Upholstery",
    title: "Our fabrics.",
    aside: "For every kind of space.",
    text:
      "Every seat can be upholstered in any fabric or leather from the full Mebelstof range, each in many colours. Ask us and we'll bring the sample books.",
    points: ["The full Mebelstof range", "Fabric & leather", "Sample books on request"],
    photo: null,
    // One swatch per COLLECTION (not per colour), so this stays short.
    // Fabric photos: put a close-up of each collection in the project's public/fabrics/ folder
    // with the file name below (e.g. public/fabrics/duomo.jpg). It shows up automatically.
    // Until a photo is there, the circle shows `color` (a placeholder tone).
    swatches: [
      { name: "Duomo", color: "#CFC2AC", image: "/fabrics/duomo.jpg" },
      { name: "Luna", color: "#B9B2A6", image: "/fabrics/luna.jpg" },
      { name: "Tribeca", color: "#8E8A80", image: "/fabrics/tribeca.jpg" },
      { name: "Madeira", color: "#A47B5A", image: "/fabrics/madeira.jpg" },
      { name: "Magnum", color: "#6E6B4A", image: "/fabrics/magnum.jpg" },
      { name: "Casa", color: "#D8CDBB", image: "/fabrics/casa.jpg" },
      { name: "Buffalo", color: "#7A5438", image: "/fabrics/buffalo.jpg" },
      { name: "Italian leather", color: "#5E3B2A", image: "/fabrics/italian-leather.jpg" },
    ],
    footnote: "These are just a few. Every collection in the library is available.",
    link: { label: "Browse the full fabric library →", href: "https://www.mebelstof.mk/products" },
  },
];

/* ── Materials page: full-width photo bands between the material groups ──────
   after: the group the photo follows.
   photo: a styled photo (e.g. import samplesPhoto from "./images/samples.jpg", then photo: samplesPhoto).
   alt: a short description of the photo, for screen readers.
   Until there is a photo, the band shows a strip of real swatches instead. */
const MATERIAL_FEATURES = [
  { after: "wood", photo: Wood, alt: "Wood and fabric samples side by side", fallbackFrom: ["wood", "upholstery"] },
  { after: "finishes", photo: Fabric, alt: "Tobacco fabric close-up", fallbackFrom: ["finishes", "upholstery"] },
];

/* Image fields on a product, in the order they appear in the gallery. */
const VIEW_FIELDS = [
  ["mainImage", "Main view"],
  ["frontImage", "Front view"],
  ["sideImage", "Side view"],
  ["topImage", "Back view"],
  ["fabricImage", "Fabric view"],
  ["handleImage", "Handle view"],
  ["rightFrontImage", "Right front view"],
  ["seatImage", "Seat view"],
  ["rightBackImage", "Right back view"],
];

/* Every usable image for a product, de-duplicated. Handles a string, an
   array, or a missing field for each image slot. */
function getViews(product) {
  const seen = new Set();
  const views = [];
  VIEW_FIELDS.forEach(([field, label]) => {
    const value = product.images?.[field];
    const list = (Array.isArray(value) ? value : [value]).filter(Boolean);
    list.forEach((src, i) => {
      if (seen.has(src)) return;
      seen.add(src);
      views.push({ src, label: list.length > 1 ? `${label} ${i + 1}` : label });
    });
  });
  return views;
}

const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);

function getCardImage(product) {
  const main = product.images?.mainImage;
  return (Array.isArray(main) ? main[0] : main) || getViews(product)[0]?.src || null;
}

/* ── Photo framing ──────────────────────────────────────────────
   Product photos are shot with different amounts of empty space around the piece, so with a
   fixed crop some look zoomed in and others tiny. FitImage finds where the product actually
   is inside each photo and scales and centres it so every piece fills the same share of its tile.
   It reads each photo's own background colour from its corners (white, off-white or light grey
   all work), so a photo only counts as "product" where it differs from that background.
   FIT_FILL:      how much of the tile the longest side of the piece fills (0.6 = smaller, 0.9 = bigger).
   FIT_TOLERANCE: how different from the background a pixel must be to count as product (0-255).
                  Lower it for pale/cream furniture, raise it if soft shadows are being included.
   FIT_DEBUG:     set to true to log the detected box of every photo in the browser console. */
const FIT_FILL = 0.78;
const FIT_TOLERANCE = 22;
const FIT_DEBUG = false;
const FULL_BLEED = 0.92;      // an opaque photo whose subject covers more than this is "tight" (no empty margin)
/* How tight photos (the product fills almost the whole photo) are shown:
   "fit"     - scaled like every other photo, so the whole photo is always visible (nothing is cut off);
   "contain" - the whole photo at full tile size;
   "cover"   - fills the tile completely, trimming the edges of the photo. */
const FIT_TIGHT = "fit";
const fitCache = new Map();   // src -> measured box, or null if it couldn't be measured

function measureImage(img) {
  try {
    const nw = img.naturalWidth;
    const nh = img.naturalHeight;
    if (!nw || !nh) return null;
    const scale = Math.min(1, 220 / Math.max(nw, nh));
    const cw = Math.max(1, Math.round(nw * scale));
    const ch = Math.max(1, Math.round(nh * scale));
    const canvas = document.createElement("canvas");
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, cw, ch);
    const { data } = ctx.getImageData(0, 0, cw, ch);

    // Background references: the median colour of a small patch in each corner (if it is light or
    // transparent, i.e. not part of the product), plus plain white.
    const patch = Math.max(2, Math.round(Math.min(cw, ch) * 0.03));
    const median = (v) => v.sort((a, b) => a - b)[v.length >> 1];
    const refs = [[255, 255, 255, 255]];
    let transparentCorners = 0;
    const paper = [];   // lightness of near-white corners, used to make an off-white background pure white
    [[0, 0], [cw - patch, 0], [0, ch - patch], [cw - patch, ch - patch]].forEach(([sx, sy]) => {
      const r = [], g = [], b = [], a = [];
      for (let y = sy; y < sy + patch; y++) {
        for (let x = sx; x < sx + patch; x++) {
          const i = (y * cw + x) * 4;
          r.push(data[i]); g.push(data[i + 1]); b.push(data[i + 2]); a.push(data[i + 3]);
        }
      }
      const ref = [median(r), median(g), median(b), median(a)];
      if (ref[3] < 16) transparentCorners++;
      if (ref[3] >= 240 && Math.min(ref[0], ref[1], ref[2]) >= 225) paper.push(Math.min(ref[0], ref[1], ref[2]));
      if (ref[3] >= 16 && Math.min(ref[0], ref[1], ref[2]) >= 170) refs.push(ref);
    });

    const cols = new Uint16Array(cw);
    const rows = new Uint16Array(ch);
    for (let y = 0; y < ch; y++) {
      for (let x = 0; x < cw; x++) {
        const i = (y * cw + x) * 4;
        if (data[i + 3] < 16) continue;
        let background = false;
        for (const ref of refs) {
          if (
            Math.abs(data[i] - ref[0]) <= FIT_TOLERANCE &&
            Math.abs(data[i + 1] - ref[1]) <= FIT_TOLERANCE &&
            Math.abs(data[i + 2] - ref[2]) <= FIT_TOLERANCE
          ) { background = true; break; }
        }
        if (background) continue;
        cols[x]++;
        rows[y]++;
      }
    }
    // Ignore stray specks: a row or column only counts if at least 2 pixels in it are "product".
    const first = (arr) => arr.findIndex(n => n >= 2);
    const last = (arr) => { for (let i = arr.length - 1; i >= 0; i--) if (arr[i] >= 2) return i; return -1; };
    const x0 = first(cols), x1 = last(cols), y0 = first(rows), y1 = last(rows);
    if (x0 < 0 || y0 < 0 || x1 < x0 || y1 < y0) return null;
    return { nw, nh, x0: x0 / cw, x1: (x1 + 1) / cw, y0: y0 / ch, y1: (y1 + 1) / ch, trimmed: transparentCorners >= 2, boost: paper.length >= 2 ? Math.min(1.1, 255 / median(paper)) : 1 };
  } catch {
    return null;   // e.g. image served from another domain: fall back to plain "contain"
  }
}

function frameStyle(m, fill, aspect = 1) {
  const tight = !m.trimmed && m.x1 - m.x0 > FULL_BLEED && m.y1 - m.y0 > FULL_BLEED;
  if (tight && FIT_TIGHT !== "fit") {
    return { left: 0, top: 0, width: "100%", height: "100%", objectFit: FIT_TIGHT };
  }
  // The tile is 1 wide and 1 / aspect tall (aspect = width / height; 1 = square).
  const k = Math.min(fill / ((m.x1 - m.x0) * m.nw), fill / aspect / ((m.y1 - m.y0) * m.nh));
  const W = m.nw * k;
  const H = m.nh * k * aspect;
  return {
    left: `${(0.5 - ((m.x0 + m.x1) / 2) * W) * 100}%`,
    top: `${(0.5 - ((m.y0 + m.y1) / 2) * H) * 100}%`,
    width: `${W * 100}%`,
    height: `${H * 100}%`,
    objectFit: "fill",
    // Light-grey photo backgrounds would show as a faint box on the tile; lift them to pure white.
    ...(m.boost > 1.003 ? { filter: `brightness(${m.boost.toFixed(3)})` } : null),
  };
}

/* ─────────────────────────── Styles ─────────────────────────── */

const STYLES = `
:root {
  --bg: #F7F5F0;
  --bg-soft: #EFEBE3;
  --line: #E8E2D9;
  --ink: #2C2C2C;
  --muted: #6F675C;
  --faint: #B8AFA2;
  --accent: #8C7355;
  --accent-text: #75603F;
  --nav-h: 80px;
  --page-x: 48px;
  --content-max: 1200px;
  --gutter: max(var(--page-x), calc((100vw - var(--content-max)) / 2 + var(--page-x)));
  --tile: #F6F3EC;
  --dark: #2B2621;
  --serif: 'Cormorant Garamond', Georgia, serif;
  --sans: 'DM Sans', system-ui, -apple-system, 'Segoe UI', sans-serif;
}
*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; background: var(--bg); }
img { max-width: 100%; }
button { font-family: inherit; }
.sh-app { min-height: 100vh; display: flex; flex-direction: column; background: var(--bg); color: var(--ink); font-family: var(--sans); -webkit-font-smoothing: antialiased; }
.sh-main { flex: 1; }

:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.sh-skip { position: absolute; left: 16px; top: -60px; z-index: 300; background: var(--ink); color: var(--bg); padding: 10px 16px; font-size: 13px; text-decoration: none; }
.sh-skip:focus { top: 12px; }

/* Nav */
.sh-nav { position: sticky; top: 0; z-index: 100; background: var(--bg); border-bottom: 1px solid var(--line); }
.sh-nav-inner { display: flex; align-items: center; justify-content: space-between; height: var(--nav-h); padding: 0 var(--gutter); }
.sh-logo { background: none; border: 0; padding: 0; cursor: pointer; display: block; line-height: 0; transition: opacity 0.3s ease; }
.sh-logo:hover { opacity: 0.8; }
.sh-logo img { height: 54px; width: auto; max-width: 50vw; display: block; }
.sh-links { display: flex; gap: 44px; }
.sh-link { position: relative; background: none; border: 0; padding: 8px 0; cursor: pointer; font-family: var(--sans); font-size: 11.5px; font-weight: 400; letter-spacing: 0.16em; text-transform: uppercase; color: var(--muted); transition: color 0.25s ease; }
.sh-link::after { content: ""; position: absolute; left: 0; right: 0.16em; bottom: 1px; height: 1px; background: var(--accent); transform: scaleX(0); transform-origin: left; transition: transform 0.35s cubic-bezier(0.22, 0.61, 0.36, 1); }
.sh-link:hover { color: var(--ink); }
.sh-link:hover::after, .sh-link[aria-current="page"]::after { transform: scaleX(1); }
.sh-link[aria-current="page"] { color: var(--accent-text); }
.sh-burger { display: none; position: relative; width: 44px; height: 44px; margin-right: -12px; background: none; border: 0; cursor: pointer; }
.sh-burger span { position: absolute; left: 12px; right: 12px; height: 1px; background: var(--ink); transition: top 0.3s ease, transform 0.3s ease; }
.sh-burger span:nth-child(1) { top: 18px; }
.sh-burger span:nth-child(2) { top: 25px; }
.sh-burger[aria-expanded="true"] span:nth-child(1) { top: 21px; transform: rotate(45deg); }
.sh-burger[aria-expanded="true"] span:nth-child(2) { top: 21px; transform: rotate(-45deg); }
.sh-scrim { position: fixed; inset: var(--nav-h) 0 0 0; background: rgba(44, 44, 44, 0.2); animation: sh-fade 0.3s ease both; }

/* Footer */
.sh-footer { background: var(--dark); color: #E9E2D4; padding: 56px var(--gutter) 28px; }
.sh-footer :focus-visible { outline-color: #D8C6A3; }
.sh-footer-main { display: flex; align-items: center; justify-content: space-between; gap: 24px 40px; flex-wrap: wrap; padding-bottom: 40px; }
.sh-footer-brand { background: none; border: 0; padding: 0; cursor: pointer; font-family: var(--serif); font-weight: 500; font-size: 32px; letter-spacing: 0.04em; color: inherit; }
.sh-footer-links { display: flex; gap: 12px 32px; flex-wrap: wrap; }
.sh-footer-link { background: none; border: 0; padding: 4px 0; cursor: pointer; font-family: var(--sans); font-size: 11.5px; letter-spacing: 0.16em; text-transform: uppercase; color: rgba(233, 226, 212, 0.8); text-decoration: none; transition: color 0.2s ease; }
.sh-footer-link:hover { color: #fff; }
.sh-footer-cta { background: transparent; border: 1px solid rgba(233, 226, 212, 0.6); color: inherit; padding: 14px 28px; font-family: var(--sans); font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; cursor: pointer; transition: background 0.2s ease, color 0.2s ease; }
.sh-footer-cta:hover { background: #F4EEE3; color: var(--dark); }
.sh-footer-base { display: flex; justify-content: space-between; gap: 8px; flex-wrap: wrap; border-top: 1px solid rgba(233, 226, 212, 0.16); padding-top: 20px; font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: rgba(233, 226, 212, 0.6); }

/* Shared type */
.sh-eyebrow { font-size: 10px; letter-spacing: 0.22em; text-transform: uppercase; color: var(--accent-text); margin: 0 0 18px; }
.sh-label { font-size: 10px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--muted); margin: 0 0 10px; font-weight: 500; }
.sh-h1 { font-family: var(--serif); font-weight: 400; font-size: clamp(44px, 6.5vw, 84px); line-height: 1.04; letter-spacing: -0.01em; margin: 0 0 24px; }
.sh-h1 em { font-style: italic; }
.sh-vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.sh-lead { font-size: 15px; line-height: 1.85; color: var(--muted); max-width: 560px; margin: 0; }
.sh-wrap { max-width: 1200px; margin: 0 auto; padding: 0 var(--page-x); }
.sh-page-head { padding-top: 88px; padding-bottom: 64px; }
.sh-btn { display: inline-block; background: var(--ink); color: var(--bg); border: 1px solid var(--ink); font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; padding: 16px 40px; cursor: pointer; text-decoration: none; text-align: center; transition: background 0.18s, border-color 0.18s; }
.sh-btn:hover { background: var(--accent); border-color: var(--accent); }
.sh-btn-block { display: block; width: 100%; }
.sh-btn-ghost { background: transparent; color: var(--ink); padding: 10px 0; width: 100%; font-size: 10px; letter-spacing: 0.14em; }
.sh-btn-ghost:hover { background: var(--ink); border-color: var(--ink); color: var(--bg); }
.sh-btn.sh-btn-outline { background: transparent; color: var(--ink); }
.sh-btn.sh-btn-outline:hover { background: var(--ink); border-color: var(--ink); color: var(--bg); }
.sh-actions { display: grid; gap: 12px; }
.sh-actions-note { margin: 4px 0 0; font-size: 12px; color: var(--muted); text-align: center; }

/* Tag */
.sh-tag { display: inline-block; border: 1px solid var(--ink); color: var(--ink); font-size: 9px; font-weight: 600; letter-spacing: 0.14em; padding: 2px 7px; text-transform: uppercase; white-space: nowrap; }
.sh-tag-new { border-color: var(--accent); color: var(--accent-text); }

/* Images */
.sh-img-fallback { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; background: var(--bg-soft); color: var(--faint); font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; }

/* Hero (home): full-bleed photograph with the headline laid over it */
.sh-hero { position: relative; overflow: hidden; display: flex; min-height: min(calc(100vh - var(--nav-h)), 780px); background: var(--bg-soft); color: #F7F2E8; }
.sh-hero-media { position: absolute; inset: 0; }
.sh-hero-media img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }
.sh-hero-media .sh-img-fallback { position: absolute; inset: 0; }
.sh-hero-media img.sh-hero-in { animation: sh-fade 1.2s ease both; }
.sh-hero-media::after { content: ""; position: absolute; inset: 0; z-index: 2; pointer-events: none; background: linear-gradient(90deg, rgba(34, 27, 20, 0.62) 0%, rgba(34, 27, 20, 0.28) 48%, rgba(34, 27, 20, 0.05) 100%), linear-gradient(0deg, rgba(34, 27, 20, 0.55) 0%, rgba(34, 27, 20, 0) 38%); }
.sh-hero-inner { position: relative; z-index: 3; width: 100%; display: flex; flex-direction: column; padding: 0 var(--gutter); }
.sh-hero-copy { flex: 1; display: flex; align-items: center; padding: 72px 0 24px; }
.sh-hero-title { font-family: var(--serif); font-weight: 400; font-size: clamp(48px, 7.4vw, 104px); line-height: 0.98; letter-spacing: -0.015em; max-width: 9.5em; margin: 0; text-wrap: balance; }
.sh-hero-foot { display: flex; align-items: center; justify-content: space-between; gap: 24px; padding-bottom: 36px; font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; }
.sh-hero-tag { display: flex; align-items: center; gap: 16px; }
.sh-hero-tag::before { content: ""; width: 48px; height: 1px; background: currentColor; opacity: 0.7; }
.sh-hero-scroll { display: inline-flex; align-items: center; gap: 12px; color: inherit; text-decoration: none; }
.sh-hero-scroll span { display: inline-block; transition: transform 0.25s ease; }
.sh-hero-scroll:hover span { transform: translateY(4px); }

/* Home sections */
.sh-home { padding: 96px var(--gutter); }
.sh-home-eyebrow { font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--accent-text); margin: 0 0 20px; }
.sh-home-title { font-family: var(--serif); font-weight: 400; font-size: clamp(40px, 4.6vw, 64px); line-height: 1.02; letter-spacing: -0.01em; margin: 0; text-wrap: balance; }
.sh-home-collection { background: var(--bg-soft); scroll-margin-top: var(--nav-h); }
.sh-home-grid { display: grid; grid-template-columns: minmax(200px, 0.9fr) 3fr minmax(200px, 0.9fr); gap: 48px; align-items: center; }
.sh-cat-tiles { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.sh-cat-tile { display: block; width: 100%; padding: 0; background: none; border: 0; text-align: left; cursor: pointer; color: inherit; }
.sh-cat-tile-media { display: block; position: relative; isolation: isolate; aspect-ratio: 4 / 5; background: var(--tile); border-radius: 8px; overflow: hidden; }
.sh-cat-tile:hover .sh-fit { transform: scale(1.04); }
.sh-cat-tile-name { display: block; margin-top: 14px; font-family: var(--serif); font-weight: 500; font-size: 24px; line-height: 1.1; }
.sh-cat-tile-count { display: block; margin-top: 4px; font-size: 12px; color: var(--muted); }
.sh-home-aside { border-left: 1px solid rgba(44, 44, 44, 0.18); padding-left: 40px; }
.sh-home-aside h3 { font-family: var(--serif); font-weight: 400; font-size: clamp(30px, 3vw, 42px); line-height: 1.05; margin: 0 0 28px; color: var(--accent-text); }
.sh-link-arrow { background: none; border: 0; border-bottom: 1px solid var(--ink); padding: 0 0 4px; cursor: pointer; font-family: var(--sans); font-size: 14px; color: var(--ink); transition: color 0.2s ease, border-color 0.2s ease; }
.sh-link-arrow:hover { color: var(--accent-text); border-color: var(--accent); }
.sh-details, .sh-philosophy { display: grid; grid-template-columns: 1fr 1.3fr; min-height: 560px; }
.sh-details { background: var(--bg); }
.sh-philosophy { background: var(--dark); color: #F4EEE3; grid-template-columns: 1.3fr 1fr; }
.sh-philosophy-media { order: -1; }
.sh-philosophy .sh-philosophy-copy { padding: 96px var(--gutter) 96px 64px; }
.sh-philosophy .sh-home-eyebrow { color: #CDB994; }
.sh-details-copy, .sh-philosophy-copy { display: flex; flex-direction: column; justify-content: center; align-items: flex-start; padding: 96px 56px 96px var(--gutter); }
.sh-details .sh-home-title, .sh-philosophy .sh-home-title { max-width: 9em; }
.sh-details-tags { margin: 32px 0 0; font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--muted); }
.sh-details-copy .sh-link-arrow { margin-top: 40px; }
.sh-philosophy-sign { display: flex; align-items: center; gap: 16px; margin: 32px 0 0; font-size: 13px; color: rgba(244, 238, 227, 0.75); }
.sh-philosophy-sign::before { content: ""; width: 48px; height: 1px; background: currentColor; opacity: 0.6; }
.sh-details-media, .sh-philosophy-media { position: relative; min-height: 360px; background: var(--bg-soft); }
.sh-philosophy-media { background: #3A332C; }
/* Soft edges: the photos melt into the page instead of ending in a hard line.
   Only the inner edge (next to the text) fades. Top and bottom stay straight so the
   two sections meet in a clean line. */
.sh-details-media, .sh-philosophy-media {
  --fade-side: 10%; --fade-y: 0%;
  -webkit-mask-composite: source-in; mask-composite: intersect;
}
.sh-details-media {
  -webkit-mask-image: linear-gradient(to right, transparent 0, #000 var(--fade-side)), linear-gradient(to bottom, transparent 0, #000 var(--fade-y), #000 calc(100% - var(--fade-y)), transparent 100%);
  mask-image: linear-gradient(to right, transparent 0, #000 var(--fade-side)), linear-gradient(to bottom, transparent 0, #000 var(--fade-y), #000 calc(100% - var(--fade-y)), transparent 100%);
}
.sh-philosophy-media {
  -webkit-mask-image: linear-gradient(to left, transparent 0, #000 var(--fade-side)), linear-gradient(to bottom, transparent 0, #000 var(--fade-y), #000 calc(100% - var(--fade-y)), transparent 100%);
  mask-image: linear-gradient(to left, transparent 0, #000 var(--fade-side)), linear-gradient(to bottom, transparent 0, #000 var(--fade-y), #000 calc(100% - var(--fade-y)), transparent 100%);
}
.sh-details-media img, .sh-philosophy-media img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }
.sh-details-media .sh-img-fallback, .sh-philosophy-media .sh-img-fallback { position: absolute; inset: 0; }

/* Catalogue layout */
.sh-cat { padding: 72px var(--gutter) 40px; scroll-margin-top: var(--nav-h); }
.sh-section-title { font-family: var(--serif); font-weight: 400; font-size: clamp(40px, 4.6vw, 64px); line-height: 1.02; letter-spacing: -0.01em; margin: 0 0 40px; }
.sh-sidebar { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 32px; padding-bottom: 20px; margin-bottom: 28px; border-bottom: 1px solid var(--line); }
.sh-search { order: 2; margin-left: auto; width: 260px; max-width: 100%; background: transparent; border: 0; border-bottom: 1px solid var(--faint); border-radius: 0; padding: 8px 0; font-size: 13px; font-family: var(--sans); color: var(--ink); }
.sh-search::placeholder { color: var(--faint); }
.sh-cats { order: 1; display: flex; flex-wrap: wrap; gap: 6px 28px; }
.sh-cat-btn { position: relative; background: none; border: 0; padding: 6px 0; cursor: pointer; font-size: 11.5px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--muted); transition: color 0.2s ease; }
.sh-cat-btn::after { content: ""; position: absolute; left: 0; right: 0.16em; bottom: 1px; height: 1px; background: var(--accent); transform: scaleX(0); transform-origin: left; transition: transform 0.35s cubic-bezier(0.22, 0.61, 0.36, 1); }
.sh-cat-btn:hover { color: var(--ink); }
.sh-cat-btn:hover::after, .sh-cat-btn[aria-pressed="true"]::after { transform: scaleX(1); }
.sh-cat-btn[aria-pressed="true"] { color: var(--accent-text); }
.sh-results { min-width: 0; }
.sh-toolbar { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; margin-bottom: 28px; }
.sh-count { font-size: 12px; color: var(--muted); }
.sh-count b { color: var(--ink); font-weight: 500; }
.sh-pills { display: flex; gap: 6px; flex-wrap: wrap; }
.sh-pill { padding: 6px 14px; font-size: 11px; cursor: pointer; border: 1px solid var(--line); background: transparent; color: var(--muted); letter-spacing: 0.04em; white-space: nowrap; transition: all 0.18s; }
.sh-pill:hover { border-color: var(--ink); color: var(--ink); }
.sh-pill[aria-pressed="true"] { background: var(--ink); border-color: var(--ink); color: var(--bg); }
.sh-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 40px 20px; }
.sh-empty { padding: 80px 0; text-align: center; color: var(--muted); font-size: 14px; }
.sh-empty p { margin: 0 0 20px; font-style: italic; }

/* Product card */
.sh-card { display: flex; flex-direction: column; animation: sh-fade 0.4s ease both; }
.sh-card-media { position: relative; isolation: isolate; aspect-ratio: 1 / 1; background: var(--tile); border-radius: 8px; overflow: hidden; cursor: pointer; }
.sh-fit { position: absolute; left: 9%; top: 9%; width: 82%; height: 82%; max-width: none; object-fit: contain; mix-blend-mode: multiply; display: block; transition: opacity 0.3s ease, transform 0.5s ease; }
.sh-fit.is-pending { opacity: 0; }
.sh-card:hover .sh-card-media > img { transform: scale(1.04); }
.sh-card-media .sh-img-fallback { position: absolute; inset: 0; }
.sh-card-hover { position: absolute; inset: 0; background: rgba(246, 243, 236, 0.95); display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 24px; gap: 14px; opacity: 0; transition: opacity 0.22s ease; pointer-events: none; }
.sh-card:hover .sh-card-hover, .sh-card:focus-within .sh-card-hover { opacity: 1; }
.sh-card-hover p { margin: 0; font-size: 12px; line-height: 1.7; text-align: center; font-style: italic; }
.sh-dims { display: flex; gap: 18px; }
.sh-dim { text-align: center; }
.sh-dim b { display: block; font-size: 13px; font-weight: 500; }
.sh-dim span { font-size: 9px; color: var(--muted); letter-spacing: 0.1em; text-transform: uppercase; }
.sh-card-foot { padding: 14px 2px 0; display: flex; flex-direction: column; gap: 8px; }
.sh-card-kicker { display: flex; align-items: center; gap: 6px; font-size: 10px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--muted); }
.sh-card-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }
.sh-card-name { font-family: var(--serif); font-weight: 600; font-size: 22px; line-height: 1.15; margin: 0; }
.sh-more { align-self: flex-start; background: none; border: 0; border-bottom: 1px solid transparent; padding: 0 0 2px; cursor: pointer; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--ink); transition: color 0.2s ease, border-color 0.2s ease; }
.sh-more:hover { color: var(--accent-text); border-color: var(--accent); }
.sh-mat { display: flex; align-items: center; gap: 6px; font-size: 11px; color: var(--muted); letter-spacing: 0.04em; }
.sh-dot { width: 8px; height: 8px; border-radius: 50%; border: 1px solid var(--line); flex-shrink: 0; }

/* Detail */
.sh-crumbs { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding-top: 32px; font-size: 12px; color: var(--muted); }
.sh-crumbs button { background: none; border: 0; padding: 0; font: inherit; color: inherit; cursor: pointer; }
.sh-crumbs button:hover { color: var(--ink); text-decoration: underline; }
.sh-crumbs [aria-hidden="true"] { color: var(--faint); }
.sh-crumbs [aria-current="page"] { color: var(--ink); }
.sh-detail { display: grid; grid-template-columns: 1.25fr 1fr; gap: 64px; align-items: start; padding-top: 24px; padding-bottom: 80px; }
.sh-gallery { min-width: 0; }
.sh-stage { position: relative; isolation: isolate; aspect-ratio: 1 / 1; background: var(--tile); border-radius: 8px; overflow: hidden; }
.sh-stage-btn { position: absolute; inset: 0; display: block; padding: 0; background: none; border: 0; cursor: zoom-in; }
.sh-stage-btn::after { content: "+"; position: absolute; right: 14px; bottom: 12px; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; border-radius: 50%; background: rgba(255, 255, 255, 0.9); color: var(--ink); font-size: 18px; line-height: 1; opacity: 0; transition: opacity 0.2s ease; }
.sh-stage:hover .sh-stage-btn::after, .sh-stage-btn:focus-visible::after { opacity: 1; }
.sh-stage-nav { position: absolute; top: 50%; z-index: 2; width: 40px; height: 40px; margin-top: -20px; display: flex; align-items: center; justify-content: center; border: 0; border-radius: 50%; background: rgba(255, 255, 255, 0.9); color: var(--ink); font-size: 18px; line-height: 1; cursor: pointer; opacity: 0; transition: opacity 0.2s ease, background 0.2s ease; }
.sh-stage:hover .sh-stage-nav, .sh-stage-nav:focus-visible { opacity: 1; }
.sh-stage-nav:hover { background: #fff; }
.sh-stage-prev { left: 12px; }
.sh-stage-next { right: 12px; }
.sh-stage-count { position: absolute; left: 16px; bottom: 14px; z-index: 2; font-size: 11px; letter-spacing: 0.14em; color: var(--muted); pointer-events: none; }
.sh-thumbs { display: flex; gap: 8px; margin-top: 12px; padding: 2px; overflow-x: auto; scrollbar-width: thin; }
.sh-thumb { position: relative; isolation: isolate; flex: 0 0 auto; width: 72px; aspect-ratio: 1 / 1; padding: 0; background: var(--tile); border: 1px solid transparent; border-radius: 6px; overflow: hidden; cursor: pointer; opacity: 0.65; transition: opacity 0.2s ease, border-color 0.2s ease; }
.sh-thumb:hover { opacity: 1; }
.sh-thumb[aria-current="true"] { opacity: 1; border-color: var(--ink); }
@media (hover: none) { .sh-stage-nav { opacity: 1; } }

/* Image viewer (zoom) */
.sh-lb { position: fixed; inset: 0; z-index: 400; display: flex; flex-direction: column; background: var(--tile); animation: sh-fade 0.25s ease both; }
.sh-lb-bar { display: flex; align-items: center; gap: 8px; padding: 12px 16px; }
.sh-lb-count { margin-right: auto; font-size: 12px; letter-spacing: 0.14em; color: var(--muted); }
.sh-lb-btn { width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; background: rgba(255, 255, 255, 0.7); border: 1px solid var(--line); color: var(--ink); font-size: 20px; line-height: 1; cursor: pointer; transition: background 0.2s ease, color 0.2s ease; }
.sh-lb-btn:hover { background: var(--ink); color: var(--bg); }
.sh-lb-stage { flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center; padding: 0 80px 32px; overflow: hidden; touch-action: none; overscroll-behavior: contain; user-select: none; -webkit-user-select: none; }
.sh-lb-stage.is-zoomed { cursor: grab; }
.sh-lb-stage.is-dragging { cursor: grabbing; }
.sh-lb-stage img { max-width: 100%; max-height: 100%; object-fit: contain; mix-blend-mode: multiply; display: block; cursor: inherit; transform-origin: center; will-change: transform; -webkit-user-drag: none; animation: sh-fade 0.3s ease both; }
.sh-lb-btn:disabled { opacity: 0.4; cursor: default; }
.sh-lb-btn:disabled:hover { background: rgba(255, 255, 255, 0.7); color: var(--ink); }
.sh-lb-nav { position: absolute; top: 50%; transform: translateY(-50%); }
.sh-lb-prev { left: 16px; }
.sh-lb-next { right: 16px; }
.sh-title { font-family: var(--serif); font-weight: 400; font-size: clamp(42px, 4.8vw, 66px); line-height: 1.02; letter-spacing: -0.01em; margin: 0 0 16px; }
.sh-info .sh-mat { font-size: 12px; margin-bottom: 28px; }
.sh-info .sh-mat .sh-dot { width: 10px; height: 10px; }
.sh-prose p { font-size: 15px; line-height: 1.8; color: #555; margin: 0 0 16px; max-width: 60ch; }
.sh-prose p:first-child { font-style: italic; }
.sh-specs { border-top: 1px solid var(--line); margin-top: 32px; padding-top: 28px; }
.sh-specs-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px 32px; margin-bottom: 32px; }
.sh-spec { margin: 0; }
.sh-spec-wide { grid-column: 1 / -1; }
.sh-spec-text { font-size: 13px; line-height: 1.7; color: var(--muted); margin: 0; }
.sh-spec-strong { font-size: 14px; color: var(--ink); }
.sh-dims-lg { display: flex; gap: 24px; flex-wrap: wrap; }
.sh-dims-lg b { display: block; font-family: var(--serif); font-weight: 500; font-size: 26px; line-height: 1.1; }
.sh-dims-lg b small { font-size: 13px; margin-left: 2px; }
.sh-dims-lg span { font-size: 10px; color: var(--muted); letter-spacing: 0.08em; text-transform: uppercase; }
.sh-chips { display: flex; gap: 8px; flex-wrap: wrap; }
.sh-chip { border: 1px solid var(--line); padding: 5px 12px; font-size: 12px; letter-spacing: 0.04em; }
.sh-related { border-top: 1px solid var(--line); padding-top: 40px; padding-bottom: 80px; }
.sh-related .sh-grid { grid-template-columns: repeat(3, 1fr); }

/* About */
.sh-story { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; padding-bottom: 80px; }
.sh-story p, .sh-values p { font-size: 15px; color: #555; line-height: 1.85; margin: 0 0 20px; max-width: 60ch; }
.sh-values { border-top: 1px solid var(--line); padding-top: 48px; padding-bottom: 80px; }
.sh-values-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 28px; margin-top: 32px; }
.sh-value { background: #fff; border: 1px solid var(--line); padding: 30px; }
.sh-value h3 { font-family: var(--serif); font-weight: 500; font-size: 26px; margin: 0 0 14px; }
.sh-cta { text-align: center; padding-bottom: 100px; }
.sh-about-photos { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; margin-top: 32px; }
.sh-about-photo { margin: 0; }
.sh-about-photo-media { position: relative; aspect-ratio: 4 / 3; border-radius: 8px; overflow: hidden; background: var(--bg-soft); }
.sh-about-photo-media img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.6s cubic-bezier(0.22, 0.61, 0.36, 1); }
.sh-about-photo:hover .sh-about-photo-media img { transform: scale(1.03); }
.sh-about-photo figcaption { margin-top: 12px; font-family: var(--serif); font-weight: 500; font-size: 20px; }
.sh-value p { margin: 0; color: var(--muted); font-size: 14px; }

/* Contact */
.sh-contact { display: grid; grid-template-columns: 1.3fr 1fr; gap: 64px; padding-bottom: 100px; }
.sh-form { background: #fff; border: 1px solid var(--line); padding: 40px; }
.sh-field { margin-bottom: 20px; }
.sh-field label { display: block; font-size: 10px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--muted); margin-bottom: 8px; }
.sh-input { width: 100%; background: #fff; border: 1px solid var(--line); font-size: 14px; padding: 12px 14px; font-family: var(--sans); color: var(--ink); border-radius: 0; }
.sh-input:focus-visible { outline-offset: 0; border-color: var(--accent); }
textarea.sh-input { min-height: 140px; resize: vertical; }
.sh-error { color: #9B2C2C; font-size: 13px; margin: 0 0 16px; }
.sh-sent { padding: 32px 0; text-align: center; }
.sh-sent h2 { font-family: var(--serif); font-weight: 500; font-size: 32px; margin: 0 0 12px; }
.sh-sent p { color: var(--muted); font-size: 14px; line-height: 1.8; margin: 0; }
.sh-detail-item { margin-bottom: 32px; }
.sh-detail-item p { margin: 0; font-size: 14px; line-height: 1.8; }
.sh-detail-item a { color: var(--ink); }

/* Materials page */
.sh-mt-intro { padding: 96px var(--gutter) 64px; }
.sh-mt-intro .sh-home-title { max-width: 11em; margin: 0 0 24px; }
.sh-mt-intro .sh-lead { max-width: 560px; }

.sh-mt-subnav { position: sticky; top: var(--nav-h); z-index: 50; display: flex; gap: 40px; padding: 0 var(--gutter);
  background: rgba(247, 245, 240, 0.94); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
  border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); overflow-x: auto; scrollbar-width: none; }
.sh-mt-subnav::-webkit-scrollbar { display: none; }
.sh-mt-subnav button { position: relative; background: none; border: 0; padding: 20px 0; cursor: pointer; white-space: nowrap;
  font-family: var(--sans); font-size: 11.5px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--muted); transition: color 0.2s ease; }
.sh-mt-subnav button::after { content: ""; position: absolute; left: 0; right: 0.16em; bottom: -1px; height: 1px; background: var(--accent);
  transform: scaleX(0); transform-origin: left; transition: transform 0.35s cubic-bezier(0.22, 0.61, 0.36, 1); }
.sh-mt-subnav button:hover { color: var(--ink); }
.sh-mt-subnav button[aria-current="true"] { color: var(--accent-text); }
.sh-mt-subnav button[aria-current="true"]::after { transform: scaleX(1); }

/* Each material group uses the home page's "Considered pieces" layout:
   heading on the left, square tiles in the middle, a short text with a link on the right.
   Groups alternate between the soft and the plain background. */
.sh-mt-group { scroll-margin-top: calc(var(--nav-h) + 58px); background: var(--bg); }
.sh-mt-group.is-soft { background: var(--bg-soft); }
/* Full-width photo bands between the groups */
/* Same margins as the rest of the content, rounded corners like the tiles. */
.sh-mt-band { padding: 96px var(--gutter) 0; background: var(--bg); }
.sh-mt-band-media { position: relative; height: clamp(300px, 52vh, 560px); overflow: hidden; border-radius: 8px; background: var(--tile); }
.sh-mt-band-media img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }
.sh-mt-band-grid { position: absolute; inset: 0; display: grid; grid-template-columns: repeat(6, 1fr); grid-template-rows: repeat(2, 1fr); }
.sh-mt-band-grid span { background-size: cover; background-position: center; }
.sh-mt-tiles { display: grid; grid-template-columns: repeat(var(--cols, 3), 1fr); gap: 20px; list-style: none; margin: 0; padding: 0; }
.sh-mt-tile { display: block; width: 100%; padding: 0; background: none; border: 0; text-align: left; color: inherit; font: inherit; }
button.sh-mt-tile { cursor: pointer; }
.sh-mt-tile-media { display: block; position: relative; aspect-ratio: 1 / 1; border-radius: 8px; overflow: hidden; background: var(--tile); }
.sh-mt-tile-media > span { position: absolute; inset: 0; background-size: cover; background-position: center; transition: transform 0.6s cubic-bezier(0.22, 0.61, 0.36, 1); }
.sh-mt-tile:hover .sh-mt-tile-media > span { transform: scale(1.04); }
.sh-mt-tile-name { display: block; margin-top: 14px; font-family: var(--serif); font-weight: 500; font-size: 22px; line-height: 1.1; }
.sh-mt-tile-note { display: block; margin-top: 4px; font-size: 12px; line-height: 1.4; color: var(--muted); }
.sh-mt-tile[aria-pressed="true"] .sh-mt-tile-media { box-shadow: 0 0 0 2px var(--bg), 0 0 0 3px var(--accent); }
.sh-mt-tile[aria-pressed="true"] .sh-mt-tile-name { color: var(--accent-text); }
.sh-mt-text { font-size: 14px; line-height: 1.8; color: var(--muted); margin: 0 0 28px; }
.sh-mt-foot { margin: -12px 0 28px; font-family: var(--serif); font-style: italic; font-size: 17px; line-height: 1.4; color: var(--muted); }
.sh-mt-group .sh-link-arrow { text-decoration: none; display: inline-block; }

.sh-mt-examples { margin-top: 56px; padding-top: 28px; border-top: 1px solid var(--line); }
.sh-mt-examples-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 20px; }
.sh-mt-example { display: block; padding: 0; background: none; border: 0; text-align: left; color: inherit; cursor: pointer; }
.sh-mt-example-media { display: block; position: relative; isolation: isolate; aspect-ratio: 4 / 5; background: var(--tile); border-radius: 8px; overflow: hidden; }
.sh-mt-example:hover .sh-fit { transform: scale(1.04); }
.sh-mt-example-name { display: block; margin-top: 12px; font-family: var(--serif); font-weight: 500; font-size: 20px; }

.sh-mt-cta { background: var(--dark); color: #F4EEE3; text-align: center; padding: 112px var(--gutter); }
.sh-mt-cta .sh-home-eyebrow { color: #CDB994; }
.sh-mt-cta .sh-home-title { max-width: 12em; margin: 0 auto 24px; }
.sh-mt-cta p.sh-mt-cta-text { font-size: 15px; line-height: 1.85; color: rgba(244, 238, 227, 0.75); max-width: 520px; margin: 0 auto 40px; }
.sh-mt-cta .sh-btn { background: transparent; border-color: rgba(244, 238, 227, 0.7); color: #F4EEE3; }
.sh-mt-cta .sh-btn:hover { background: #F4EEE3; border-color: #F4EEE3; color: var(--dark); }

@media (max-width: 900px) {
  .sh-mt-intro { padding: 64px var(--page-x) 40px; }
  .sh-mt-subnav { gap: 28px; padding: 0 var(--page-x); }
  .sh-mt-tiles { grid-template-columns: repeat(3, 1fr); gap: 16px; }
  .sh-mt-cta { padding: 80px var(--page-x); }
  .sh-mt-band { padding: 64px var(--page-x) 0; }
}
@media (max-width: 640px) {
  .sh-mt-tiles { grid-template-columns: repeat(2, 1fr); gap: 14px; }
  .sh-mt-band { padding: 56px var(--page-x) 0; }
  .sh-mt-band-media { height: 260px; }
  .sh-mt-band-grid { grid-template-columns: repeat(4, 1fr); }
  .sh-mt-tile-name { font-size: 19px; }
}

@keyframes sh-fade { from { opacity: 0; } to { opacity: 1; } }

@media (max-width: 900px) {
  :root { --page-x: 28px; }
  .sh-links { gap: 32px; }
  .sh-detail, .sh-story, .sh-contact { grid-template-columns: 1fr; gap: 40px; }
  .sh-hero { min-height: 640px; }
  .sh-home { padding: 72px var(--page-x); }
  .sh-home-grid { grid-template-columns: 1fr; gap: 36px; }
  .sh-home-aside { border-left: 0; border-top: 1px solid rgba(44, 44, 44, 0.18); padding: 28px 0 0; }
  .sh-details, .sh-philosophy { grid-template-columns: 1fr; min-height: 0; }
  .sh-philosophy-media { order: 0; }
  .sh-details-media, .sh-philosophy-media {
    -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 6%);
    mask-image: linear-gradient(to bottom, transparent 0, #000 6%);
  }
  .sh-details-copy, .sh-philosophy-copy, .sh-philosophy .sh-philosophy-copy { padding: 64px var(--page-x) 40px; }
  .sh-details-media, .sh-philosophy-media { aspect-ratio: 4 / 3; min-height: 0; }
  .sh-footer { padding: 44px var(--page-x) 24px; }
  .sh-cat { padding: 56px var(--page-x) 32px; }
  .sh-search { order: 0; margin-left: 0; width: 100%; }
  .sh-related .sh-grid { grid-template-columns: repeat(2, 1fr); }
  .sh-page-head { padding-top: 56px; padding-bottom: 40px; }
}

@media (max-width: 760px) {
  :root { --nav-h: 64px; }
  .sh-logo img { height: 42px; }
  .sh-burger { display: block; }
  .sh-links { position: absolute; top: 100%; left: 0; right: 0; flex-direction: column; gap: 0; background: var(--bg); border-bottom: 1px solid var(--line); padding: 4px var(--page-x) 20px; opacity: 0; visibility: hidden; transform: translateY(-8px); transition: opacity 0.28s ease, transform 0.28s ease, visibility 0s linear 0.28s; }
  .sh-links.is-open { opacity: 1; visibility: visible; transform: none; transition: opacity 0.28s ease, transform 0.28s ease, visibility 0s; }
  .sh-link { text-align: left; padding: 16px 0; font-family: var(--serif); font-size: 30px; letter-spacing: 0; text-transform: none; color: var(--ink); border-bottom: 1px solid var(--line); }
  .sh-link:last-child { border-bottom: 0; }
  .sh-link::after { display: none; }
  .sh-link[aria-current="page"] { color: var(--accent-text); }
}

@media (max-width: 640px) {
  :root { --page-x: 20px; }
  .sh-hero { display: block; min-height: 0; background: var(--bg); color: var(--ink); padding: 8px var(--page-x) 0; }
  .sh-hero-media { position: relative; inset: auto; aspect-ratio: 5 / 6; border-radius: 16px; }
  .sh-hero-media::after { display: none; }
  .sh-hero-inner { padding: 0; }
  .sh-hero-copy { padding: 28px 0 20px; }
  .sh-hero-title { font-size: clamp(40px, 11.5vw, 56px); }
  .sh-hero-foot { align-items: flex-start; padding-bottom: 32px; color: var(--accent-text); }
  .sh-hero-tag::before { display: none; }
  .sh-home { padding: 56px var(--page-x); }
  .sh-cat-tiles { grid-template-columns: repeat(2, 1fr); gap: 14px; }
  .sh-cat-tile-name { font-size: 20px; }
  .sh-footer-main { flex-direction: column; align-items: flex-start; }
  .sh-footer-base { flex-direction: column; }
  .sh-grid { grid-template-columns: repeat(2, 1fr); gap: 28px 12px; }
  .sh-related .sh-grid { grid-template-columns: 1fr; }
  .sh-card-name { font-size: 19px; }
  .sh-card-top { flex-direction: column; gap: 6px; }
  .sh-card-hover { display: none; }
  .sh-thumb { width: 56px; }
  .sh-specs-grid { grid-template-columns: 1fr; }
  .sh-form { padding: 24px 20px; }
  .sh-btn { padding: 15px 28px; }
  .sh-lb-stage { padding: 0 16px 80px; }
  .sh-lb-nav { top: auto; bottom: 16px; transform: none; }
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { animation: none !important; transition: none !important; }
}
`;

/* ─────────────────────────── Small components ─────────────────────────── */

function Tag({ label }) {
  return <span className={`sh-tag${label === "New" ? " sh-tag-new" : ""}`}>{label}</span>;
}

/* Image that never leaves an ugly hole: reports failures to the parent
   (so it can drop the slot) or shows a quiet placeholder. */
function SmartImage({ src, alt, onError, ...rest }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return <div className="sh-img-fallback" role="img" aria-label={alt}>Image coming soon</div>;
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => { setFailed(true); onError?.(src); }}
      {...rest}
    />
  );
}

/* Product photo framed by FIT_FILL (see above). Sits inside a square, positioned container. */
function FitImage({ src, alt, fill = FIT_FILL, aspect = 1, onError, ...rest }) {
  const [, setTick] = useState(0);
  const [failed, setFailed] = useState(false);
  if (!src || failed) return <div className="sh-img-fallback" role="img" aria-label={alt}>Image coming soon</div>;
  const m = fitCache.get(src);
  return (
    <img
      className={`sh-fit${m === undefined ? " is-pending" : ""}`}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      style={m ? frameStyle(m, fill, aspect) : undefined}
      onLoad={(e) => {
        if (!fitCache.has(src)) {
          const box = measureImage(e.currentTarget);
          if (FIT_DEBUG) console.log("[fit]", src, box && { left: +box.x0.toFixed(2), right: +box.x1.toFixed(2), top: +box.y0.toFixed(2), bottom: +box.y1.toFixed(2), tight: !box.trimmed && box.x1 - box.x0 > FULL_BLEED && box.y1 - box.y0 > FULL_BLEED });
          fitCache.set(src, box);
        }
        setTick(t => t + 1);
      }}
      onError={() => { setFailed(true); onError?.(src); }}
      {...rest}
    />
  );
}

function Spec({ label, wide, children }) {
  return (
    <div className={`sh-spec${wide ? " sh-spec-wide" : ""}`}>
      <div className="sh-label">{label}</div>
      {children}
    </div>
  );
}

function SiteNav({ page, onNavigate }) {
  const [open, setOpen] = useState(false);
  const burgerRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") { setOpen(false); burgerRef.current?.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id) => { setOpen(false); onNavigate(id); };

  return (
    <header className="sh-nav">
      {open && <div className="sh-scrim" onClick={() => setOpen(false)} aria-hidden="true" />}
      <nav className="sh-nav-inner" aria-label="Main">
        <button className="sh-logo" onClick={() => go("home")} aria-label="Sahem Hromos — home">
          <img src={logo} alt="Sahem Hromos" />
        </button>
        <button
          ref={burgerRef}
          className="sh-burger"
          aria-expanded={open}
          aria-controls="sh-links"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(o => !o)}
        >
          <span /><span />
        </button>
        <div id="sh-links" className={`sh-links${open ? " is-open" : ""}`}>
          {NAV_ITEMS.map(([id, label]) => (
            <button
              key={id}
              className="sh-link"
              aria-current={page === id ? "page" : undefined}
              onClick={() => go(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
}

function SiteFooter({ onNavigate }) {
  return (
    <footer className="sh-footer">
      <div className="sh-footer-main">
        <button className="sh-footer-brand" onClick={() => onNavigate("home")}>Sahem Hromos</button>
        <nav className="sh-footer-links" aria-label="Footer">
          {NAV_ITEMS.map(([id, label]) => (
            <button key={id} className="sh-footer-link" onClick={() => onNavigate(id)}>{label}</button>
          ))}
          {INSTAGRAM_URL && (
            <a className="sh-footer-link" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</a>
          )}
        </nav>
        <button className="sh-footer-cta" onClick={() => onNavigate("contact")}>Get in touch</button>
      </div>
      <div className="sh-footer-base">
        <span>© 2026 Sahem Hromos — Gostivar</span>
        <span>Made slowly. Made to last.</span>
      </div>
    </footer>
  );
}

function Layout({ page, onNavigate, children }) {
  return (
    <div className="sh-app">
      <a className="sh-skip" href="#main">Skip to content</a>
      <SiteNav page={page} onNavigate={onNavigate} />
      <main id="main" className="sh-main">{children}</main>
      <SiteFooter onNavigate={onNavigate} />
    </div>
  );
}

/* ─────────────────────────── Product card ─────────────────────────── */

function ProductCard({ product, onOpen }) {
  const dims = [["W", product.w], ["H", product.h], ["D", product.d]].filter(([, v]) => v != null && v !== "");
  return (
    <article className="sh-card">
      <div className="sh-card-media" onClick={() => onOpen(product)}>
        <FitImage src={getCardImage(product)} alt={product.name} />
        {(product.description || dims.length > 0) && (
          <div className="sh-card-hover" aria-hidden="true">
            {product.description && <p>{product.description}</p>}
            {dims.length > 0 && (
              <div className="sh-dims">
                {dims.map(([l, v]) => (
                  <div className="sh-dim" key={l}><b>{v}</b><span>{l} cm</span></div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
      <div className="sh-card-foot">
        {product.material && (
          <div className="sh-card-kicker">
            <span className="sh-dot" style={{ background: swatch(product.material) }} />
            <span>{product.material}</span>
          </div>
        )}
        <div className="sh-card-top">
          <h3 className="sh-card-name">{product.name}</h3>
          {product.tag && <Tag label={product.tag} />}
        </div>
        <button
          className="sh-more"
          onClick={() => onOpen(product)}
          aria-label={`See more: ${product.name}`}
        >
          See more →
        </button>
      </div>
    </article>
  );
}

/* ─────────────────────────── Product gallery ─────────────────────────── */

/* Full-screen viewer with natural zoom: scroll wheel or pinch to zoom toward the pointer,
   drag to move around, double-click / double-tap to jump in and out. The + / − buttons and the
   +, −, 0 and arrow keys work too. Esc closes; at normal size the arrows switch photos. */
const MAX_ZOOM = 4;
const RESET_VIEW = { s: 1, x: 0, y: 0, smooth: false };
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

function Lightbox({ views, index, name, onClose, onIndex }) {
  const [view, setView] = useState(RESET_VIEW);
  const [dragging, setDragging] = useState(false);
  const viewRef = useRef(view);
  viewRef.current = view;
  const dialogRef = useRef(null);
  const stageRef = useRef(null);
  const imgRef = useRef(null);
  const pointers = useRef(new Map());
  const pinch = useRef(null);
  const lastTap = useRef({ time: 0, x: 0, y: 0 });
  const count = views.length;
  const current = views[index];

  // How far the photo may be moved so it never leaves the screen.
  const bounds = useCallback((s) => {
    const stage = stageRef.current;
    const img = imgRef.current;
    if (!stage || !img) return { x: 0, y: 0 };
    return {
      x: Math.max(0, (img.offsetWidth * s - stage.clientWidth) / 2),
      y: Math.max(0, (img.offsetHeight * s - stage.clientHeight) / 2),
    };
  }, []);

  const setTransform = useCallback((s, x, y, smooth = false) => {
    const ns = clamp(s, 1, MAX_ZOOM);
    const b = bounds(ns);
    setView({
      s: ns,
      x: ns === 1 ? 0 : clamp(x, -b.x, b.x),
      y: ns === 1 ? 0 : clamp(y, -b.y, b.y),
      smooth,
    });
  }, [bounds]);

  // Zoom to a scale while keeping the point under (clientX, clientY) where it is.
  const zoomAt = useCallback((nextScale, clientX, clientY, smooth) => {
    const stage = stageRef.current;
    if (!stage) return;
    const { s, x, y } = viewRef.current;
    const ns = clamp(nextScale, 1, MAX_ZOOM);
    const r = stage.getBoundingClientRect();
    const px = clientX - (r.left + r.width / 2);
    const py = clientY - (r.top + r.height / 2);
    const ratio = ns / s;
    setTransform(ns, px - (px - x) * ratio, py - (py - y) * ratio, smooth);
  }, [setTransform]);

  const zoomBy = useCallback((factor) => {
    const stage = stageRef.current;
    if (!stage) return;
    const r = stage.getBoundingClientRect();
    zoomAt(viewRef.current.s * factor, r.left + r.width / 2, r.top + r.height / 2, true);
  }, [zoomAt]);

  const go = useCallback((dir) => {
    setView(RESET_VIEW);
    onIndex((index + dir + count) % count);
  }, [index, count, onIndex]);

  // Lock page scroll, move focus into the viewer, give it back on close.
  useEffect(() => {
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector("[data-autofocus]")?.focus();
    return () => {
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, []);

  // Mouse wheel / trackpad pinch (needs a non-passive listener to stop the page zooming).
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const onWheel = (e) => {
      e.preventDefault();
      const speed = e.ctrlKey ? 0.01 : 0.0018;
      zoomAt(viewRef.current.s * Math.exp(-e.deltaY * speed), e.clientX, e.clientY, false);
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, [zoomAt]);

  useEffect(() => {
    const onKey = (e) => {
      const { s, x, y } = viewRef.current;
      const zoomed = s > 1;
      if (e.key === "Escape") onClose();
      else if (e.key === "+" || e.key === "=") zoomBy(1.6);
      else if (e.key === "-" || e.key === "_") zoomBy(1 / 1.6);
      else if (e.key === "0") setTransform(1, 0, 0, true);
      else if (e.key === "ArrowLeft") { if (zoomed) setTransform(s, x + 80, y, true); else if (count > 1) go(-1); }
      else if (e.key === "ArrowRight") { if (zoomed) setTransform(s, x - 80, y, true); else if (count > 1) go(1); }
      else if (e.key === "ArrowUp" && zoomed) { e.preventDefault(); setTransform(s, x, y + 80, true); }
      else if (e.key === "ArrowDown" && zoomed) { e.preventDefault(); setTransform(s, x, y - 80, true); }
      else if (e.key === "Tab") {
        const items = dialogRef.current?.querySelectorAll("button:not(:disabled)");
        if (!items?.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose, count, zoomBy, setTransform]);

  const onPointerDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, {
      x: e.clientX, y: e.clientY, startX: e.clientX, startY: e.clientY,
      time: performance.now(), onImage: e.target === imgRef.current, moved: false, pinched: false,
    });
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      a.pinched = true;
      b.pinched = true;
      pinch.current = {
        dist: Math.hypot(a.x - b.x, a.y - b.y) || 1,
        mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 },
        view: { ...viewRef.current },
      };
    }
  };

  const onPointerMove = (e) => {
    const p = pointers.current.get(e.pointerId);
    if (!p) return;
    const prevX = p.x;
    const prevY = p.y;
    p.x = e.clientX;
    p.y = e.clientY;
    if (Math.hypot(e.clientX - p.startX, e.clientY - p.startY) > 6) p.moved = true;

    if (pointers.current.size === 2 && pinch.current) {
      const [a, b] = [...pointers.current.values()];
      const g = pinch.current;
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      const ns = clamp(g.view.s * (dist / g.dist), 1, MAX_ZOOM);
      const r = stageRef.current.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const ratio = ns / g.view.s;
      setTransform(
        ns,
        (mid.x - cx) - ((g.mid.x - cx) - g.view.x) * ratio,
        (mid.y - cy) - ((g.mid.y - cy) - g.view.y) * ratio,
        false
      );
      return;
    }

    if (pointers.current.size === 1 && viewRef.current.s > 1 && p.moved) {
      setDragging(true);
      const { s, x, y } = viewRef.current;
      setTransform(s, x + (e.clientX - prevX), y + (e.clientY - prevY), false);
    }
  };

  const endPointer = (e) => {
    const p = pointers.current.get(e.pointerId);
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinch.current = null;
    setDragging(false);
    if (!p || p.moved || p.pinched || e.type === "pointercancel") return;

    const now = performance.now();
    if (now - p.time > 400) return;
    if (p.onImage) {
      // Double-click / double-tap toggles zoom at that spot.
      const last = lastTap.current;
      if (now - last.time < 320 && Math.hypot(e.clientX - last.x, e.clientY - last.y) < 30) {
        lastTap.current = { time: 0, x: 0, y: 0 };
        if (viewRef.current.s > 1) setTransform(1, 0, 0, true);
        else zoomAt(2.5, e.clientX, e.clientY, true);
      } else {
        lastTap.current = { time: now, x: e.clientX, y: e.clientY };
      }
    } else if (viewRef.current.s === 1) {
      onClose();   // tap on the empty background
    }
  };

  const zoomed = view.s > 1;

  return (
    <div className="sh-lb" role="dialog" aria-modal="true" aria-label={`${name} — image viewer`} ref={dialogRef}>
      <div className="sh-lb-bar">
        <span className="sh-lb-count" aria-live="polite">{index + 1} / {count}</span>
        <button className="sh-lb-btn" onClick={() => zoomBy(1 / 1.6)} disabled={!zoomed} aria-label="Zoom out">−</button>
        <button className="sh-lb-btn" onClick={() => zoomBy(1.6)} disabled={view.s >= MAX_ZOOM} aria-label="Zoom in">+</button>
        <button className="sh-lb-btn" onClick={onClose} aria-label="Close viewer" data-autofocus>×</button>
      </div>
      <div
        className={`sh-lb-stage${zoomed ? " is-zoomed" : ""}${dragging ? " is-dragging" : ""}`}
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endPointer}
        onPointerCancel={endPointer}
      >
        <img
          key={current.src}
          ref={imgRef}
          src={current.src}
          alt={`${name} — ${current.label}`}
          draggable={false}
          style={{
            transform: `translate(${view.x}px, ${view.y}px) scale(${view.s})`,
            transition: view.smooth ? "transform 0.28s cubic-bezier(0.22, 0.61, 0.36, 1)" : "none",
          }}
        />
      </div>
      {count > 1 && (
        <>
          <button className="sh-lb-btn sh-lb-nav sh-lb-prev" onClick={() => go(-1)} aria-label="Previous photo">←</button>
          <button className="sh-lb-btn sh-lb-nav sh-lb-next" onClick={() => go(1)} aria-label="Next photo">→</button>
        </>
      )}
    </div>
  );
}

/* One large photo with a row of thumbnails underneath (arrows, thumbnails and the left/right keys
   switch photos; broken images drop out). Clicking the large photo opens the zoom viewer. */
function Gallery({ product }) {
  const allViews = useMemo(() => getViews(product), [product]);
  const [failed, setFailed] = useState([]);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(null);
  const views = useMemo(() => allViews.filter(v => !failed.includes(v.src)), [allViews, failed]);
  const markFailed = useCallback((src) => setFailed(f => (f.includes(src) ? f : [...f, src])), []);
  const close = useCallback(() => setOpen(null), []);
  const showFromViewer = useCallback((i) => { setOpen(i); setActive(i); }, []);

  const count = views.length;
  const index = Math.min(active, Math.max(count - 1, 0));
  const current = views[index];
  const step = (dir) => setActive((index + dir + count) % count);
  const onKeyDown = (e) => {
    if (count < 2) return;
    if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
    if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
  };

  if (count === 0) {
    return (
      <div className="sh-gallery">
        <div className="sh-stage"><div className="sh-img-fallback">Photography coming soon</div></div>
      </div>
    );
  }

  return (
    <>
      <div className="sh-gallery" onKeyDown={onKeyDown}>
        <div className="sh-stage">
          <button
            className="sh-stage-btn"
            onClick={() => setOpen(index)}
            aria-label={`Zoom: ${product.name} — ${current.label}`}
          >
            <FitImage key={current.src} src={current.src} alt="" loading="eager" onError={markFailed} />
          </button>
          {count > 1 && (
            <>
              <button className="sh-stage-nav sh-stage-prev" onClick={() => step(-1)} aria-label="Previous photo">←</button>
              <button className="sh-stage-nav sh-stage-next" onClick={() => step(1)} aria-label="Next photo">→</button>
              <span className="sh-stage-count" aria-live="polite">{index + 1} / {count}</span>
            </>
          )}
        </div>
        {count > 1 && (
          <div className="sh-thumbs">
            {views.map((v, i) => (
              <button
                key={v.src}
                className="sh-thumb"
                aria-current={i === index}
                aria-label={`Show ${v.label} (${i + 1} of ${count})`}
                onClick={() => setActive(i)}
              >
                <FitImage src={v.src} alt="" fill={0.9} onError={markFailed} />
              </button>
            ))}
          </div>
        )}
      </div>
      {open !== null && views[open] && (
        <Lightbox views={views} index={open} name={product.name} onClose={close} onIndex={showFromViewer} />
      )}
    </>
  );
}

/* ─────────────────────────── Detail page ─────────────────────────── */

function DetailPage({ product, onBack, onOpen }) {
  const paragraphs = (product.longDescription || product.description || "").split("\n\n").filter(Boolean);
  const dims = [["Width", product.w], ["Height", product.h], ["Depth", product.d]].filter(([, v]) => v != null && v !== "");
  const finishes = Array.isArray(product.finishes) ? product.finishes : [];
  const related = useMemo(
    () => PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3),
    [product]
  );
  const enquiry = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Enquiry: ${product.name}`)}`;
  const enquiryWhatsApp = `https://wa.me/${PHONE_DIGITS}?text=${encodeURIComponent(`Hello, I'm interested in the ${product.name}.`)}`;

  return (
    <>
      <nav className="sh-wrap sh-crumbs" aria-label="Breadcrumb">
        <button onClick={onBack}>Catalogue</button>
        {product.category && (<><span aria-hidden="true">›</span><span>{product.category}</span></>)}
        <span aria-hidden="true">›</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <div className="sh-wrap sh-detail">
        <Gallery key={product.id} product={product} />

        <div className="sh-info">
          <h1 className="sh-title">{product.name}</h1>
          <div className="sh-mat">
            {product.material && (
              <>
                <span className="sh-dot" style={{ background: swatch(product.material) }} />
                <span>{product.material}</span>
              </>
            )}
            {product.tag && <span style={{ marginLeft: 6 }}><Tag label={product.tag} /></span>}
          </div>

          <div className="sh-prose">
            {paragraphs.map((para, i) => <p key={i}>{para}</p>)}
          </div>

          <div className="sh-specs">
            <div className="sh-specs-grid">
              {dims.length > 0 && (
                <Spec label="Dimensions">
                  <div className="sh-dims-lg">
                    {dims.map(([l, v]) => (
                      <div key={l}><b>{v}<small>cm</small></b><span>{l}</span></div>
                    ))}
                  </div>
                </Spec>
              )}
              {product.lead && (
                <Spec label="Lead time"><p className="sh-spec-text sh-spec-strong">{product.lead}</p></Spec>
              )}
              {(product.material || product.frame) && (
                <Spec label="Material">
                  {product.material && <p className="sh-spec-text">{product.material}</p>}
                  {product.frame && <p className="sh-spec-text">{cap(product.frame)} frame</p>}
                </Spec>
              )}
              {product.fabric && (
                <Spec label="Fabric"><p className="sh-spec-text">{cap(product.fabric)}</p></Spec>
              )}
              {finishes.length > 0 && (
                <Spec label="Available finishes" wide>
                  <div className="sh-chips">
                    {finishes.map(f => <span className="sh-chip" key={f}>{f}</span>)}
                  </div>
                </Spec>
              )}
              {product.care && (
                <Spec label="Care" wide><p className="sh-spec-text">{product.care}</p></Spec>
              )}
            </div>
            <div className="sh-actions">
              <a className="sh-btn sh-btn-block" href={enquiry}>Enquire about this piece</a>
              {PHONE_DIGITS.length > 0 && (
                <a className="sh-btn sh-btn-outline sh-btn-block" href={enquiryWhatsApp} target="_blank" rel="noopener noreferrer">
                  Enquire on WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="sh-wrap sh-related" aria-labelledby="related-title">
          <h2 id="related-title" className="sh-label" style={{ marginBottom: 28 }}>Also in {product.category}</h2>
          <div className="sh-grid">
            {related.map(p => <ProductCard key={p.id} product={p} onOpen={onOpen} />)}
          </div>
        </section>
      )}
    </>
  );
}

/* ─────────────────────────── Catalogue ─────────────────────────── */

/* Hero: owns the slideshow state so only the hero re-renders (never the rest of the page).
   The headline sits on a dark overlay; the 1.2s fade lives in the CSS and is much shorter than
   HERO_INTERVAL_MS, so each fade finishes before the next slide. */
function Hero() {
  const slides = useMemo(() => HERO_SLIDES.filter(slide => slide.src), []);
  const count = slides.length;
  const [state, setState] = useState({ index: 0, prev: null });

  useEffect(() => {
    if (count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(
      () => setState(s => ({ index: (s.index + 1) % count, prev: s.index })),
      HERO_INTERVAL_MS
    );
    return () => clearInterval(id);
  }, [count]);

  // Preload the next image so the fade never starts on a blank frame.
  useEffect(() => {
    if (count < 2) return;
    const img = new Image();
    img.src = slides[(state.index + 1) % count].src;
  }, [state.index, count, slides]);

  const current = slides[state.index];
  const prev = state.prev != null ? slides[state.prev] : null;

  return (
    <section className="sh-hero" aria-label="Sahem Hromos">
      {current && (
        <div className="sh-hero-media">
          {prev && <SmartImage key={state.prev} src={prev.src} alt={prev.alt || ""} loading="eager" />}
          <SmartImage
            key={state.index}
            src={current.src}
            alt={current.alt || ""}
            loading="eager"
            className={prev ? "sh-hero-in" : undefined}
          />
        </div>
      )}
      <div className="sh-hero-inner">
        <div className="sh-hero-copy">
          <h1 className="sh-hero-title">Furniture with a sense of permanence.</h1>
        </div>
        <div className="sh-hero-foot">
          <span className="sh-hero-tag">Designed for everyday living</span>
          <a className="sh-hero-scroll" href="#home-collection">Scroll to explore <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Home ─────────────────────────── */

function HomePage({ onNavigate }) {
  const categories = useMemo(
    () => CATEGORIES.filter(c => c !== "All").map(cat => {
      const items = PRODUCTS.filter(p => p.category === cat);
      const chosen = items.find(p => p.id === CATEGORY_COVER_IDS[cat]) || items.find(p => getCardImage(p));
      return { cat, count: items.length, cover: chosen ? getCardImage(chosen) : null };
    }).filter(c => c.count > 0),
    []
  );

  return (
    <>
      <Hero />

      <section className="sh-home sh-home-collection" id="home-collection" aria-labelledby="home-collection-title">
        <div className="sh-home-grid">
          <div>
            <p className="sh-home-eyebrow">01 / The collection</p>
            <h2 className="sh-home-title" id="home-collection-title">Considered pieces.</h2>
          </div>
          <div className="sh-cat-tiles">
            {categories.map(c => (
              <button key={c.cat} className="sh-cat-tile" onClick={() => onNavigate("catalogue", { category: c.cat })}>
                <span className="sh-cat-tile-media">
                  <FitImage src={c.cover} alt="" aspect={0.8} fill={0.8} />
                </span>
                <span className="sh-cat-tile-name">{c.cat}</span>
                <span className="sh-cat-tile-count">{c.count} {c.count === 1 ? "piece" : "pieces"}</span>
              </button>
            ))}
          </div>
          <div className="sh-home-aside">
            <h3>Made to belong.</h3>
            <button className="sh-link-arrow" onClick={() => onNavigate("catalogue")}>Explore the catalogue →</button>
          </div>
        </div>
      </section>

      <section className="sh-details" aria-labelledby="home-details-title">
        <div className="sh-details-copy">
          <p className="sh-home-eyebrow">02 / Materials &amp; details</p>
          <h2 className="sh-home-title" id="home-details-title">A closer look at what matters.</h2>
          <p className="sh-details-tags">Wood · Texture · Craftsmanship</p>
          <button className="sh-link-arrow" onClick={() => onNavigate("materials")}>Explore materials →</button>
        </div>
        <div className="sh-details-media"><SmartImage src={HOME_IMAGES.details} alt="" /></div>
      </section>

      <section className="sh-philosophy" aria-labelledby="home-philosophy-title">
        <div className="sh-philosophy-copy">
          <p className="sh-home-eyebrow">03 / Our philosophy</p>
          <h2 className="sh-home-title" id="home-philosophy-title">Made slowly. Made to last.</h2>
          <p className="sh-philosophy-sign">Sahem Hromos — Gostivar</p>
        </div>
        <div className="sh-philosophy-media"><SmartImage src={HOME_IMAGES.philosophy} alt="" /></div>
      </section>
    </>
  );
}

/* ─────────────────────────── Catalogue ─────────────────────────── */

function CataloguePage({ onOpen, initialCategory }) {
  const [category, setCategory] = useState(initialCategory || "All");
  const [sortBy, setSortBy] = useState("Featured");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = PRODUCTS.filter(p =>
      (category === "All" || p.category === category) &&
      (!q || p.name.toLowerCase().includes(q))
    );
    if (sortBy === "Name A–Z") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    else if (sortBy === "Category") list = [...list].sort((a, b) => a.category.localeCompare(b.category));
    return list;
  }, [category, sortBy, search]);

  const reset = () => { setCategory("All"); setSearch(""); setSortBy("Featured"); };

  return (
    <>

      <div className="sh-cat" id="collection">
        <h1 className="sh-section-title">Catalogue</h1>

        <aside className="sh-sidebar" aria-label="Filters">
          <label className="sh-vh" htmlFor="search">Search</label>
          <input
            id="search"
            className="sh-search"
            type="search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by name"
          />
          <div className="sh-cats" role="group" aria-label="Category">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className="sh-cat-btn"
                aria-pressed={category === cat}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </aside>

        <section className="sh-results" aria-label="Products">
          <div className="sh-toolbar">
            <span className="sh-count" role="status">
              <b>{filtered.length}</b> {filtered.length === 1 ? "piece" : "pieces"}
            </span>
            <div className="sh-pills" role="group" aria-label="Sort by">
              {SORT_OPTIONS.map(opt => (
                <button key={opt} className="sh-pill" aria-pressed={sortBy === opt} onClick={() => setSortBy(opt)}>
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="sh-empty">
              <p>No pieces match your search.</p>
              <button className="sh-btn" onClick={reset}>Clear filters</button>
            </div>
          ) : (
            <div className="sh-grid">
              {filtered.map(p => <ProductCard key={p.id} product={p} onOpen={onOpen} />)}
            </div>
          )}
        </section>
      </div>
    </>
  );
}

/* ─────────────────────────── About ─────────────────────────── */

/* Photos for the About page. To add one: import it at the top of this file
   (e.g. import factory1 from "./images/about/factory1.jpg";) and put it in `src`.
   Add or remove lines freely; until a photo is set, its tile shows "Image coming soon". */
const ABOUT_PHOTOS = [
  { src: null, caption: "The factory" },
  { src: null, caption: "Inside the workshop" },
  { src: null, caption: "The showroom" },
];

function AboutPage({ onNavigate }) {
  return (
    <>
      <div className="sh-wrap sh-page-head">
        <p className="sh-eyebrow">About us</p>
        <h1 className="sh-h1" style={{ maxWidth: 700 }}>From a garage to a factory</h1>
        <p className="sh-lead" style={{ maxWidth: 620 }}>
          Sahem Hromos started small, in a garage. Our founder had just finished his degree in chemistry and put it to work making wall paints by hand, selling them himself at local bazaars.
        </p>
      </div>

      <div className="sh-wrap sh-story">
        <div>
          <h2 className="sh-label">Our story</h2>
          <p>The money from those paints went into a bigger step: a factory in Gostivar, where he moved from paint to furniture, starting with chairs.</p>
          <p>Today that same factory is home to a team of more than 30 people, working on everything from the wooden frames to the upholstery. We are a manufacturer, not a reseller, and we don't keep shelves of ready-made stock.</p>
        </div>
        <div>
          <h2 className="sh-label">Made to order</h2>
          <p>Every piece is made to order, starting when you place it, so it's built specifically for your project. You choose the fabric and the wood finish that suit your space, and we make each piece to match, whether you need a single armchair or seating for an entire restaurant or hotel.</p>
          <p>Because every order is made from scratch, each product page shows its expected lead time. Visit our showroom in Gostivar, Gorna Banjica, to see the materials in person, or get in touch and we'll help you choose.</p>
        </div>
      </div>

      <section className="sh-wrap sh-values" aria-labelledby="photos-title">
        <h2 id="photos-title" className="sh-label">Our factory &amp; showroom</h2>
        <div className="sh-about-photos">
          {ABOUT_PHOTOS.map((ph, i) => (
            <figure className="sh-about-photo" key={i}>
              <div className="sh-about-photo-media">
                <SmartImage src={ph.src} alt={ph.caption} />
              </div>
              {ph.caption && <figcaption>{ph.caption}</figcaption>}
            </figure>
          ))}
        </div>
      </section>

      <div className="sh-wrap sh-cta">
        <button className="sh-btn" onClick={() => onNavigate("catalogue")}>Browse the catalogue</button>
      </div>
    </>
  );
}

/* ─────────────────────────── Materials ─────────────────────────── */

const chipStyle = (s) => ({
  backgroundColor: s.color,
  ...(s.image ? { backgroundImage: `url("${s.image}")` } : null),
});

/* Products listed in a swatch's `examples`, matched by name (case doesn't matter). */
function findExamples(names = []) {
  return names
    .map((n) => PRODUCTS.find((p) => p.name?.toLowerCase() === String(n).toLowerCase()))
    .filter(Boolean);
}

/* A full-width photo band between material groups: image only, no text. */
function MaterialFeature({ f }) {
  const fallback = f.fallbackFrom
    .flatMap((id) => MATERIAL_GROUPS.find((g) => g.id === id)?.swatches || [])
    .slice(0, 12);
  return (
    <section className="sh-mt-band" aria-label={f.alt}>
      <div className="sh-mt-band-media">
      {f.photo ? (
        <img src={f.photo} alt={f.alt} loading="lazy" decoding="async" />
      ) : (
        <div className="sh-mt-band-grid" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => fallback[i % fallback.length]).map((sw, i) => (
            <span key={i} style={chipStyle(sw)} />
          ))}
        </div>
      )}
      </div>
    </section>
  );
}

function MaterialsPage({ onNavigate, onOpen }) {
  const [active, setActive] = useState(MATERIAL_GROUPS[0]?.id);
  // Which tile is picked in each group (only for groups whose tiles have chair examples).
  const [picked, setPicked] = useState(() => {
    const start = {};
    MATERIAL_GROUPS.forEach((g) => {
      const first = g.swatches.find((s) => findExamples(s.examples).length > 0);
      if (first) start[g.id] = first.name;
    });
    return start;
  });

  // Underline the sub-nav item for the section currently on screen.
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.dataset.group); }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    MATERIAL_GROUPS.forEach((g) => {
      const el = document.getElementById(`materials-${g.id}`);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const jump = (id) => document.getElementById(`materials-${id}`)?.scrollIntoView({ block: "start" });

  return (
    <>
      <header className="sh-mt-intro">
        <p className="sh-home-eyebrow">Materials &amp; details</p>
        <h1 className="sh-home-title">Made to order, down to the grain.</h1>
        <p className="sh-lead">
          Every piece is built in our Gostivar workshop. Choose the wood, the finish and the fabric,
          and we'll make it for your space.
        </p>
      </header>

      <nav className="sh-mt-subnav" aria-label="Materials">
        {MATERIAL_GROUPS.map((g) => (
          <button key={g.id} aria-current={active === g.id ? "true" : undefined} onClick={() => jump(g.id)}>
            {g.label}
          </button>
        ))}
      </nav>

      {MATERIAL_GROUPS.map((g, i) => {
        const feature = MATERIAL_FEATURES.find((f) => f.after === g.id);
        const cols = g.swatches.length > 6 ? 4 : 3;
        const pickedSwatch = g.swatches.find((s) => s.name === picked[g.id]);
        const exampleItems = pickedSwatch ? findExamples(pickedSwatch.examples) : [];
        return [
          <section
            key={g.id}
            id={`materials-${g.id}`}
            data-group={g.id}
            className={`sh-home sh-mt-group${i === 0 ? " is-soft" : ""}`}
            aria-labelledby={`materials-${g.id}-title`}
          >
            <div className="sh-home-grid">
              <div>
                <p className="sh-home-eyebrow">{String(i + 1).padStart(2, "0")} / {g.label}</p>
                <h2 className="sh-home-title" id={`materials-${g.id}-title`}>{g.title}</h2>
              </div>

              <ul className="sh-mt-tiles" style={{ "--cols": cols }}>
                {g.swatches.map((s) => {
                  const hasExamples = findExamples(s.examples).length > 0;
                  const inner = (
                    <>
                      <span className="sh-mt-tile-media"><span style={chipStyle(s)} /></span>
                      <span className="sh-mt-tile-name">{s.name}</span>
                      {s.note && <span className="sh-mt-tile-note">{s.note}</span>}
                    </>
                  );
                  return (
                    <li key={s.name}>
                      {hasExamples ? (
                        <button
                          className="sh-mt-tile"
                          aria-pressed={picked[g.id] === s.name}
                          onClick={() => setPicked((p) => ({ ...p, [g.id]: s.name }))}
                        >
                          {inner}
                        </button>
                      ) : (
                        <div className="sh-mt-tile">{inner}</div>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="sh-home-aside">
                {g.aside && <h3>{g.aside}</h3>}
                <p className="sh-mt-text">{g.text}</p>
                {g.footnote && <p className="sh-mt-foot">{g.footnote}</p>}
                {g.link ? (
                  <a className="sh-link-arrow" href={g.link.href} target="_blank" rel="noopener noreferrer">{g.link.label}</a>
                ) : (
                  <button className="sh-link-arrow" onClick={() => onNavigate("contact")}>Request samples →</button>
                )}
              </div>
            </div>

            {exampleItems.length > 0 && (
              <div className="sh-mt-examples">
                <p className="sh-label">Shown in {pickedSwatch.name}</p>
                <div className="sh-mt-examples-grid">
                  {exampleItems.map((p) => (
                    <button key={p.id} className="sh-mt-example" onClick={() => onOpen(p)}>
                      <span className="sh-mt-example-media">
                        <FitImage src={getCardImage(p)} alt="" fill={0.82} />
                      </span>
                      <span className="sh-mt-example-name">{p.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </section>,
          feature && <MaterialFeature key={`${g.id}-feature`} f={feature} />,
        ];
      })}

      <section className="sh-mt-cta" aria-labelledby="materials-cta-title">
        <p className="sh-home-eyebrow">Samples</p>
        <h2 className="sh-home-title" id="materials-cta-title">See it and touch it before you choose.</h2>
        <p className="sh-mt-cta-text">
          Tell us about your project and we'll send wood, finish and fabric samples. Or visit our
          showroom in Gostivar.
        </p>
        <button className="sh-btn" onClick={() => onNavigate("contact")}>Request samples</button>
      </section>
    </>
  );
}

/* ─────────────────────────── Contact ─────────────────────────── */

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");
  const [sentVia, setSentVia] = useState(null);
  const hasPhone = PHONE_DIGITS.length > 0;

  const update = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

  /* There is no server endpoint, so both options hand the message to the
     visitor's own app (email or WhatsApp) instead of pretending it was delivered. */
  const send = (via) => {
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();
    if (!name || !message || (via === "email" && !email)) {
      setError(via === "email"
        ? "Please fill in your name, email and message."
        : "Please fill in your name and message.");
      return;
    }
    setError("");
    if (via === "email") {
      const subject = encodeURIComponent(`Message from ${name}`);
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    } else {
      const text = encodeURIComponent(`Hello, I'm ${name}. ${message}${email ? `\n\n${email}` : ""}`);
      window.open(`https://wa.me/${PHONE_DIGITS}?text=${text}`, "_blank", "noopener");
    }
    setSentVia(via);
  };

  const handleSubmit = (e) => { e.preventDefault(); send("email"); };

  return (
    <>
      <div className="sh-wrap sh-page-head">
        <p className="sh-eyebrow">Get in touch</p>
        <h1 className="sh-h1" style={{ maxWidth: 700 }}>Let's talk furniture</h1>
        <p className="sh-lead">Questions about a piece, custom sizing, materials, or an order — send us a note by email{hasPhone ? " or WhatsApp" : ""} and we'll get back to you within a couple of days.</p>
      </div>

      <div className="sh-wrap sh-contact">
        <div className="sh-form">
          {sentVia ? (
            <div className="sh-sent" role="status">
              <h2>{sentVia === "email" ? "Your email is ready." : "Your WhatsApp message is ready."}</h2>
              <p>
                {sentVia === "email"
                  ? <>Your email app should have opened with your message. If it didn't, write to us at {CONTACT_EMAIL}.</>
                  : <>WhatsApp should have opened with your message. If it didn't, message us on {CONTACT_PHONE}.</>}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="sh-field">
                <label htmlFor="c-name">Name</label>
                <input id="c-name" className="sh-input" autoComplete="name" required value={form.name} onChange={update("name")} placeholder="Your full name" />
              </div>
              <div className="sh-field">
                <label htmlFor="c-email">Email</label>
                <input id="c-email" className="sh-input" type="email" autoComplete="email" required value={form.email} onChange={update("email")} placeholder="you@example.com" />
              </div>
              <div className="sh-field">
                <label htmlFor="c-message">Message</label>
                <textarea id="c-message" className="sh-input" required value={form.message} onChange={update("message")} placeholder="Tell us what you're looking for…" />
              </div>
              {error && <p className="sh-error" role="alert">{error}</p>}
              <div className="sh-actions">
                <button type="submit" className="sh-btn sh-btn-block">Send by email</button>
                {hasPhone && (
                  <>
                    <button type="button" className="sh-btn sh-btn-outline sh-btn-block" onClick={() => send("whatsapp")}>
                      Send on WhatsApp
                    </button>
                    <p className="sh-actions-note">Email isn't needed for WhatsApp.</p>
                  </>
                )}
              </div>
            </form>
          )}
        </div>

        <div>
          <div className="sh-detail-item">
            <div className="sh-label">Factory &amp; Showroom</div>
            <p>
              {ADDRESS_LINES.map((line, i) => <span key={i}>{line}<br /></span>)}
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">Get directions</a>
            </p>
          </div>
          <div className="sh-detail-item"><div className="sh-label">Email</div><p><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p></div>
          {hasPhone && (
            <div className="sh-detail-item">
              <div className="sh-label">Phone / WhatsApp</div>
              <p>
                <a href={`tel:+${PHONE_DIGITS}`}>{CONTACT_PHONE}</a>
                <br />
                <a href={`https://wa.me/${PHONE_DIGITS}`} target="_blank" rel="noopener noreferrer">Message on WhatsApp</a>
              </p>
            </div>
          )}
          <div className="sh-detail-item"><div className="sh-label">Response time</div><p>Usually within 2 business days</p></div>
        </div>
      </div>
    </>
  );
}

/* ─────────────────────────── Root / router ─────────────────────────── */

const PAGE_TITLES = {
  home: "Sahem Hromos — Furniture",
  catalogue: "Catalogue — Sahem Hromos",
  materials: "Materials — Sahem Hromos",
  about: "About — Sahem Hromos",
  contact: "Contact — Sahem Hromos",
};

const safeHistory = (method, state) => {
  try { window.history[method](state, "", window.location.href); } catch { /* history unavailable */ }
};

export default function App() {
  const [route, setRoute] = useState({ page: "home", productId: null, category: null });

  // Fonts and global styles are loaded once for the whole app.
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Sans:wght@300;400;500&display=swap";
    document.head.appendChild(link);
    safeHistory("replaceState", { page: "home", productId: null, category: null });
    return () => link.remove();
  }, []);

  // Browser Back / Forward.
  useEffect(() => {
    const onPop = (e) => setRoute(e.state?.page ? e.state : { page: "home", productId: null, category: null });
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const product = useMemo(
    () => (route.productId != null ? PRODUCTS.find(p => p.id === route.productId) : null),
    [route.productId]
  );

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = product ? `${product.name} — Sahem Hromos` : PAGE_TITLES[route.page] || PAGE_TITLES.home;
  }, [route.page, product]);

  const go = useCallback((next, options) => {
    setRoute(current => {
      if (current.page === next && current.productId == null && !options?.category) return current;
      const state = { page: next, productId: null, category: options?.category || null };
      safeHistory("pushState", state);
      return state;
    });
  }, []);

  const openProduct = useCallback((p) => {
    const state = { page: "catalogue", productId: p.id };
    safeHistory("pushState", state);
    setRoute(state);
  }, []);

  const back = useCallback(() => {
    if (window.history.state?.productId != null) window.history.back();
    else setRoute({ page: "catalogue", productId: null, category: null });
  }, []);

  let content;
  if (product) content = <DetailPage product={product} onBack={back} onOpen={openProduct} />;
  else if (route.page === "materials") content = <MaterialsPage onNavigate={go} onOpen={openProduct} />;
  else if (route.page === "about") content = <AboutPage onNavigate={go} />;
  else if (route.page === "contact") content = <ContactPage />;
  else if (route.page === "catalogue") content = <CataloguePage key={route.category || "all"} initialCategory={route.category} onOpen={openProduct} />;
  else content = <HomePage onNavigate={go} />;

  return (
    <>
      <style>{STYLES}</style>
      <Layout page={route.page} onNavigate={go}>{content}</Layout>
    </>
  );
}