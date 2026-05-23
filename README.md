# JHY Group — Website Redesign

A static, multi-page redesign of jhygroup.net, rebuilt to match the real site's
structure, content, and branding. No build step or dependencies — open
`index.html` in a browser, or serve the folder. Fonts load from Google Fonts and
the photography loads from your live domain (both need internet); the CSS, JS,
and logos are local.

## Run locally
Double-click `index.html`, or serve it:
```
cd jhy-group
python3 -m http.server 8000   # then open http://localhost:8000
```

## Pages (all 8, matching the live site)
- index.html — Home
- about.html — About (heritage, stats, vision/mission/values, leadership)
- strengths.html — Strengths (Mould Fabrication; Sheet Metal)
- certifications.html — Quality & Certifications (ISO 9001, IATF 16949, MACE; IMS & ISO 45001 in progress)
- gallery.html — Part Gallery (filterable categories, ~18 parts)
- locations.html — Locations (India, Taiwan, USA)
- events.html — Event Gallery
- contact.html — Contact Us (form)

## Navigation
Top bar (certifications · plants · email) + main nav: Home, About,
Strengths (dropdown: All / Mould / Sheet Metal), Certifications,
Part Gallery (dropdown: All / Stampings / Over-Moulded / Cable Assembly /
Forgings & Castings / Various), Locations, Event Gallery, Contact Us (button).
Header and footer are byte-identical on every page.

## Branding
- Logo: assets/logo.png (+ logo@2x.png retina, logo-white.png for the footer).
- Colors (css/styles.css :root): orange accent #f48101, deep navy #0c2f47, from your logo.
- Font: Inter (matches the original), at comfortable sizing.

## Images — IMPORTANT
The hero, strengths, event photos and client logos are referenced from your
live domain (https://jhygroup.net/assets/...). They display anywhere with
internet but are NOT bundled in this folder. To make the site fully
self-contained (e.g. for offline use), download those files into /assets and
update the URLs in the page HTML to relative paths (e.g. assets/filename.jpg).
The page content is generated from page_content.py (IMG constant at the top).

## Contact form — make it live
Form works in demo mode until you connect a backend. In js/main.js set
`FORM_ENDPOINT` to your service (Formspree, Web3Forms, or your own route).

## Verified before shipping
- Same header & footer on every page (hash-matched)
- One H1 per page; correct heading hierarchy
- Top bar on every page
- Brand palette in CSS variables; one canonical button style
- Consistent card styles; real production content (no placeholder text)
- Footer on every page
