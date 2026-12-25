# Maison PÃ¢tisserie

A premium, responsive landing page for **Maison PÃ¢tisserie** â€” an artisan pastry brand. Built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Features

- Elegant, luxury-bakery design with a warm cream/chocolate/caramel palette
- Responsive layout (mobile, tablet, desktop)
- Smooth-scroll navigation and subtle scroll-reveal animations
- Product menu with NGN pricing and WhatsApp order buttons (prefilled messages)
- Promotional offer banner, testimonials, and contact section
- Contact form with client-side validation and mailto handoff
- SEO metadata, Open Graph tags, sitemap, robots, and favicon
- Optimized remote images via `next/image`

## Tech Stack

- [Next.js](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) (v4)
- [Lucide React](https://lucide.dev/) icons
- [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) (Playfair Display + DM Sans)

## Project Structure

```text
app/
  globals.css        # Theme tokens, base styles, animations
  layout.tsx         # Root layout, fonts, SEO metadata
  page.tsx           # Home page composition
  icon.svg           # Favicon
  robots.ts          # Robots config
  sitemap.ts         # Sitemap
components/
  Navbar.tsx         # Sticky navigation with mobile menu
  Hero.tsx           # Hero section
  About.tsx          # Brand story
  BestSellers.tsx    # Menu grid
  ProductCard.tsx    # Product card
  WhyChooseUs.tsx    # Feature highlights
  SpecialOffer.tsx   # Promotional pastry box banner
  Testimonials.tsx   # Customer reviews
  Contact.tsx        # WhatsApp/contact details + form
  Footer.tsx         # Footer
  Reveal.tsx         # Scroll-reveal animation wrapper
  SectionHeading.tsx # Reusable section heading
lib/
  site.ts            # Central brand/content/config (easy to customize)
types/
  index.ts           # Shared TypeScript types
```

## Customization

Most brand and contact details are centralized in `lib/site.ts` and can be overridden with environment variables:

| Variable | Description | Default |
|---|---|---|
| `NEXT_PUBLIC_BRAND_NAME` | Brand name | `Maison PÃ¢tisserie` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number (digits, with country code) | `15550000000` |
| `NEXT_PUBLIC_INSTAGRAM_URL` | Instagram profile URL | `https://instagram.com/maisonpatisserie` |
| `NEXT_PUBLIC_PHONE` | Display phone number | `+1 (555) 000-0000` |
| `NEXT_PUBLIC_LOCATION` | Location label | `New York, NY, USA` |
| `NEXT_PUBLIC_EMAIL` | Contact email | `hello@maisonpatisserie.com` |

To customize products, prices, testimonials, and features, edit `lib/site.ts`.

## Getting Started (Local)

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment (optional)

```bash
cp .env.example .env.local
```

Then edit `.env.local` with your real contact details.

> On Windows PowerShell: `Copy-Item .env.example .env.local`

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Build

```bash
npm run build
npm run start
```

## Lint

```bash
npm run lint
```

## Deploy to Vercel

1. Push this project to a Git repository (GitHub/GitLab/Bitbucket).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel will auto-detect **Next.js**. Keep the defaults:
   - **Build Command:** `npm run build`
   - **Output:** (Next.js default)
   - **Install Command:** `npm install`
4. (Optional) Add the environment variables from `.env.example` in **Project Settings â†’ Environment Variables**.
5. Click **Deploy**.

### Deploy with Vercel CLI (alternative)

```bash
npm i -g vercel
vercel
```

## Notes

- WhatsApp ordering uses `https://wa.me/<number>` with a prefilled message (no backend required).
- The contact form validates input and opens the visitor's mail client via `mailto:` with the message prefilled.
- Product/contact images are loaded from Unsplash and optimized through Next.js image optimization.

