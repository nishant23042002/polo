# Aeterna Polo Landing Page

This project recreates the provided `polotshirt.lovable.app` visual design as a real, local website built with:

- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion

The implementation is intentionally design-only. It does not include authentication, checkout, account flows, form submission logic, or backend services.

## What Is Included

- Promotional announcement bar
- Fixed editorial navigation
- Full-viewport hero section
- Animated textile marquee strip
- Three-card featured collection
- Split textile story section
- Lookbook gallery
- Testimonial section
- Large editorial footer and newsletter form styling

## Architecture

```text
src/
  app/
    (store)/
      page.tsx
      products/[slug]/
    error.tsx
    loading.tsx
    not-found.tsx
    layout.tsx
    globals.css
  animations/
  config/
  constants/
  features/
    cart/
    catalog/
    home/
  hooks/
  providers/
  services/
  shared/
    ui/
  styles/
  types/
  utils/
public/
  images/
    reference photography used by the recreation
```

The homepage is composed from feature modules while the App Router layer stays intentionally thin. This keeps route files focused on orchestration and leaves reusable UI, content, data access, and state concerns in dedicated folders.

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open the local site in your browser:

```text
http://localhost:3000
```

## Available Scripts

- `npm run dev` - start the development server
- `npm run build` - create a production build
- `npm run lint` - run ESLint
- `npm run start` - serve the production build locally

## Implementation Notes

- The visible homepage UI is preserved while the code is split into reusable feature components.
- The animated hero remains a focused client component; the surrounding page composition stays server-first.
- Repeated content is typed and centralized in `features/catalog/data` and `features/home/data`.
- Shared visual patterns live in `shared/ui` and `styles`, including design tokens and reusable CSS patterns.
- App-level metadata is centralized in `config/site.ts`, with route-ready metadata helpers in `utils/seo.ts`.
- A typed cart provider/reducer scaffold is included for future ecommerce expansion without altering the current UI.
- `services/catalog-service.ts` provides a small data-access boundary that can later be replaced by API calls.
- `/products/[slug]` is prepared as a statically generated dynamic route structure for future product detail expansion.
- All visual assets remain local and optimized through Next.js `Image`.

## Environment

Copy `.env.example` when a deploy target needs an explicit site URL:

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

This value is used to build metadata-safe absolute URLs in production.

## Quality Gates

```bash
npm run lint
npm run build
```

Both commands should pass before deployment.

## Scope

This build focuses only on the design and structure visible in the reference template. Interactive commerce features are intentionally left out for a later phase.
