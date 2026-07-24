# Maher Kolakji Portfolio

A bilingual, locale-routed portfolio for frontend engineering applications. It uses Next.js App Router, strict TypeScript, Tailwind CSS, shadcn-style UI primitives, Framer Motion, next-intl, Zod, Vitest, React Testing Library infrastructure, Playwright, and Axe.

## Setup

Requires Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`; middleware redirects to `/en`. Arabic lives at `/ar`.

## Commands

```bash
npm run dev
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run build
npm run build:next
npm run start
npm run analyze
```

`build` creates the vinext/Cloudflare artifact used by Sites. `build:next` runs the canonical Next.js compiler as an additional compatibility gate.

## Configuration

- Personal identity, location, email, social URLs, canonical URL, availability, summary, and PDF path: `content/profile.ts`
- Project content, status, technology, repository/demo URLs, and case-study details: `content/projects.ts`
- Skill categories: `content/skills.ts`
- Education and optional experience: `content/education.ts`
- UI translations: `messages/en.json` and `messages/ar.json`

Empty optional fields are intentionally hidden. Do not add placeholder URLs.

## Add or edit a project

Add a record conforming to `projectSchema` in `content/projects.ts`. Provide both English and Arabic for every localized field, a unique slug, an honest status, implemented features only, and evidence-based performance/testing notes. Add its slug to the schema and preview union if creating a fourth visual.

## Replace interface previews with screenshots

The current previews are explicitly labeled CSS interface previews. To add real media:

1. Store optimized WebP or AVIF files under `public/projects/<slug>/`.
2. Add typed screenshot metadata to the project record.
3. Update `ProjectPreview` to render `next/image` when screenshot metadata exists and retain the CSS preview as fallback.
4. Write accurate alt text describing the information visible, not “screenshot”.
5. Test both directions and narrow mobile layouts. Never label a mockup as a deployed-product screenshot.

## Social links and contact

Set `email`, `github`, and/or `linkedin` in `content/profile.ts`. The contact page uses only these real methods and never simulates form delivery.

## Resume PDF

The supplied CV is stored at `public/resume/maher-kolakji-cv.pdf`, and `resumePdf` points to it. Replace that file and update the path if the filename changes. The HTML resume also supports browser printing.

## Localization

Locale routes are generated for English and Arabic. The document receives the correct `lang` and `dir`; technical labels and diagrams remain LTR. Add interface copy to both message JSON files and domain content to typed content files.

## Deployment

See `DEPLOYMENT.md`. Update `profile.siteUrl` before production so canonical URLs, sitemap, and structured metadata point to the final host.
