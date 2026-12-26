# NOVA STORE — Assets Guide

All static media assets live inside `assets/` with one clear responsibility per folder.

## Folder Map

| Folder | Purpose | Current Files |
|---|---|---|
| `assets/images/products/` | Transparent RGBA WebP product cutouts | 8 official product WebP files |
| `assets/images/` | Page-level studio backdrops & video poster | `hero-banner.jpg`, `about-rock-stage.jpg` |
| `assets/videos/` | Promotional showcase video (MP4) | `nova-promo.mp4` |
| `assets/audio/` | ElevenLabs Arabic commercial voice-over | `nova-arabic-vo.mp3` |
| `assets/icons/` | Browser favicon | `favicon.svg` |

## Product Image Rules

1. **Always use `assets/images/products/`** for every product image.
2. **Transparent RGBA background:** Use WebP or PNG with true alpha transparency—never white or solid rectangular backgrounds.
3. **Consistent framing:** Product cards, details, hero showcase, and cart thumbnails all use `object-fit: contain`.
4. **Naming:** Use descriptive lowercase kebab-case filenames (e.g., `mx-master-4-graphite-top-angle-gallery-1.webp`).

## Replacing or Adding Product Images

1. Save the new transparent `.webp` or `.png` file inside `assets/images/products/`.
2. Open `js/products.js` and set the product's `image` property to:
   ```js
   image: 'assets/images/products/your-new-image.webp'
   ```
3. If the product is also featured in the Homepage category tiles, promo collage (`index.html`), or About Us studio stage (`pages/about.html`), update that `<img>` `src` as well.

## Replacing Video or Voice-Over

- **Promotional Video:** Replace `assets/videos/nova-promo.mp4` (16:9 H.264 MP4 recommended) and update `assets/images/hero-banner.jpg` if you want a new poster frame.
- **Arabic Voice-Over:** Replace `assets/audio/nova-arabic-vo.mp3`. Both `#nova-promo-vo` (synced to the video) and `#nova-audio-player` (standalone audio card) read from this single file.
