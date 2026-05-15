# CLAUDE.md — Bos Café Website Prototype

Guidance for Claude (and any developer) working in this project.

## 1. Project name
**Bos Café Website Prototype**

## 2. Purpose
A demo/prototype website created by **Karthik Digital Services** to showcase to the
manager of **Bos Café**, a traditional café in Taunton, Somerset. It is intended to
be shown in person on a laptop or phone as a proposed website concept.

> This is **not** the official live Bos Café website. It is a presentation prototype.

## 3. Tech stack
- **HTML5** — semantic structure (`index.html`)
- **CSS3** — all styling, responsive, print styles (`css/styles.css`)
- **Vanilla JavaScript** — no frameworks, no build step (`js/script.js`)

No React, Vite, Tailwind, Bootstrap, npm or external runtime dependencies.
Fonts are system fonts so the site works fully offline (important for an in-person
demo where Wi-Fi may be unreliable).

## 4. Project structure
```
Bos Cafe/
├── assets/                         # Real café photography (already provided)
│   ├── Bos Cafe Entrance Images/
│   ├── Drinks/
│   ├── Food Images/
│   ├── Interior Images/
│   └── Menu Images/                # The 3 physical menu-card photos
├── css/
│   └── styles.css                  # All styling
├── js/
│   └── script.js                   # All interactivity
├── index.html                      # Page structure & content
├── CLAUDE.md                       # This file
└── README.md                       # General documentation
```
> Note: images live in descriptive sub-folders under `assets/` (not a single
> `assets/images/` folder). `index.html` references these real paths directly,
> so all images load when opening the file or deploying as-is.

## 5. Design direction
Traditional café feel, modernised slightly. Colour palette (CSS variables in
`:root` at the top of `styles.css`):

| Token | Value | Use |
|-------|-------|-----|
| `--burgundy` / `--burgundy-deep` | `#6e1423` / `#3f0c14` | Primary, header, footer |
| `--gold` / `--gold-soft` | `#d8a328` / `#e7c25f` | Accents, buttons, highlights |
| `--cream` / `--cream-2` | `#faf3e6` / `#f3e8d3` | Page background |
| `--white` | `#ffffff` | Cards |
| `--ink` / `--ink-soft` | `#2c2420` / `#5a4f47` | Readable text |

Serif headings (Georgia) + clean sans body. Subtle hover lifts only — no heavy
animation. `prefers-reduced-motion` is respected.

## 6. Main sections (in `index.html`)
1. Header / sticky nav (logo, tagline, links, Call Now, mobile hamburger)
2. Hero (headline, CTAs, rating/info badges)
3. About / Why Visit (8 feature cards)
4. Popular menu highlights (image cards)
5. Full menu (filter chips + collapsible accordion categories)
6. Current menu card preview (click-to-enlarge lightbox)
7. Reviews / testimonials (rating cards + highlight quotes)
8. Visit Us / location (address + Open in Google Maps)
9. Opening hours (table; JS highlights today + open/closed status)
10. Contact / final CTA
11. Footer (details, prototype note, Karthik Digital Services credit)
Plus a floating "Call Now" button on mobile and an accessible lightbox.

## 7. How to run locally
No build step. Either:
- Double-click `index.html` to open it in a browser, **or**
- Serve the folder for the cleanest experience:
  - `python -m http.server 8000` → open `http://localhost:8000`
  - or VS Code "Live Server" extension

## 8. Adding or replacing images
1. Drop the new file into the relevant sub-folder under `assets/`.
2. In `index.html`, update the matching `<img src="...">` (or the `data-full`
   attribute for menu-card gallery items) to the new path.
3. Hero/CTA background images are set in `css/styles.css` (`.hero`,
   `.cta-section`) — update the `url(...)` there if changing those.
4. Always keep meaningful `alt` text. Don't stretch images — the layout uses
   `object-fit: cover` and aspect ratios; just supply a reasonably sized photo.

## 9. Prototype disclaimer
This is a **prototype/demo only**. It is not affiliated with or endorsed by Bos
Café and is not the official live site. Review highlights are summarised from
public customer feedback and shown for illustration — not presented as
individually verified testimonials. No Google/Tripadvisor logos are used
(text-based rating cards only). No real ordering/booking/delivery exists.

## 10. Future improvement ideas
- Online ordering / click & collect
- Downloadable / printable menu PDF
- Embedded interactive Google Map
- Working contact form (with a backend or form service)
- CMS / simple admin so staff can edit menu and prices
- Photo gallery expansion and seasonal specials
- Real customer review integration via an official API
- Custom web fonts + brand logo once approved by the café

## Working conventions for Claude
- Keep HTML, CSS and JS in their separate files — never inline large blocks.
- Vanilla JS only; no dependencies or build tooling.
- Preserve the existing `assets/` folder names and casing (deploy targets like
  GitHub Pages are case-sensitive).
- Do not invent menu prices. If a price is unclear use "Ask in café".
- Keep accessibility intact: semantic tags, alt text, focus states, large tap
  targets, readable contrast.
- Keep it lightweight and deployable to any static host with zero config.
