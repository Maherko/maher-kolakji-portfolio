# Deployment

## Preflight

1. Install Node.js 22+ and run `npm install`.
2. Replace `profile.siteUrl` in `content/profile.ts` with the final HTTPS origin.
3. Complete the checklist in `CONTENT_GUIDE.md`.
4. Run:

```bash
npm run format:check
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run build
npm run build:next
```

## Standard Next.js hosting

For Sites, use `npm run build`; it creates a vinext/Cloudflare artifact under `dist` and copies the connected hosting metadata into it. For a standard Node.js Next host, use `npm run build:next`. No runtime secrets are required in the current configuration.

## Post-deployment

- Check `/en`, `/ar`, all case studies, `/sitemap.xml`, and `/robots.txt`.
- Confirm locale switching preserves path and query.
- Validate print preview for both resume locales.
- Run an accessibility scan against production.
- If a custom domain is attached, update `profile.siteUrl` and redeploy.
