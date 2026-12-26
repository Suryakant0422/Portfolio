# Suryakant Lad — Portfolio

Personal developer portfolio built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4** and **Framer Motion**. Single page, light/dark mode, responsive, accessible, SEO-ready, and deployable to Vercel with no extra setup.

## Tech stack

| Area      | Choice                                               |
| --------- | ---------------------------------------------------- |
| Framework | Next.js 16 (App Router, Turbopack)                   |
| Language  | TypeScript                                           |
| Styling   | Tailwind CSS v4 (theme tokens in `app/globals.css`)  |
| Animation | Framer Motion (fade-ups that respect reduced motion) |
| Theming   | next-themes (system / light / dark)                  |
| Icons     | lucide-react + inline SVG brand icons                |
| Email     | Resend (via the `/api/contact` route handler)        |
| Quality   | ESLint (next/core-web-vitals) + Prettier             |

## Project structure

```
app/
  layout.tsx            Fonts, theme provider, SEO metadata, JSON-LD
  page.tsx              Puts the sections together
  globals.css           Colour tokens (light/dark) and base styles
  opengraph-image.tsx   Generated 1200×630 Open Graph image
  icon.svg              Favicon
  robots.ts, sitemap.ts
  api/contact/route.ts  Sends the contact form through Resend
components/
  layout/               Navbar, Footer, ThemeToggle, ThemeProvider, CurrentYear
  sections/             Hero, About, Skills, Experience, FeaturedWork, Projects, Awards, Contact
  ui/                   Section, Reveal, ButtonLink, Tag, BrandIcons, ArchitectureDiagram, ContactForm
data/                   ← all site content lives here
  site.ts               Name, links, nav, hero, about, contact copy
  skills.ts             Skill groups
  experience.ts         Timeline entries
  caseStudy.ts          Featured case study
  projects.ts           Project cards
  awards.ts             Awards & certifications
lib/contact.ts          Form validation shared by client and server
public/
  resume.pdf            Linked from the "Download Resume" button
  images/projects/      Project screenshots
```

## Getting started

Requirements: **Node.js 20.9+** and npm.

```bash
npm install
cp .env.example .env.local   # then fill in the values (see below)
npm run dev                  # http://localhost:3000
```

### Scripts

| Command                | What it does                    |
| ---------------------- | ------------------------------- |
| `npm run dev`          | Start the dev server            |
| `npm run build`        | Production build                |
| `npm start`            | Serve the production build      |
| `npm run lint`         | ESLint                          |
| `npm run typecheck`    | TypeScript type check           |
| `npm run format`       | Format everything with Prettier |
| `npm run format:check` | Check formatting (good for CI)  |

## Editing content

You shouldn't need to touch components to update the site — edit the files in `/data`:

- **Add a project:** put a screenshot (16:10, e.g. 1280×800) in `public/images/projects/`, then add an object to `data/projects.ts`. Leave `liveUrl` or `githubUrl` as `""` to hide that button.
- **Add your photo:** save it as `public/images/profile.jpg` and set `about.photo.src` to `"/images/profile.jpg"` in `data/site.ts`.
- **Case study numbers:** replace the `[X]` placeholders in `data/caseStudy.ts`.
- **Resume:** replace `public/resume.pdf`.
- **Accent colour:** change `--accent` (light and dark) in `app/globals.css`.

## Contact form (Resend)

1. Create a free account at [resend.com](https://resend.com) and an API key.
2. Set these in `.env.local` (and in Vercel, see below):

   | Variable             | Example                             |
   | -------------------- | ----------------------------------- |
   | `RESEND_API_KEY`     | `re_...`                            |
   | `CONTACT_TO_EMAIL`   | `suryakantlad22@gmail.com`          |
   | `CONTACT_FROM_EMAIL` | `Portfolio <hello@your-domain.com>` |

   While testing you can use `onboarding@resend.dev` as the sender. Resend then only delivers to the email address on your Resend account. To send from your own address, [verify a domain](https://resend.com/domains) in Resend.

If the variables are missing, the form shows a friendly "email me directly" message instead of failing silently. The API validates input on the server, escapes HTML, and has a honeypot field to catch bots.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository. Vercel detects Next.js automatically, so keep the default build settings.
3. Under **Settings → Environment Variables**, add `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL`. If you use a custom domain, also add `NEXT_PUBLIC_SITE_URL` (for example `https://suryakantlad.dev`).
4. Click **Deploy**. Every push to `main` then redeploys automatically.

`NEXT_PUBLIC_SITE_URL` is used for canonical URLs, Open Graph tags and the sitemap. If it isn't set, the site falls back to Vercel's production URL.

## Accessibility & performance notes

- Semantic landmarks, one `h1`, ordered headings, a skip link, visible focus rings and labelled icon buttons.
- Colour contrast meets WCAG AA in both themes.
- Animations are subtle, turn off with the OS "reduce motion" setting, and content stays visible without JavaScript.
- The home page is fully static (prerendered at build time).
- A local Lighthouse run scored Performance 94 (mobile) / 100 (desktop), with Accessibility and Best Practices at 100.
