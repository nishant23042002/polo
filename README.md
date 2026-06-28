# Aeterna Polo Landing Page

Aeterna is a premium fashion storefront concept for a modern polo collection. It is built as a responsive, editorial e-commerce landing page with a polished hero, curated product sections, detailed polo lineup, textile storytelling, lookbook visuals, testimonials, newsletter capture, and a scalable Next.js project structure for future commerce features.

The project is design-forward but implemented as a real local web app, not a static mockup.

## Tech Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion
- Next.js Image optimization
- ESLint 9 with Next.js config

## Current Features

- Promotional announcement bar
- Fixed editorial navigation with scroll-aware header styling
- Full-screen animated hero section with premium fashion imagery
- Primary calls to action for collection browsing and lookbook viewing
- Animated textile marquee strip
- Featured collection section with product cards, pricing, badges, hover motion, and quick-add presentation
- Expanded eight-piece premium polo lineup
- Detailed product card overlays including fit, fabric, weight, size range, finish, palette swatches, and product links
- Responsive product grid for mobile, tablet, and desktop layouts
- Textile integrity section with fabric story and key metrics
- Editorial lookbook gallery with styled lifestyle imagery
- Testimonial section for social proof
- Large premium footer with newsletter form styling
- Static product detail route scaffold at `/products/[slug]`
- SEO metadata helpers and centralized site metadata
- Typed catalog data and product content models
- Cart provider and reducer scaffold for future add, remove, and clear cart behavior
- Loading, error, and not-found route states
- Local image assets organized under `public/images`
- Portfolio PDF artifacts in `portfolio/` for service showcase use

## Product Lineup

The current catalog includes:

- The Meridian Pique
- Zenith Box Fit
- The Archivist Knit
- Nocturne Rib Polo
- Atlas Long Sleeve
- Solace Resort Polo
- Cove Terry Polo
- Monolith Zip Polo

Each product has a slug, name, detail, price, image, optional badge, and extended lineup metadata used by the storefront UI.

## Project Structure

```text
src/
  app/
    (store)/
      page.tsx
      products/[slug]/page.tsx
    error.tsx
    loading.tsx
    not-found.tsx
    layout.tsx
    globals.css
  animations/
    presets.ts
  config/
    env.ts
    site.ts
  constants/
    navigation.ts
  features/
    cart/
      model/
    catalog/
      data/
    home/
      components/
      data/
  hooks/
  providers/
  services/
    catalog-service.ts
  shared/
    ui/
  styles/
    patterns.css
    tokens.css
  types/
  utils/
    seo.ts
public/
  images/
portfolio/
  Aeterna_Polo_Project_Case_Study.pdf
  preview_pages/
```

The App Router layer stays intentionally thin. Homepage sections live in `features/home/components`, catalog data lives in `features/catalog/data`, shared UI lives in `shared/ui`, and reusable app concerns such as providers, services, styles, config, and SEO helpers are separated into dedicated folders.

## Architecture Notes

- The homepage is composed from modular sections instead of one large component.
- Product data is typed and centralized, making it easier to replace with a CMS or API later.
- `services/catalog-service.ts` acts as a small data-access boundary for featured products and slug lookups.
- `/products/[slug]` uses static params and metadata generation so product detail pages can grow without changing the routing model.
- Cart logic is scaffolded with a provider and reducer, ready for future UI integration.
- App metadata is centralized in `config/site.ts`, with reusable page metadata helpers in `utils/seo.ts`.
- Visual styling is supported by global design tokens and reusable CSS patterns.

## Responsiveness

The UI is designed for premium presentation across screen sizes:

- Desktop: full-viewport hero, wide editorial sections, multi-column product grids, and large visual surfaces.
- Tablet: balanced section spacing, readable copy blocks, and simplified grid behavior.
- Mobile: stacked content flow, image-led product browsing, tappable calls to action, and readable typography.

Recommended responsive QA breakpoints:

- 1440px desktop
- 1280px laptop
- 1024px tablet landscape
- 768px tablet portrait
- 430px mobile
- 390px mobile

## Optimization Details

- Uses `next/image` for local project imagery.
- Uses `priority` on the hero image for first-screen presentation.
- Keeps route files lean and reusable code separated by feature.
- Uses typed data models to reduce runtime mistakes in product rendering.
- Keeps metadata generation centralized and reusable.
- Includes production quality commands for linting and building.

Future optimization opportunities:

- Run Lighthouse and Core Web Vitals checks after deployment.
- Review image dimensions and compression for production.
- Add analytics events for CTA clicks, product views, newsletter submissions, and cart actions.
- Add real form handling for newsletter capture.
- Add accessibility testing for keyboard navigation, focus states, and screen reader flow.

## Scope

This version focuses on a premium storefront front end and commerce-ready structure.

Included:

- Homepage UI
- Product presentation
- Product route scaffold
- SEO metadata setup
- Cart state scaffold
- Responsive visual structure
- Local image assets
- Portfolio PDF deliverable

Not included yet:

- Real checkout
- Payment processing
- Authentication
- Customer accounts
- Backend database
- CMS integration
- Newsletter submission backend
- Inventory management

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open the site:

```text
http://localhost:3000
```

## Environment

Copy `.env.example` if a deploy target needs an explicit site URL:

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

This value is used for metadata-safe absolute URLs.

## Available Scripts

- `npm run dev` - start the development server
- `npm run build` - create a production build
- `npm run lint` - run ESLint
- `npm run start` - serve the production build locally

## Quality Gates

Before handoff or deployment, run:

```bash
npm run lint
npm run build
```

Both commands should pass before production deployment.
