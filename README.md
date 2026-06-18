# Quantum Property Management — Website

A modern [Next.js](https://nextjs.org/) (App Router + TypeScript) rebuild of the
Quantum Property Management website, recreated from the original WordPress /
Elementor site. All copy, images, logos and brand colors were extracted from the
WordPress backup in `./WordPress`.

## Tech stack

- **Next.js 14** (App Router, React 18, TypeScript)
- Hand-written CSS with the original brand design tokens (no UI framework)
- Configured for **static export** (`output: "export"`) — deploys to any static
  host (Vercel, Netlify, GitHub Pages, S3, …)

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build

```bash
npm run build    # outputs a static site to ./out
```

To preview the static build locally:

```bash
npx serve out
```

## Project structure

```
app/                      # Routes (App Router)
  page.tsx                #   Home
  services/               #   Property management services
  rental-properties/      #   Rentals + gallery + resources
  about/                  #   About + team
  acquisition-development/#   Acquisition & development
  terms/  privacy/        #   Legal pages (content in /content)
  layout.tsx  globals.css # Root layout + global styles / brand tokens
components/               # Header, Footer, ServiceTabs, Gallery, Testimonials, …
lib/site.ts              # All site content/data (copy, services, team, etc.)
content/                 # Cleaned Terms & Privacy HTML
public/images/           # Logo, heroes, service photos, gallery, team
WordPress/               # Original WordPress backup (source content; gitignored)
```

## Brand colors

| Token        | Hex       | Use                |
| ------------ | --------- | ------------------ |
| Primary      | `#0D2123` | Dark backgrounds   |
| Secondary    | `#264346` | Cards / accents    |
| Accent       | `#B8D1D3` | Highlights / links |
| Cream        | `#FFFEF8` | Light text / bg    |

Font: **Poppins**.

## Notes

- The "Submit Inquiry" / "Contact Now" buttons open a `mailto:` to
  `info@quantumpropertymanagement.ca`. Wire up a real contact form/endpoint when
  ready.
- "View Listings" links point to the existing listings portal at
  `properties.quantumpropertymanagement.ca`.
- The original About-page mission section contained placeholder text in
  WordPress; it has been replaced here with a real, on-brand mission statement.
