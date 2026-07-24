# Maher Kolakji Portfolio — Implementation Plan

## Information architecture

- Locale-first public site: `/en/...` and `/ar/...`, with `/` redirecting to the preferred/default English locale.
- Primary navigation: Home, Projects, About, Resume, Contact.
- Three honest, data-driven project case studies: TeamFlow, SignalGuard, and SouqSync.
- Personal facts, links, education, skills, and project data live in typed configuration files. Empty optional values never create dead controls.

## Page structure

- Home: hero, technical highlights, featured work, engineering principles, contact call-to-action.
- Projects: search plus URL-backed technology and focus filters, with accessible result feedback.
- Case study: overview, objectives, implemented feature scope, architecture diagram and explanation, ownership table, failure-state matrix, accessibility, performance, testing, and lessons.
- About: professional summary, background, values, categorized skills, and learning approach.
- Contact: configured contact methods with an honest email fallback; no fake form.
- Resume: configuration-generated, bilingual, print-optimized resume with print action and conditional PDF download.
- Not found: localized recovery path.

## Content model

- Zod schemas define profile, skills, education, social links, and project records.
- `content/*.ts` exports editable data; `lib/content.ts` validates it at module boundaries.
- Localized copy is stored by locale alongside technical identifiers, which remain LTR.
- Project links and resume assets are optional and rendered only when configured.

## Localization strategy

- Next.js locale segment with statically generated `en` and `ar` routes.
- Typed message dictionaries for interface copy and localized project content.
- Middleware redirects unprefixed paths to `/en`.
- Language switching replaces only the locale segment and preserves the current page and query string.
- Metadata, JSON-LD, sitemap entries, navigation labels, and document language are localized.

## RTL strategy

- Locale layout sets `lang` and `dir` at the document root.
- CSS logical properties drive spacing and alignment.
- Directional icons use RTL-aware transforms; code, technology labels, URLs, diagrams, and identifiers are isolated as LTR.
- Arabic uses a readable system font stack and receives layout stress coverage in component and end-to-end tests.

## Animation strategy

- Framer Motion is limited to a soft hero entrance, viewport section reveals, and project-card lift.
- Motion is decorative only; content order and meaning remain intact without it.
- `prefers-reduced-motion` disables transforms and nonessential transitions.

## SEO strategy

- Static locale routes and generated metadata per page and case study.
- Canonical and `hreflang` alternates, Open Graph, Twitter cards, sitemap, and robots.
- `Person` and `CreativeWork` JSON-LD include only configured, supported facts.
- A configurable canonical site URL avoids hard-coded deployment assumptions.

## Accessibility strategy

- WCAG 2.2 AA-oriented landmarks, skip link, heading order, visible focus, semantic controls, status announcements, and sufficient contrast.
- Keyboard-operable navigation, menus, theme/language controls, filters, and print action.
- Diagrams include adjacent text explanations; data previews are semantic and do not rely on color alone.
- Reduced motion, forced-color resilience, accessible names, and automated Axe coverage.

## Testing strategy

- Vitest: content validation, locale and URL helpers, conditional-link behavior, and metadata helpers.
- React Testing Library: navigation, switches, filters, RTL, resume, and contact fallback.
- Playwright: primary journeys, locale preservation, URL filters, keyboard navigation, hidden links, print resume, and Axe scans.
- Completion gate: format check, lint, strict typecheck, unit/component tests, Playwright suite, and production build.

## Delivery sequence

1. Scaffold strict Next.js, Tailwind, linting, formatting, test, and Playwright configuration.
2. Implement validated content and complete English/Arabic dictionaries.
3. Build the global shell, design system, theme, locale behavior, and accessible motion primitives.
4. Build every page and all three detailed case studies.
5. Add metadata, structured data, sitemap, robots, print styling, diagrams, and preview replacement workflow.
6. Add unit, component, end-to-end, and Axe tests.
7. Validate lint, typecheck, tests, and production build; document customization and deployment.
