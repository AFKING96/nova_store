# NOVA STORE — Code Guide

This guide explains how the HTML, CSS, and Vanilla JavaScript modules work together so any team member can read, modify, or extend the codebase quickly.

## 1. Script Load Order

Every HTML page loads JavaScript in this order (at the bottom of `<body>`):

1. `js/utils.js` (`window.NovaUtils`) — shared path, language, formatting, and escaping helpers.
2. `js/translations.js` (`window.NOVA_TRANSLATIONS`) — EN/AR dictionary.
3. `js/language.js` (`window.NovaLang`) — applies translations and `dir="ltr"` / `dir="rtl"`.
4. `js/products.js` (`window.NOVA_PRODUCTS`) — product catalog, Hero Showcase, Featured grid, Catalog filter/sort, Details page.
5. `js/cart.js` (`window.NovaCart`) — shopping cart drawer and wishlist state in `localStorage`.
6. `js/auth.js` (`window.NovaAuth`) — demo Sign In / Sign Up and navbar auth state.
7. `js/contact.js` — only on `pages/contact.html` (or before `main.js`).
8. `js/main.js` — initializes mobile nav, scroll reveal, promotional video + synchronized Arabic voice-over, and newsletter form.

## 2. Adding a New Product

Open `js/products.js` and append a new object to the `window.NOVA_PRODUCTS` array:

```js
{
  id: 9,
  name_en: 'Product Name',
  name_ar: 'اسم المنتج',
  brand: 'Brand',
  category: 'headphones', // headphones | earbuds | smartwatches | keyboards | mice
  cat_en: 'Wireless Headphones',
  cat_ar: 'سماعات لاسلكية',
  price: 199,
  badge: 'new', // 'bestseller' | 'new' | 'hot' | null
  rating: 4.8,
  reviewsLabel: '1.2K',
  featured: false,
  bestseller: false,
  inStock: true,
  image: 'assets/images/products/your-product.webp',
  officialUrl: 'https://manufacturer.example/product',
  desc_en: 'Short English description.',
  desc_ar: 'وصف قصير بالعربية.',
  specs: [
    { label_en: 'Connectivity', label_ar: 'الاتصال', value_en: 'Bluetooth 5.3', value_ar: 'بلوتوث 5.3' },
  ],
}
```

Everything else—product cards, search, category filtering, sorting, `product-details.html?id=9`, and Add to Cart—updates automatically from `window.NOVA_PRODUCTS`.

## 3. How Cart & Product Systems Communicate

- Clicking any `[data-add-to-cart="<id>"]` button triggers a delegated click listener in `js/cart.js`.
- `cart.js` looks up the product by `id` in `window.NOVA_PRODUCTS`, adds or increments it in `localStorage` (`nova_store_cart`), recalculates subtotal/total, updates the navbar `.cart-badge`, and opens the slide-out drawer.

## 4. How Language Switching & RTL Work

- `js/language.js` stores `'en'` or `'ar'` in `localStorage` (`nova_store_lang`).
- On load and on toggle, it sets `<html lang="ar" dir="rtl">` (or `en`/`ltr`), updates every element with `[data-i18n]`, `[data-i18n-placeholder]`, and `[data-i18n-aria]`, and dispatches a custom `nova:langchange` event so `products.js`, `cart.js`, and `main.js` re-render dynamic labels.

## 5. How the Hero Showcase & Video+Voice-Over Sync Work

- **Hero Showcase (`js/products.js` -> `initHeroCarousel`):** Displays one main product (`#hero-carousel-img`) with crossfade transitions, Prev/Next buttons, an unboxed `#hero-thumb-strip`, and pointer-tracking 3D tilt (disabled when `prefers-reduced-motion: reduce` is active).
- **Video + ElevenLabs Arabic Voice-Over (`js/main.js`):** `#nova-promo-video` stays muted so its native audio never collides with `#nova-promo-vo`. Play, pause, seek, and mute actions synchronize both elements, and playing the standalone `#nova-audio-player` automatically pauses the video.
