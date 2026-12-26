# NOVA STORE

A modern, minimalist technology and electronics accessories e-commerce storefront built with **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6+)**—with zero frameworks, bundlers, or external runtime dependencies.

## 1. Technologies Used

- **HTML5:** Semantic landmarks across 7 responsive pages.
- **CSS3:** Modular stylesheets (`variables.css`, `style.css`, `components.css`, `auth.css`, `responsive.css`) with CSS custom properties, Flexbox, Grid, and `prefers-reduced-motion` support.
- **Vanilla JavaScript (ES6+):** Modular IIFE scripts (`utils.js`, `translations.js`, `language.js`, `products.js`, `cart.js`, `auth.js`, `contact.js`, `main.js`).
- **Fonts:** Google Fonts (`Instrument Serif`, `DM Sans`, `Cairo`).

## 2. Project Structure

See [docs/PROJECT_STRUCTURE.md](docs/PROJECT_STRUCTURE.md) for the complete annotated file tree.

## 3. Running Locally

No build step or `npm install` is required.

- **Option A (Recommended):** Start any static HTTP server from the project root:
  ```bash
  python -m http.server 8080
  ```
  Then open `http://localhost:8080/` in your browser.
- **Option B:** Open `index.html` directly in Chrome, Edge, or Firefox.

## 4. Editing HTML, CSS & JavaScript

- **HTML Pages:** Root `index.html` and `pages/*.html` share the same floating glass navbar and footer structure.
- **Styles:** Edit design tokens (colors, fonts, spacing, radii) in `css/variables.css`, layout & hero styles in `css/style.css`, cards/cart/media/about hero in `css/components.css`, forms in `css/auth.css`, and breakpoints in `css/responsive.css`.
- **JavaScript:** See [docs/CODE_GUIDE.md](docs/CODE_GUIDE.md) for module responsibilities, script load order, and event flow.

## 5. Adding Products & Replacing Images

- **Add a product:** Append a product object to `window.NOVA_PRODUCTS` in `js/products.js` (documented in [docs/CODE_GUIDE.md](docs/CODE_GUIDE.md)).
- **Replace product images:** Place transparent `.webp` or `.png` cutouts inside `assets/images/products/` and update the `image` field in `js/products.js` (see [docs/ASSETS_GUIDE.md](docs/ASSETS_GUIDE.md)).

## 6. Translations (EN / AR & RTL)

- All UI copy lives in `js/translations.js` (`window.NOVA_TRANSLATIONS.en` and `window.NOVA_TRANSLATIONS.ar`).
- `js/language.js` persists the active language in `localStorage` (`nova_store_lang`) and switches `<html dir="ltr">` / `<html dir="rtl">` dynamically.

## 7. Hero Showcase, Video & Voice-Over

- **Hero Showcase:** Managed by `initHeroCarousel()` in `js/products.js` (dominant product stage, 3D pointer tilt, Prev/Next buttons, and unboxed thumbnail strip).
- **Promotional Video & Voice-Over:** Managed in `js/main.js`. `assets/videos/nova-promo.mp4` plays muted while `assets/audio/nova-arabic-vo.mp3` plays in sync via `#nova-promo-vo`, preventing duplicate audio overlap.

## 8. Shopping Cart

- Managed by `js/cart.js` (`window.NovaCart`). Stores items in `localStorage` (`nova_store_cart`), updates the navbar badge, calculates subtotal/total, and renders the slide-out cart drawer on every page.

## 9. Backend Limitations & SEO

- All authentication, contact form submission, and checkout flows are **frontend demonstrations** with no backend server or payment gateway. Full details are documented in [docs/FEATURES_AND_LIMITATIONS.md](docs/FEATURES_AND_LIMITATIONS.md).
- Before deploying, replace `https://novastore.example.com` in `sitemap.xml`, `robots.txt`, and `<link rel="canonical">` / `og:` tags with your production domain.

## 10. Deployment

Upload the entire `Nova_store/` directory to any static hosting provider (GitHub Pages, Netlify, Vercel Static, Cloudflare Pages, or Nginx/Apache).
