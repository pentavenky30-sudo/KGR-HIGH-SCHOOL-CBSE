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

Production build:

```bash
npm run build
npm run preview
```

## Deploy to Vercel

The repository includes `vercel.json` with the SPA rewrite needed for routes such as `/about` and `/admissions`.

1. Push this project to GitHub.
2. Sign in to [vercel.com](https://vercel.com) and choose **Add New → Project**.
3. Import the `KGR-HIGH-SCHOOL-CBSE` repository.
4. Vercel should auto-detect **Vite**. Confirm these settings:
   - **Framework Preset:** Vite
   - **Root Directory:** `./` (the repository root)
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
5. Leave environment variables empty — the site has no backend or secrets.
6. Click **Deploy**. The first build normally takes 1–2 minutes.
7. Open the generated `*.vercel.app` URL and test every route. Add a custom domain later under **Project → Settings → Domains** if required.

CLI alternative:

```bash
npm i -g vercel
vercel
vercel --prod
```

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
  images/        Genuine school photographs
  favicon.svg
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

Ready for demonstration and Vercel deployment. School-specific facts marked for confirmation should be verified with the school office before a public launch.
