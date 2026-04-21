# PURE OILS WEBSITE - TECHNICAL SPECIFICATION

---

## 1. PROJECT OVERVIEW

| Field | Details |
|-------|---------|
| Project Name | Pure Oils Catalog Website |
| Project Type | Informational Product Catalog |
| Core Functionality | Showcase cold press and refined oils with product filtering, company information, and contact form |
| Target Users | Retail customers, bulk buyers, restaurants |
| Location | C:\MyWebsite |

---

## 2. TECH STACK

| Component | Technology | Version |
|-----------|------------|---------|
| Framework | Next.js | 16.2.4 |
| Language | TypeScript | Latest |
| Styling | Tailwind CSS | v4 |
| Deployment | Vercel | Free tier |

---

## 3. COLOR PALETTE

| Role | Color | Hex Code |
|------|-------|----------|
| Primary | Golden Amber | #D4A017 |
| Secondary | Deep Forest Green | #2D5016 |
| Background | Warm Cream | #FDF8F0 |
| Text | Dark Brown | #3D2914 |
| Accent | Olive Green | #6B7B3A |

---

## 4. PAGE STRUCTURE

### 4.1 Home Page (/)
- Hero section with background image
- Company tagline "Pure & Natural Oils"
- Call-to-action button "Explore Our Products"
- Feature section "Why Choose Our Oils?" (3 points)
- Featured products grid (4 products)
- Call-to-action banner

### 4.2 Products Page (/products)
- All products grid (8 products)
- Filter buttons: All, Cold Press, Refined
- Product cards with image, name, description, benefits, sizes

### 4.3 About Page (/about)
- Company mission and story
- Production process (3 steps: Selection, Extraction, Quality Check)
- Quality commitment (4 pillars)

### 4.4 Contact Page (/contact)
- Contact form (name, email, message fields)
- Contact information (address, email, phone, business hours)
- Success confirmation message

---

## 5. PRODUCT CATALOG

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

## 6. FEATURES

- Responsive design (mobile, tablet, desktop)
- Product type filtering (All / Cold Press / Refined)
- Contact form with client-side validation
- Static generation for fast loading
- SEO-friendly metadata
- Placeholder images from Unsplash

---

## 7. DEPLOYMENT

| Item | Details |
|------|---------|
| Platform | Vercel |
| Build Command | npm run build |
| Output Directory | .next |
| Custom Domain | Supported after upgrade |

---

## 8. PROJECT FILE STRUCTURE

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
│   ├── globals.css
├── docs\
│   └── SPEC.md
├── public\
├── package.json
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── SPEC.md
```

---

## 9. COMMANDS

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

## 10. NOTES

1. All images use Unsplash placeholders - replace with actual product images
2. Contact form stores data client-side only - integrate with backend service for production
3. Colors configured in globals.css as CSS variables
4. Brand name: "Pure Oils"

---

**Document Created:** April 21, 2026
**Status:** Build Verified Successfully