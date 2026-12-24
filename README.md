# Denim Store Kochi — Storefront UI

A clean, responsive wholesale menswear storefront built with **HTML5**, **Tailwind CSS**, and cleanly separated **CSS / Typography / JavaScript** files.

## Folder Structure

```text
denimstorekochi web/
├── index.html                  # Main storefront HTML page
├── jeans.html                  # Jeans fits page (Wideleg, Straight Fit, Baggy, Normal Fit)
├── product.html                # Product details page (5 photos + WhatsApp enquiry)
├── favorites.html              # Saved favorites / wishlist page with bulk WhatsApp enquiry
├── blog.html                   # Wholesale denim blog & editorial reading modal
├── assets/
│   └── images/
│       ├── logo.svg            # Crisp vector brand logo
│       ├── hero-denim.jpg      # Hero banner studio photography
│       ├── cat-jeans.jpg       # Jeans category & Straight Fit front photo
│       ├── cat-linen.jpg       # Linen category photo
│       ├── cat-shorts.jpg      # Shorts category photo
│       ├── cat-cotton.jpg      # Cotton Pant category photo
│       ├── cat-armani.jpg      # Armani category photo
│       ├── cat-formal.jpg      # Formal category photo
│       ├── product-2-side.jpg  # Product side profile photo
│       ├── product-3-back.jpg  # Product back view photo
│       ├── product-4-detail.jpg# Product macro fabric & stitching photo
│       └── product-5-folded.jpg# Product 5-color wholesale stack photo
├── css/
│   ├── variables.css           # Design tokens (colors, radii, shadows, spacing)
│   ├── typography.css          # Dedicated typography system (fonts, scales, tracking, line heights)
│   ├── style.css               # Shared layout, components, shimmer & responsive styles
│   └── product.css             # Product details page styling (gallery, enquiry, size guide, lightbox)
├── js/
│   ├── tailwind.config.js      # Tailwind theme configuration linked to design fonts/colors
│   ├── supabase-config.js      # Public Supabase URL & publishable key (no secret/service role keys)
│   ├── products-service.js     # Live fetch & Realtime sync from public."Table" (Stock > 0)
│   ├── home-products.js        # Hydrates New Arrivals cards on index.html from Supabase
│   ├── main.js                 # Shared UI (mobile menu, search, hero dots, enquiry, shimmer)
│   └── product.js              # 5-photo gallery, zoom lightbox, live specs & WhatsApp builder
├── supabase/
│   └── rls-public-read.sql     # Secure public read-only SELECT RLS policy for public."Table"
└── README.md                   # Project structure & quick customization guide
```

## Quick Customization

- **Change Typography / Fonts**: Edit `css/typography.css` (and update the Google Fonts `<link>` in `index.html`).
- **Change Colors / Accents / Spacing**: Edit `css/variables.css`.
- **WhatsApp Enquiry Number**: Connected to `+91 85908 53704` (`918590853704`) in `index.html`, `product.html`, `js/main.js`, and `js/product.js`.
- **Run Locally**: Simply open `index.html` directly in any browser (or serve with Live Server in VS Code).
