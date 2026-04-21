# Pure Oils Website - Technical Specification

## Project Overview
- **Project Name:** Pure Oils Catalog Website
- **Project Type:** Informational Product Catalog
- **Core Functionality:** Showcase cold press and refined oils with product filtering, company information, and contact form
- **Target Users:** Retail customers, bulk buyers, restaurants

---

## Tech Stack

| Component | Technology | Version |
|-----------|------------|---------|
| Framework | Next.js | 16.2.4 |
| Language | TypeScript | Latest |
| Styling | Tailwind CSS | Latest |
| Deployment | Vercel | Free tier |

---

## Color Palette

| Role | Color | Hex Code |
|------|-------|----------|
| Primary | Golden Amber | `#D4A017` |
| Secondary | Deep Forest Green | `#2D5016` |
| Background | Warm Cream | `#FDF8F0` |
| Text | Dark Brown | `#3D2914` |
| Accent | Olive Green | `#6B7B3A` |

---

## Page Structure

### 1. Home Page (`/`)
- Hero section with background image
- Company tagline and call-to-action
- "Why Choose Our Oils?" feature section
- Featured products grid (4 products)
- Call-to-action banner

### 2. Products Page (`/products`)
- All products grid (8 products)
- Filter buttons: All, Cold Press, Refined
- Product cards with image, info, benefits

### 3. About Page (`/about`)
- Company mission and story
- Production process (3 steps)
- Quality commitment section

### 4. Contact Page (`/contact`)
- Contact form (name, email, message)
- Contact information (address, email, phone, hours)
- Success message after submission

---

## Product Catalog

| ID | Product Name | Type | Sizes |
|----|--------------|------|-------|
| 1 | Extra Virgin Olive Oil | Cold Press | 250ml, 500ml, 1L, 3L |
| 2 | Coconut Oil | Cold Press | 100ml, 250ml, 500ml, 1L |
| 3 | Sunflower Oil | Refined | 1L, 2L, 5L, 10L |
| 4 | Mustard Oil | Cold Press | 200ml, 500ml, 1L, 5L |
| 5 | Sesame Oil | Cold Press | 100ml, 250ml, 500ml, 1L |
| 6 | Groundnut Oil | Cold Press | 250ml, 500ml, 1L, 5L |
| 7 | Flaxseed Oil | Cold Press | 100ml, 250ml, 500ml |
| 8 | Avocado Oil | Cold Press | 250ml, 500ml, 1L, 3L |

---

## Features

- [x] Responsive design (mobile, tablet, desktop)
- [x] Product type filtering
- [x] Contact form with client-side validation
- [x] Static generation for fast loading
- [x] SEO-friendly metadata
- [x] Placeholder images from Unsplash

---

## Deployment

- **Platform:** Vercel
- **URL:** `pure-oils-website.vercel.app` (after deploy)
- **Custom Domain:** Supported after upgrade
- **Build Command:** `npm run build`
- **Output Directory:** `.next`

---

## Project Structure

```
C:\MyWebsite\
├── app\
│   ├── components\
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── ProductCard.tsx
│   ├── data\
│   │   └── products.ts
│   ├── products\
│   │   └── page.tsx
│   ├── about\
│   │   └── page.tsx
│   ├── contact\
│   │   └── page.tsx
│   ├── page.tsx
│   ├── layout.tsx
│   └── globals.css
├── public\
├── package.json
├── next.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

---

## Installation & Running

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

---

## Notes

- All images use Unsplash placeholders - replace with actual product images
- Contact form stores data client-side only - integrate with backend service for production
- Colors configured in `globals.css` as CSS variables
- Brand name: "Pure Oils"