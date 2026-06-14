# Digesh — Luxury Textile House

A static, multilingual, theme-aware marketing website for **Digesh**, a luxury textile
house in Istanbul. Built to a high-end, editorial standard inspired by Schoeller, with a
scroll-scrubbed hero video, elegant scroll animations, light/dark themes, and full
Turkish / English / Arabic support (including right-to-left layout for Arabic).

---

## Highlights

- **5 pages** — Home, Collections, Technology, Atelier (About), Contact.
- **Tri-lingual** — Turkish 🇹🇷 · English 🇬🇧 · Arabic 🇸🇦, switched by flag icons. All copy
  lives in one dictionary (`assets/js/i18n.js`) so every language stays consistent. Arabic
  flips the whole site to RTL and switches to Arabic typefaces.
- **Light / dark theme** — toggled by a sun/moon icon; remembers the visitor's choice and
  respects the OS preference on first visit. No flash of the wrong theme on load.
- **Scroll-scrub hero video** — on desktop the hero video plays as you scroll; on touch
  devices and for visitors who prefer reduced motion it gracefully falls back to a muted
  autoplay loop.
- **Performance** — pre-compiled, minified CSS (~24 KB); source images optimized to
  WebP + JPEG; lazy-loaded imagery; fonts loaded with `display=swap`.
- **Accessible** — skip link, keyboard focus styles, ARIA labels, semantic landmarks,
  `prefers-reduced-motion` support, alt text, and `lang`/`dir` handling.
- **No build step required to host.** The compiled CSS is committed.

---

## Viewing the site

Just open `index.html` in a browser, or serve the folder (recommended, so the video and
fonts load over HTTP):

```bash
cd website
python3 -m http.server 8080
# then visit http://localhost:8080
```

Deploy by uploading the `website/` folder to any static host (Netlify, Vercel, Cloudflare
Pages, GitHub Pages, or classic cPanel hosting). No server-side runtime is needed.

---

## Project structure

```
website/
├── index.html              Home (scroll-scrub hero video)
├── collections.html        The five collections
├── technology.html         Material science / fabric technology
├── about.html              Atelier & brand story
├── contact.html            Enquiry form + atelier details
├── assets/
│   ├── css/app.css         Compiled, minified Tailwind (committed — no build needed)
│   ├── js/
│   │   ├── i18n.js         TR/EN/AR dictionary + locale engine
│   │   └── main.js         Theme, menu, reveals, hero video, forms
│   ├── img/                Optimized WebP + JPEG imagery, logos, favicons
│   └── video/hero.mp4      Hero video
├── src/
│   ├── input.css           Tailwind source + design tokens (edit, then rebuild)
│   └── optimize_assets.py  Re-generates optimized imagery from originals
├── tailwind.config.js      Brand theme (colors, fonts, animations)
└── package.json            Build scripts
```

---

## Editing content (no developer needed for copy)

All visible text is in **`assets/js/i18n.js`**, organized by key. Each key has a `tr`,
`en`, and `ar` value. Find the key and edit all three so the languages stay in sync — for
example:

```js
"home.hero.title": "The Material<br>of Distinction",   // en
"home.hero.title": "Ayrıcalığın<br>Dokusu",            // tr
"home.hero.title": "نسيجُ<br>التميّز",                  // ar
```

The English text written directly in the HTML is the fallback shown if JavaScript is
disabled; the dictionary is the source of truth at runtime.

> **Placeholder content:** the marketing copy, the founding year (1986), statistics,
> address, phone (+90 212 219 86 00) and email (atelier@digesh.com) are tasteful
> placeholders — replace them with Digesh's real details before launch.

---

## Editing styles

Design tokens (colours, fonts, spacing, animations) live in `src/input.css` and
`tailwind.config.js`. After changing either, rebuild the CSS:

```bash
cd website
npm install          # first time only (installs Tailwind)
npm run build:css    # writes assets/css/app.css
# or, while editing:
npm run watch:css
```

Brand palette: navy `#0E1D46`, ivory `#F7F4EC`, gold `#B79768`.
Type: **Bodoni Moda** (display, matches the logo) + **Inter** (body); **Amiri** +
**IBM Plex Sans Arabic** for Arabic.

---

## Replacing images / video

Drop new originals next to the project and re-run the optimizer (requires Python + Pillow):

```bash
cd website
npm run optimize:img      # reads ../Products, ../Hero, ../*.png → assets/img + assets/video
```

Or simply replace files in `assets/img/` keeping the same names. Images are served as
`<picture>` with a WebP source and a JPEG fallback.

### Hero video (`assets/video/hero.mp4`)

The hero is **scroll-scrubbed**, so the video must seek to arbitrary frames smoothly. Two
properties matter most: a small file (fast load) and **frequent keyframes** (cheap seeks).
The shipped video is encoded **all-intra** (every frame is a keyframe) so any scroll
position decodes instantly, plus `+faststart` so playback can begin before it fully loads.

To re-encode a new clip the same way (requires `ffmpeg`), and regenerate the matching
poster from its first frame:

```bash
ffmpeg -y -i NEW_CLIP.mp4 -an \
  -vf "scale=1280:-2:flags=lanczos,format=yuv420p" \
  -c:v libx264 -profile:v high -preset slow -crf 29 \
  -x264-params "keyint=1:min-keyint=1:scenecut=0" -movflags +faststart \
  assets/video/hero.mp4
ffmpeg -y -i assets/video/hero.mp4 -frames:v 1 -q:v 3 assets/img/texture/hero-poster.jpg
```

Keep the clip short (≈4–8 s); the full scroll of the hero maps to the clip's duration.

---

## Forms

The contact and newsletter forms are **front-end demos** — they validate input and show a
confirmation message but do not send anything yet. To make them live, point each
`<form data-demo-form>` at a backend or a form service (Formspree, Basin, Netlify Forms,
etc.) and remove the demo handler in `assets/js/main.js` if needed.

---

## Browser support

Modern evergreen browsers (Chrome, Safari, Firefox, Edge). Graceful degradation for
reduced-motion and no-JavaScript scenarios.
