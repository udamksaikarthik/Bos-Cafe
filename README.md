# Bos Café — Website Prototype

A clean, responsive prototype website for **Bos Café**, a traditional café in the
heart of Taunton, Somerset. Built as a demo to present to the café's manager.

> **Prototype / demo only.** This is a proposed website concept created by
> Karthik Digital Services. It is **not** the official live Bos Café website,
> and it includes no real online ordering, booking or delivery.

---

## Project overview

A fast, lightweight static site that helps customers:

- Get a strong first impression of the café within seconds
- Browse the full menu (breakfasts, lunches, grills, burgers, paninis,
  jacket potatoes, sandwiches, drinks and more)
- View the actual menu-card photos (click to enlarge)
- See opening hours with **today's hours highlighted automatically**
- Find the café and get directions / call in one tap
- Read review highlights from customers

## Tech stack

- **HTML5** — semantic, accessible markup
- **CSS3** — responsive layout, custom properties, print styles
- **Vanilla JavaScript** — mobile nav, menu filter/accordion, lightbox,
  live opening-hours logic, scrollspy

No frameworks, no build tools, no dependencies. System fonts mean it works
fully offline — ideal for an in-person demo.

## Folder structure

```
Bos Cafe/
├── assets/                 # Café, food, interior & menu-card photos
│   ├── Bos Cafe Entrance Images/
│   ├── Drinks/
│   ├── Food Images/
│   ├── Interior Images/
│   └── Menu Images/
├── css/
│   └── styles.css          # All styling
├── js/
│   └── script.js           # All interactivity
├── index.html              # Structure & content
├── CLAUDE.md               # Project guidance
└── README.md               # This file
```

## How to run locally

No build step required.

**Option A — open directly**
Double-click `index.html` to open it in any modern browser.

**Option B — local server (recommended)**
```bash
# Python 3
python -m http.server 8000
# then open http://localhost:8000
```
Or use the VS Code **Live Server** extension.

## How to deploy

The site is 100% static — deploy the whole folder as-is.

**Netlify**
1. Go to <https://app.netlify.com> → "Add new site" → "Deploy manually".
2. Drag-and-drop the project folder.
3. Done — Netlify serves `index.html` automatically.
   (Or connect a Git repo with publish directory = project root, no build command.)

**GitHub Pages**
1. Push the project to a GitHub repository.
2. Repo → **Settings → Pages**.
3. Source: deploy from branch → `main` → `/ (root)` → Save.
4. The site goes live at `https://<username>.github.io/<repo>/`.

> Image file names contain spaces and mixed case. They are referenced exactly
> as stored, so they work on case-sensitive hosts (GitHub Pages) without
> renaming. If you rename any image, update its path in `index.html`
> (and `css/styles.css` for the hero/CTA backgrounds).

Any other static host (Vercel, Cloudflare Pages, Firebase Hosting, plain Apache/
Nginx) works the same way — no configuration needed.

## Features

- Sticky, mobile-friendly navigation with hamburger menu
- Floating "Call Now" button on mobile
- Smooth scrolling with sticky-header offset
- Menu category filter chips + collapsible accordion
- Click/tap to enlarge menu-card images (keyboard + swipe-free lightbox)
- Today's opening hours highlighted + live open/closed status
- Print-friendly menu ("Print menu" button)
- Responsive across mobile, tablet and desktop
- Accessible: semantic HTML, alt text, focus styles, reduced-motion support

## Notes

- Menu prices were transcribed from the café's own menu-card photos. Where a
  price was not clearly legible it shows **"Ask in café"** — nothing is invented.
  A disclaimer notes prices may vary.
- Review highlights are summarised from public customer feedback and shown for
  illustration only — not presented as individually verified testimonials.
- No Google or Tripadvisor logos are used (text-based rating cards only).

## Credits

**Prototype created by Karthik Digital Services.**
Café photography and menu-card images provided for this prototype.
