# NOVA STORE — Technology & Electronics Accessories E-Commerce Website

**NOVA STORE** is a modern, responsive, bilingual (English / Arabic) frontend e-commerce web application built exclusively with **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6+)** as an academic university project.

> **Important Note:** This is a **frontend-only academic demonstration** without a backend server or database. Shopping cart data, language preference, demo contact messages, newsletter subscriptions, and demo authentication records are stored locally in the browser using `localStorage` and `sessionStorage`. No real payments are processed, and LocalStorage authentication is **not** intended for production security.

---

## 1. Website Features

- **Complete 7-page e-commerce experience** with consistent navigation, slide-out shopping cart drawer, and footer.
- **12 curated technology products** across 6 categories: Headphones, Smart Watches, Keyboards, Computer Mice, Speakers, and Phone Accessories.
- **Dynamic Catalog Controls** on the Products page: real-time search, category filtering, and price/name sorting.
- **Dynamic Product Details** powered by URL query parameters (e.g. `product-details.html?id=1`), complete with technical specs, quantity selector, and related products.
- **Working Shopping Cart** with live header counter, slide-out drawer, add/remove items, quantity adjustment, free-shipping threshold calculation ($99+), subtotal/total calculation, and persistence across refreshes.
- **Bilingual Support (English & Arabic)** across every page with instant switching without page reload, automatic **LTR / RTL** layout direction, and language persistence in `localStorage`.
- **All 4 Required Media Formats**: semantic **text**, high-resolution studio **images**, playable **MP4 promotional video**, and playable **MP3 audio preview** with live animated equalizer feedback.
- **Client-Side Form Validation** on Contact, Newsletter, Sign In, and Sign Up pages (including password strength indicator, show/hide password toggles, and duplicate email prevention).
- **Responsive Design** tailored for desktop, laptop, tablet, and mobile devices with zero horizontal overflow.

---

## 2. Technology Stack

- **HTML5** — Semantic structure, accessibility attributes (`aria-*`), native `<video>` and `<audio>` elements.
- **CSS3** — Custom design tokens (`:root`), Flexbox & CSS Grid, logical properties (`inset-inline-*`, `padding-inline-*`) for clean RTL/LTR support, smooth transitions, and media queries.
- **Vanilla JavaScript (ES6+)** — Modular IIFE architecture for clean separation of responsibilities.
- **Zero Frameworks / Libraries** — No React, Vue, Next.js, Angular, TypeScript, Tailwind CSS, or Bootstrap.

---

## 3. Project Folder Structure

```text
NOVA-STORE/
│
├── index.html
│
├── pages/
│   ├── products.html
│   ├── product-details.html
│   ├── about.html
│   ├── contact.html
│   ├── signin.html
│   └── signup.html
│
├── css/
│   ├── style.css
│   ├── components.css
│   ├── auth.css
│   └── responsive.css
│
├── js/
│   ├── translations.js
│   ├── language.js
│   ├── products.js
│   ├── cart.js
│   ├── auth.js
│   ├── contact.js
│   └── main.js
│
├── public/
│   └── images/
│       └── products/  (8 official WebP product images)
│
├── assets/
│   ├── images/        (hero & studio lifestyle images)
│   ├── videos/        (nova-promo.mp4 — H.264/AAC 1280×720)
│   ├── audio/         (nova-audio-preview.mp3 — stereo 192 kbps)
│   └── icons/         (favicon.svg)
│
└── README.md
```

---

## 4. How to Run the Website

You can run NOVA STORE in either of two ways:

