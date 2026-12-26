# NOVA STORE — Project Structure

NOVA STORE is built with **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6+)** with zero frameworks, bundlers, or databases.

## Directory Layout

```text
Nova_store/
├── index.html                  # Homepage (Hero showcase, Categories, Bestsellers, Video+VO, Newsletter)
├── sitemap.xml                 # Public canonical URLs for search engines
├── robots.txt                  # Crawler rules & sitemap pointer
├── README.md                   # Complete developer & team onboarding guide
│
├── pages/
│   ├── products.html           # Full product catalog with category filter, search, and sorting
│   ├── product-details.html    # Dynamic product detail view (?id=1..8)
│   ├── about.html              # Brand story, studio hero, mission, vision, and values
│   ├── contact.html            # Customer service info and validated contact form
│   ├── signin.html             # Client-side demo Sign In page (noindex)
│   └── signup.html             # Client-side demo Sign Up page (noindex)
│
├── css/
│   ├── variables.css           # Design tokens (colors, fonts, spacing, radii, shadows, motion)
│   ├── style.css               # Base reset, typography, navbar, homepage hero, footer
│   ├── components.css          # Cards, buttons, cart drawer, video/audio showcase, about hero
│   ├── auth.css                # Sign In / Sign Up cards & Contact form layout
│   └── responsive.css          # Breakpoints (1120px, 960px, 640px, 400px)
│
├── js/
│   ├── utils.js                # Shared helpers (getBasePath, getLang, t, formatPrice, escapeHTML)
│   ├── translations.js         # Centralized English (EN) and Arabic (AR) translation dictionaries
│   ├── language.js             # Language switcher dropdown, LTR/RTL toggle, localStorage persistence
│   ├── products.js             # Centralized catalog (window.NOVA_PRODUCTS), Hero Showcase, Catalog, Details
│   ├── cart.js                 # Slide-out shopping cart drawer & wishlist (localStorage)
│   ├── auth.js                 # Client-side demo authentication (localStorage)
│   ├── contact.js              # Contact form validation & demo feedback
│   └── main.js                 # Navbar, scroll reveal, synchronized Video + ElevenLabs Arabic VO, newsletter
│
├── assets/
│   ├── images/
│   │   ├── products/           # 8 transparent RGBA WebP product cutouts
│   │   ├── hero-banner.jpg     # Promotional video poster frame
│   │   └── about-rock-stage.jpg# About Us studio rock display backdrop
│   ├── videos/
│   │   └── nova-promo.mp4      # Promotional brand showcase video
│   ├── audio/
│   │   └── nova-arabic-vo.mp3  # ElevenLabs Arabic commercial voice-over
│   └── icons/
│       └── favicon.svg         # Site favicon
│
└── docs/
    ├── PROJECT_STRUCTURE.md
    ├── CODE_GUIDE.md
    ├── ASSETS_GUIDE.md
    └── FEATURES_AND_LIMITATIONS.md
```
