# ChronoVault — Fine Timepieces

A premium watch showcase website featuring 50 curated timepieces across five legendary watchmaking houses. Built with vanilla HTML, CSS, and JavaScript.

---

## Pages

| Page | File | Description |
|---|---|---|
| Home | `index.html` | Hero section, brand cards, Omega spotlight, featured watches |
| Collection | `collection.html` | Full 50-watch grid with brand filters and search |
| Brands | `brands.html` | Deep-dive into each of the five maisons |
| Story | `story.html` | Scrollytelling brand narrative with video background |
| Favourites | `favourites.html` | Saved watches pulled from localStorage |
| Contact | `contact.html` | Contact form, WhatsApp, address, and FAQ |

---

## Structure

```
watch/
├── index.html
├── collection.html
├── brands.html
├── story.html
├── favourites.html
├── contact.html
├── css/
│   └── style.css          # Master stylesheet
├── js/
│   ├── main.js            # Navbar, modal, favourites, search, animations
│   └── watches-data.js    # Data for all 50 watches
└── assets/
    ├── img/
    │   ├── rolex-daytona.jpg
    │   └── watches-collection.jpg
    └── video/
        ├── hero-video.mp4
        └── story-video.mp4
```

Watch images (50+) are stored in the root directory alongside the HTML files.

---

## Features

- **50 watches** across Omega, Rolex, Richard Mille, Patek Philippe, and TAG Heuer
- **Glassmorphism modal** — click any watch card to open a detailed view with specs, buy links, and reviews
- **Brand filter** on the collection page
- **Favourites** — save watches to localStorage, view combined collection value
- **Search** — press the search icon or hit Enter to search by name or brand
- **Scroll reveal animations** via IntersectionObserver
- **Hero particle canvas** powered by Three.js
- **Sticky video scrollytelling** on the Story page
- **Fully responsive** — mobile nav, stacked layouts on small screens

---

## Brands

| Brand | Est. | Watches |
|---|---|---|
| Omega | 1848 | 10 |
| Rolex | 1905 | 10 |
| Richard Mille | 2001 | 10 |
| Patek Philippe | 1839 | 10 |
| TAG Heuer | 1860 | 10 |

---

## Running Locally

No build step required. Open any `.html` file directly in a browser:

```
open index.html
```

Or serve with any static file server:

```bash
npx serve .
```

---

## Dependencies (CDN)

- [Font Awesome 6.5](https://fontawesome.com) — icons
- [Three.js r134](https://threejs.org) — hero particle canvas
- [Google Fonts](https://fonts.google.com) — Cormorant Garamond, Playfair Display, Inter, Montserrat

---

## Contact Info

- **Email:** hello@chronovault.com
- **WhatsApp:** +1 800 647 4456
- **Address:** 76 132 Street, Vancouver, Canada