1. **Direct Open:** Double-click `index.html` in any modern web browser (Chrome, Edge, Firefox, Safari). All links, CSS, JS, images, video, and audio use relative paths and work offline.
2. **Local Development Server (Recommended):**
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000`.

---

## 5. Description of Every HTML Page

| Page | Purpose |
| :--- | :--- |
| `index.html` | Landing page with hero banner, featured products, 6 categories, promotional video & audio showcase, Why Choose NOVA, benefits strip, newsletter form, and footer. |
| `pages/products.html` | Full catalog displaying all 12 products with search, category filter pills, and price/name sorting. |
| `pages/product-details.html` | Reusable details page driven by `?id=<n>`, showing large image, description, specs, stock status, quantity selector, and related products. |
| `pages/about.html` | Brand story, mission, vision, values, studio workspace imagery, and CTA to browse products. |
| `pages/contact.html` | Contact information card and validated contact form with local frontend submission feedback. |
| `pages/signin.html` | Demo sign-in form with email/password validation, show/hide password toggle, Remember Me, and LocalStorage session handling. |
| `pages/signup.html` | Demo registration form with full validation, password strength meter, password confirmation, duplicate email check, and Terms checkbox. |

---

## 6. JavaScript File Responsibilities

- `translations.js` — Centralized English (`en`) and Arabic (`ar`) translation dictionaries.
- `language.js` — Switches language without reload, toggles `dir="ltr"` / `dir="rtl"`, updates `data-i18n*` attributes, and persists choice in `localStorage`.
- `products.js` — Stores the 12-product catalog data, renders featured/catalog/related cards, handles search/filter/sort, and populates the product details page.
- `cart.js` — Manages shopping cart CRUD operations, price/shipping calculations, slide-out drawer UI, toast notifications, and `localStorage` persistence.
- `auth.js` — Handles demo Sign Up, Sign In, Sign Out, header auth state, validation, password strength meter, and password visibility toggles.
- `contact.js` — Validates the contact form fields and displays frontend demo confirmation feedback.
- `main.js` — Coordinates shared initialization, sticky header shadow, mobile menu toggle, audio equalizer visual feedback, and newsletter subscription.

---

## 7. LocalStorage Keys Used

| Key | Storage | Purpose |
| :--- | :--- | :--- |
| `nova_store_lang` | `localStorage` | Stores active language (`"en"` or `"ar"`). |
| `nova_store_cart` | `localStorage` | Stores cart items array (`[{ id, qty }]`). |
| `nova_store_users` | `localStorage` | Stores demo registered user objects. |
| `nova_store_session` | `localStorage` / `sessionStorage` | Stores currently signed-in demo user (based on Remember Me). |
| `nova_store_messages` | `localStorage` | Records validated contact form submissions (demo only). |
| `nova_store_newsletter` | `localStorage` | Stores demo newsletter subscriber emails. |

---

## 8. Media Assets & Sources

All media assets are **stored locally inside `assets/`** so they load reliably offline with zero external CDN failures or copyright restrictions:

- **Images (`assets/images/`):** 14 custom studio product and lifestyle images generated specifically for NOVA STORE (`hero-banner.jpg`, `about-studio.jpg`, and 12 individual product photographs).
- **Audio (`assets/audio/nova-audio-preview.mp3`):** 24-second studio voice-over narration (`edge-tts`, `en-US-ChristopherNeural`) mixed over our custom ambient stereo pad bed using FFmpeg (192 kbps MP3).
- **Video (`assets/videos/nova-promo.mp4`):** 24-second 1280×720 H.264/AAC promotional showcase film created with FFmpeg combining NOVA STORE studio photography, smooth Ken Burns motion, crossfade transitions, and the synced brand voice-over narration.
- **Icons (`assets/icons/`):** Custom geometric SVG brand symbol (`nova-logo.svg`) and matching `favicon.svg`.
- **Typography (Google Fonts):** `Newsreader` for English text (`font-family: 'Newsreader', Georgia, serif`) and `Cairo` for Arabic RTL text.
- **Demonstration Data:** All product ratings, stock availability indicators, and demo shipping calculations are sample academic data.

---

## 9. Known Limitations

- No backend server, database, or real payment gateway.
- Authentication passwords are stored in plain text inside browser `localStorage` strictly for academic demonstration and **must not** be used in production.
- Contact form submissions and newsletter sign-ups are validated and stored locally rather than transmitted via email.
#   n o v a _ s t o r e 
 
 