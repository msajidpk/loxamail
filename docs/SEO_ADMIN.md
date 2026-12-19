# SEO admin panel

The SEO panel is available at `/admin/seo` for signed-in internal users.

## Setup

Apply the Prisma migration before using the panel:

```bash
npx prisma migrate deploy
```

If the tables are missing, public pages keep using the built-in SEO defaults and admin saves fail with a server error.

## Screens

- `/admin/seo` — site name, canonical domain, default description, verification codes, GA4 ID, global head/body code and extra robots rules.
- `/admin/seo/pages` — per-page title, description, canonical, index/follow, Open Graph, JSON-LD and head/body code.
- `/admin/seo/sitemap` — include/exclude URLs, custom URLs, priority, change frequency, last modified and the rebuild button.

## Revalidation

Saving any SEO setting or sitemap entry calls `revalidatePath()`. The sitemap is generated dynamically from the database at `/sitemap.xml`; the rebuild button refreshes it rather than writing a static file into `public/`.

## Code snippets

Head/body code and extra JSON-LD are rendered only on public pages. Critical verification codes should use the dedicated fields so they are emitted as metadata tags in `<head>`. Raw scripts and pixels are rendered from the admin fields; arbitrary code is intentionally restricted to internal admins and recorded in `AuditEvent`.
