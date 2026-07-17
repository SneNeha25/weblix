# Weblix Digital World

A premium, production-ready agency website built with Next.js 15, React 19,
TypeScript, Tailwind CSS, and Framer Motion.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Build for Production

```bash
npm run build
npm run start
```

## Deploy on Vercel

This project is ready to deploy on [Vercel](https://vercel.com) with zero
configuration. Push this repository to GitHub and import it into Vercel, or
run:

```bash
npx vercel
```

## Project Structure

```
app/                Routes (App Router) — home, about, services, portfolio,
                     pricing, testimonials, faq, blog, contact, legal pages
components/ui/       Reusable UI primitives (Container, buttons, headings)
components/layout/   Navbar, Footer, WhatsApp button
components/home/     Homepage sections (Hero, Services, Pricing, etc.)
components/about/    About page sections
components/contact/  Contact form
lib/                 Site content, Zod schemas, utilities
types/               Shared TypeScript types
public/              Static assets (favicon)
```

## Notes

- Update contact details, copy, and images in `lib/data.ts`.
- The contact form currently simulates submission — connect it to an API
  route, email service (e.g. Resend), or CRM webhook in
  `components/contact/ContactForm.tsx`.
- Update `siteConfig.url` in `lib/data.ts` with your live domain before
  deploying, so SEO metadata, sitemap, and robots.txt resolve correctly.
