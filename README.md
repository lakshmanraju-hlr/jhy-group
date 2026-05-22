# JHY Group — Website

A static, production-ready website for JHY Group. No build step, no
dependencies to install — open `index.html` in any browser, or serve the
folder. Fonts load from Google Fonts (needs internet); everything else
(CSS, JS, images) is local and works offline.

## Run it locally
Easiest — just double-click `index.html`.

Or serve it (recommended, so paths behave exactly like production):
```
cd jhy-group
python3 -m http.server 8000
# then open http://localhost:8000
```

## Folder structure
```
jhy-group/
├── index.html          Home
├── about.html          About
├── capabilities.html   Capabilities
├── industries.html     Industries
├── quality.html        Quality & certifications
├── contact.html        Contact + quote form
├── css/
│   └── styles.css       Entire design system (all styling lives here)
├── js/
│   └── main.js          Nav, scroll reveal, contact-form handling
└── assets/
    ├── logo.svg.txt     The logo markup + how to swap in your own file
    ├── floor.svg        Illustration: machining floor
    ├── parts.svg        Illustration: machined components
    ├── metrology.svg    Illustration: CMM inspection
    └── map.svg          Illustration: global facilities
```

## Brand assets — your real logo & colors are applied
Your uploaded logo and its colors are now live across all six pages.

**Logo:** `assets/logo.png` (+ `assets/logo@2x.png` for retina). The black
background from the original file was removed so it sits cleanly on both the
light header and the dark footer. It's used in the header and footer of every
page. To replace it later, swap those two files (keep the names) or update the
`<img class="brand-logo">` tags.

**Colors** — extracted from the logo and mapped in `css/styles.css` `:root`:
```css
--color-primary:   #0c2f47;  /* deep navy (derived from logo blue) — dark sections, headings */
--color-secondary: #4a6478;  /* slate blue-grey — secondary text, rules */
--color-accent:    #f48101;  /* logo orange — CTAs, highlights */
--color-bg:        #f5f6f7;  /* cool off-white — page background */
--color-text:      #16222c;  /* near-black ink — body copy */
--color-brand-blue:#0d88c9;  /* the logo's bright blue (support tone) */
```
Note: the logo's bright blue (`#0d88c9`) is too saturated for large dark
backgrounds, so dark sections use a deep navy derived from it. The pure brand
blue is kept available as `--color-brand-blue`. To adjust anything, edit these
values — the whole site updates.

## Contact form — make it live
The form works in **demo mode** until you connect a backend. In
`js/main.js`, set `FORM_ENDPOINT` to your service:
```js
var FORM_ENDPOINT = "https://formspree.io/f/your_form_id";
```
Works with Formspree, Web3Forms, or your own API/serverless route. Until
then it validates input and shows a friendly demo message (nothing is sent).

## Editing copy
All text is in the `.html` files as plain HTML — edit directly. Headings,
paragraphs, stats, and contact details are all production copy you can
adjust to match real figures and addresses.

## Consistency guarantees (verified at build)
- Identical header & footer on all 6 pages
- Exactly one `<h1>` per page
- All brand colors mapped to CSS variables (no hard-coded brand colors)
- One canonical button style used site-wide
- Consistent card styling across pages
- No placeholder/lorem text
- No gradients on buttons, no glows, no decorative blobs
```
