# Content customization guide

All fields below are intentionally editable without changing UI components.

## Must customize before public deployment

In `content/profile.ts`:

- `email`: add Maher’s real address, or leave empty.
- `github`: add the full real profile URL, or leave empty.
- `linkedin`: add the full real profile URL, or leave empty.
- `siteUrl`: replace `https://example.com` with the production origin.
- `resumePdf`: add a public path only after placing a real PDF in `public/resume/`.
- Review both `summary.en` and `summary.ar`.

In `content/education.ts`:

- `institution`: add the real institution in both languages if it should be public.
- `dates`: add only verified dates.
- `experience`: currently empty. Add roles only from verified work history.

In `content/projects.ts`, verify against each real repository:

- `features`: remove anything not implemented.
- `technologies` and `focusTags`.
- `architecture`, `performance`, and `testing`.
- `repository` and `demo`: add only working public URLs.
- `status`: change only when the real project status changes.

## Optional customization

- `profile.title`, `location`, and `availability`.
- Skill categories in `content/skills.ts`.
- Page-level interface copy in `messages/*.json`.
- CSS interface previews in `components/project-preview.tsx`, or replace them using the screenshot workflow in `README.md`.

## Content rules

- Every public claim must be supportable.
- Do not add employers, clients, dates, outcomes, metrics, or awards without evidence.
- Keep technical identifiers LTR in Arabic content.
- Natural Arabic phrasing is preferred over literal translation.
- Leave an optional value empty to hide it cleanly.
