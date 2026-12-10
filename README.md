# KGR High School (CBSE) — School Website

A premium, multi-page website for **KGR High School (CBSE), Mothe, Jagtial, Telangana**. It presents the school's academics, admissions enquiry route, achievements, campus, student life, photo gallery, homework resources and contact details.

The design direction is **“The KGR Standard”** — ink navy, school blue, chalk, school yellow and crimson, with large editorial typography and restrained motion.

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- React Router
- Motion (Framer Motion)
- Lenis smooth scrolling
- Lucide icons
- Manrope Variable + Instrument Serif (self-hosted via Fontsource)

## Run locally

```bash
cd kgr-high-school
npm install
npm run dev
```

Open **http://localhost:5173/**.

Production build and preview:

```bash
npm run build
npm run preview
```

The production build is based at `/KGR-HIGH-SCHOOL-CBSE/`, so the preview URL is **http://localhost:4173/KGR-HIGH-SCHOOL-CBSE/**.

## Deploy to GitHub Pages

**Live site:** https://pentavenky30-sudo.github.io/KGR-HIGH-SCHOOL-CBSE/

Deployment runs automatically through GitHub Actions (`.github/workflows/deploy-pages.yml`) on every push to `main`. No Vercel or paid hosting is used.

How it is configured:

- `vite.config.ts` sets the production base to `/KGR-HIGH-SCHOOL-CBSE/`; the dev server stays at `/`.
- `src/main.tsx` gives React Router the matching basename.
- `src/data/media.ts` prefixes photographs with `BASE_URL`, so images load from the project subpath.
- The workflow copies `dist/index.html` to `dist/404.html`. GitHub Pages serves that file for direct visits to routes such as `/about` and `/gallery`, and React Router renders the right page.

One-time repository setup:

1. Open **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main`, or open the **Actions** tab and run **Deploy to GitHub Pages** manually.
4. Wait for the `deploy` job to finish, then open the live URL above.

No environment variables, secrets or paid services are required.

## Project structure

```text
src/
  components/
    home/        Home hero
    layout/      Navbar, footer, page transitions, Lenis, scroll handling
    shared/      Buttons, forms, photo components, reveals, accordions
  data/
    school.ts    Single source of truth for school facts and links
    media.ts     Photo manifest, alt text and gallery categories
  hooks/         Page metadata
  lib/           Utilities, motion tokens, Lenis registry
  pages/         One file per route
public/
  images/        Genuine school photographs and the school crest
  favicon.png, apple-touch-icon.png
```

Routes: `/`, `/about`, `/academics`, `/admissions`, `/achievements`, `/facilities`, `/student-life`, `/gallery`, `/resources`, `/contact`, plus a 404 page.

## Editing school information

Almost every school fact is in **`src/data/school.ts`**:

- address, phone numbers, WhatsApp, social links
- affiliation number (`3630266`) and verification note
- visiting hours (both published versions, flagged for confirmation)
- achievements and resource links
- FAQs and WhatsApp message helpers

Change a value once and it updates everywhere it is used.

### Photographs

Genuine photographs are in `public/images` and described in `src/data/media.ts`. Captions and alt text live in the manifest. Library, hostel and music images are deliberately designed placeholders — replace them with real school photographs when available.

### Enquiries

The admission form and contact form do **not** store data or take payments. They build a prefilled WhatsApp message to the school number `8096192354`, which the visitor reviews and sends in WhatsApp. The admission form is an **enquiry only**; it does not confirm a seat, admission or fee.

## Content and verification notes

This site intentionally avoids inventing school claims. Before publishing, the school office should confirm:

- the affiliation number and current CBSE particulars
- the correct visiting hours — the school website lists both 9:00 AM–4:00 PM and 9:00 AM–5:30 PM
- current fee, admission and hostel details (not reproduced here)
- the 2024 NSEJS/RMO records before adding any further names or claims
- that the school is happy with the public photographs reproduced from its website

Achievements are limited to the supplied 2024 material: state-topper recognition in NSEJS and RMO, and K. Thapaswi's national-level RMO-2024 selection. No ranks, percentages or additional awards have been created.

## Accessibility and performance

- Responsive from 320 px upward; mobile navigation and touch-friendly controls
- Visible focus styles, semantic landmarks, labelled form fields and alt text
- `prefers-reduced-motion` support disables smooth scrolling and long transitions
- No WebGL, video backgrounds or heavy 3D libraries
- Photographs are lazy-loaded below the fold

## Repository

GitHub: `https://github.com/pentavenky30-sudo/KGR-HIGH-SCHOOL-CBSE`

## Status

Ready for demonstration and deployment on GitHub Pages. School-specific facts marked for confirmation should be verified with the school office before a public launch.
