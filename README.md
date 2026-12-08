# Thinai Vaniga Naduvam · திணை வணிக நடுவம்

**From the Five Lands of Tamil Nadu to Your Home.** This is the e-commerce site for a Chennai store selling natural products from the five Sangam landscapes (Aintinai). It has no backend: customers place orders through WhatsApp with a pre-filled message.

Built with **Next.js 15 (App Router) · TypeScript · Tailwind CSS · Framer Motion**.

---

## 1. Run it locally

You need **Node.js 18.18 or newer** (Node 20 LTS or 22 LTS recommended).

```bash
npm install
npm run dev
```

Then open http://localhost:3001.

> The opening splash shows once per browser session. To see it again, open a new tab or run `sessionStorage.clear()` in the browser console.

Production build check:

```bash
npm run build
npm start
```

---

## 2. Folder structure

```
thinavanigam/
├── app/
│   ├── layout.tsx            # Fonts, SEO metadata, providers, splash pre-check
│   ├── page.tsx              # Home page – assembles all sections
│   ├── globals.css           # Tailwind + textures, buttons, utilities
│   ├── loading.tsx           # Product-grid skeleton while streaming
│   ├── not-found.tsx         # 404 page
│   ├── sitemap.ts            # /sitemap.xml
│   ├── robots.ts             # /robots.txt
│   ├── icon.png              # Favicon (from the logo)
│   ├── apple-icon.png        # iOS home-screen icon
│   └── opengraph-image.jpg   # Social share image (WhatsApp/Facebook previews)
├── components/
│   ├── OpeningScreen.tsx     # Splash intro (first visit per session)
│   ├── AnnouncementBar.tsx
│   ├── Navbar.tsx            # Sticky blurred nav, cart icon, mobile drawer
│   ├── Hero.tsx              # Headline, CTAs, rotating emblem, gift CTA banner
│   ├── LandscapeCards.tsx    # Five Lands cards → filter the shop
│   ├── Shop.tsx              # Tabs, search, sort, product grid
│   ├── ProductCard.tsx       # Pack selector, qty stepper, cart + WhatsApp buttons
│   ├── ProductImage.tsx      # Image with shimmer + branded fallback
│   ├── ProductSkeleton.tsx   # Loading skeletons
│   ├── GiftBox.tsx           # Aintinai Gift Box showcase
│   ├── WhyChooseUs.tsx
│   ├── HowToOrder.tsx
│   ├── Testimonials.tsx      # Carousel (placeholder reviews)
│   ├── About.tsx
│   ├── Contact.tsx           # Address, call, WhatsApp, hours, Google Map
│   ├── Footer.tsx
│   ├── CartDrawer.tsx        # Slide-out cart + WhatsApp checkout
│   ├── WhatsAppPopup.tsx     # Floating button + chat-style greeting
│   ├── ClientOverlays.tsx    # Lazy-loads cart drawer & WhatsApp popup
│   ├── JsonLd.tsx            # LocalBusiness + Product structured data
│   ├── LandscapeScene.tsx    # SVG illustrations of the five lands
│   ├── KolamDivider.tsx, SectionHeading.tsx, Reveal.tsx, Logo.tsx,
│   ├── LandscapeBadge.tsx, QuantityStepper.tsx, Providers.tsx, icons.tsx
├── context/
│   ├── CartContext.tsx       # Cart state + localStorage (try/catch protected)
│   └── UIContext.tsx         # Shop filter + splash state
├── data/
│   ├── products.ts           # ← EDIT PRICES / PRODUCTS HERE
│   ├── landscapes.ts         # The five lands (names, colours, text)
│   └── site.ts               # ← EDIT PHONE, ADDRESS, HOURS, FSSAI, SOCIALS HERE
├── lib/
│   ├── whatsapp.ts           # wa.me link + order-message builder
│   ├── hooks.ts              # Scroll lock, Escape key, focus trap
│   └── format.ts             # ₹ formatting, className helper
└── public/
    ├── logo.png              # Circular emblem (cut from the original artwork)
    └── images/emblem-full.jpg
```

---

## 3. Everyday edits

| What you want to change | Where |
|---|---|
| Prices, pack sizes, product names, badges | `data/products.ts` |
| Phone, WhatsApp number, address, store hours, FSSAI number, social links | `data/site.ts` |
| Free-delivery threshold (₹999) | `data/site.ts` → `freeDeliveryAbove` |
| Gift box contents | `data/products.ts` → `aintinai-gift-box` → `includes` |
| Testimonials | `components/Testimonials.tsx` → `REVIEWS` |
| Colours and fonts | `tailwind.config.ts`, `app/layout.tsx` |

### Use your own product photos
1. Put the photos in `public/images/products/` (square or 4:3 JPG/WebP, about 1200 px wide).
2. In `data/products.ts`, change `image: unsplash('…')` to `image: '/images/products/wild-honey.jpg'`, and update `imageAlt`.
3. When every image is local, you can delete the `remotePatterns` entry in `next.config.mjs`.

If a photo is missing or fails to load, the site shows a matching landscape illustration instead. Customers never see a broken image.

### Before you go live, replace these placeholders
- [ ] FSSAI licence number (`data/site.ts`)
- [ ] Store hours (`data/site.ts`)
- [ ] Instagram, Facebook and YouTube URLs (`data/site.ts`)
- [ ] Testimonials: use real reviews only, with the customer's permission
- [ ] Product photos (the Unsplash images are stand-ins)

---

## 4. Deploy on Vercel (free)

1. Push this folder to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Thinai Vaniga Naduvam website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/thinai-vaniga-naduvam.git
   git push -u origin main
   ```
2. Go to https://vercel.com, sign in with GitHub, click **Add New → Project** and import the repository. Vercel detects Next.js on its own, so leave the default settings.
3. Under **Environment Variables**, add
   `NEXT_PUBLIC_SITE_URL` = your final URL (for example `https://thinaivaniganaduvam.in`).
   Canonical URLs, the sitemap, Open Graph tags and JSON-LD all use this value.
4. Click **Deploy**. Each later `git push` redeploys the site.
5. Optional custom domain: **Project → Settings → Domains → Add**, then set the DNS records Vercel shows you. Redeploy after you update `NEXT_PUBLIC_SITE_URL`.
6. Submit `https://your-domain/sitemap.xml` in Google Search Console, and create a Google Business Profile for the store so it appears on Maps.

---

## 5. How WhatsApp ordering works

- **Checkout on WhatsApp** (cart) and **Buy on WhatsApp** (single product) open
  `https://wa.me/918220983955?text=<encoded message>` with a message like this:
  ```
  Vanakkam Thinai Vaniga Naduvam! 🙏
  I would like to order:
  1. Wild Forest Honey (500 g) × 2 = ₹900

  Total: ₹900

  Name:
  Address:
  ```
- The cart is saved in the visitor's browser (`localStorage`). Prices always come from `data/products.ts`, so a price change also updates carts that were saved earlier.

---

## 6. Performance and accessibility notes

- Fonts are self-hosted through `next/font`, and images go through `next/image` (AVIF/WebP, responsive sizes).
- Framer Motion loads through `LazyMotion`. The cart drawer and WhatsApp popup are code-split.
- Textures are inline SVG noise, so they cost no image downloads.
- Keyboard support: skip link, focus traps in the drawers, Escape closes dialogs, and visible focus rings.
- The site respects `prefers-reduced-motion`.
- Text colours meet WCAG AA contrast. The WhatsApp green is slightly darker than the official brand green so that white text on it stays readable.
