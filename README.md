# Ayush Das — Portfolio

Personal portfolio website for **Ayush Das**, IT Engineer at Keysight Technologies.

**Live:** [ayush-dass.github.io](https://ayush-dass.github.io)

## Highlights

- **Bespoke Light & Dark Themes** — Pure obsidian dark mode and warm linen light mode synced with OS preference, dynamic favicon, and live `theme-color` meta updates.
- **Smooth Motion & Scroll Choreography** — Lenis momentum scrolling, Framer Motion reveals, active section scroll-spy pill, and a revolving tech-skills orbit in the hero.
- **Interactive Case Studies** — Modal drawers with scoped smooth scroll, architecture flow diagrams, keyboard navigation (`←` / `→` / `Esc`), and full focus trapping.
- **Command Palette (`Ctrl+K` / `⌘K`)** — Jump to sections, open case studies, download resume, toggle theme, open GitHub, or copy the site URL.
- **Direct Contact Form** — Client-side validated inquiry form powered by Web3Forms.
- **Zero External Font Requests** — Self-hosted variable fonts (`Inter`, `Plus Jakarta Sans`, `JetBrains Mono`) bundled directly in the static export.
- **SEO & PWA Ready** — Open Graph social preview card (`1200×630`), canonical URL, structured JSON-LD, sitemap, `robots.txt`, custom 404 page, and web manifest.

## Tech Stack

- **Framework:** Next.js 15 (App Router, `output: "export"`)
- **Language:** TypeScript, React 19
- **Styling:** Tailwind CSS v4
- **Motion & Scroll:** Framer Motion, Lenis
- **Icons:** Lucide React
- **Fonts:** `@fontsource-variable/inter`, `@fontsource-variable/plus-jakarta-sans`, `@fontsource-variable/jetbrains-mono`
- **Hosting:** GitHub Pages via GitHub Actions

## Local Development

```bash
npm install
npm run dev
```

Create a `.env.local` file in the project root to enable contact form submissions locally:

```env
NEXT_PUBLIC_WEB3FORMS_KEY=your_web3forms_access_key
```

## Checks & Production Build

```bash
npx tsc --noEmit
npm run lint
npm run build
```

The static export is generated in `./out/`.

## Deployment

Pushes to `main` trigger [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which runs type-checking, linting, builds the static export (using the `NEXT_PUBLIC_WEB3FORMS_KEY` repository secret), and deploys to GitHub Pages.
