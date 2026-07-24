# Architecture

## Boundaries

- `content/`: editable facts and case-study records.
- `content/schemas.ts`: Zod contract for public content.
- `lib/content.ts`: validated boundary and localization helpers.
- `messages/`: interface dictionaries.
- `app/[locale]/`: statically generated locale-first routes.
- `components/`: reusable server/client UI; client components exist only for interaction or motion.

## Rendering

Pages are React Server Components by default. Project cards, filters, locale/theme controls, and animation wrappers are client components. Case studies and resume are generated from validated content.

## State

Portfolio state is deliberately small: theme is persisted by `next-themes`; locale comes from the route; project search/filter state lives in URL parameters; mobile navigation is local state.

## RTL

The locale layout owns root `lang` and `dir`. Logical CSS properties and Tailwind `start`/`end` utilities handle mirroring. Technical previews, tags, tables where necessary, Mermaid source, and code opt into LTR.

## Visual media

CSS previews are honest illustrative interface previews and use no unrelated stock imagery. See `README.md` for the real-screenshot replacement process.
