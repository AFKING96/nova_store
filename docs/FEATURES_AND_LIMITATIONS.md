# NOVA STORE — Features & Limitations

NOVA STORE is a **pure frontend** e-commerce website (HTML5, CSS3, Vanilla JS) designed for academic demonstration and static hosting. No backend server, database, or third-party auth/payment service is connected.

## Implemented Client-Side Features

- **Product Catalog & Details (`js/products.js`):** 8 curated products with category filtering, keyword search, price/rating sorting, and dynamic `?id=` product detail views.
- **Shopping Cart & Wishlist (`js/cart.js`):** Slide-out cart drawer with add, remove, quantity increment/decrement, subtotal/total calculation, and `localStorage` persistence (`nova_store_cart`, `nova_store_wishlist`).
- **Bilingual EN / AR & RTL (`js/language.js`, `js/translations.js`):** Instant language switching without page reload, full RTL layout for Arabic, and `localStorage` persistence (`nova_store_lang`).
- **Synchronized Promotional Video + ElevenLabs Arabic Voice-Over (`js/main.js`):** Custom video controls (Play/Pause, Seek, Mute/Unmute) synchronized with the separate `nova-arabic-vo.mp3` audio track without duplicate audio overlap.

## Current Limitations (Frontend-Only)

1. **Authentication (`js/auth.js`):**
   - Sign In and Sign Up validate inputs and store demo account/session records in `localStorage` (`nova_store_users`, `nova_store_session`).
   - This is **not** secure production authentication. Real deployments must never validate passwords or store credentials solely in browser storage.
2. **Contact Form (`js/contact.js`):**
   - Validates Full Name, Email, Subject, and Message on the client and displays a demonstration confirmation state.
   - No email or ticket is transmitted to a mail server.
3. **Checkout (`js/cart.js`):**
   - Calculates totals accurately in the cart drawer and shows a demonstration checkout notice.
   - No real payment gateway (such as Stripe or PayPal) is integrated.
4. **SEO Production Domain (`sitemap.xml`, `robots.txt`, canonical tags):**
   - Currently uses the placeholder domain `https://novastore.example.com`. Replace it with your actual production domain before deploying.

## Minimal Future Backend Path

If this project is extended into production later, the smallest clean upgrade path is:
- **Contact Form:** Connect `<form id="contact-form">` to a serverless endpoint or form relay (e.g., Formspree / Cloudflare Worker).
- **Checkout:** Send cart line-item IDs and quantities to a small backend endpoint that creates a Stripe Checkout Session and verifies prices server-side.
- **Authentication:** Replace `localStorage` auth with a server-issued HTTP-only session cookie or OAuth/OIDC provider.
