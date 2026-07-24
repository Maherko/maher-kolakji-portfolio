# Content customization guide

All fields below are intentionally editable without changing UI components.

## Must customize before public deployment

In `content/profile.ts` (now populated from Maher’s supplied CV; review whenever the CV changes):

- `phone`, `email`, `github`, and `linkedin`: verified from the supplied CV.
- `siteUrl`: replace `https://example.com` with the production origin.
- `resumePdf`: points to the supplied CV at `public/resume/maher-kolakji-cv.pdf`.
- Review both `summary.en` and `summary.ar`.

In `content/education.ts`:

- Education, dates, Cellusys, 3miles, Al Baraka Bank, and Syria International Islamic Bank entries are populated from the supplied CV.
- Update role descriptions and dates only when verified against a newer CV.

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
