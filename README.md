# Embark website

Astro 4 static site with one Netlify Function for the contact form.

## Run locally

```
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs to dist/
npm run preview    # serves dist/
```

Node 20 or later.

## Deploy (Netlify)

1. Push this folder to a Git repository and create a Netlify site from it. `netlify.toml` already sets the build command (`npm run build`), the publish folder (`dist`) and the functions folder.
2. Point embark-growth.com at the site. www redirects to the apex domain.
3. Deploy previews and branch deploys get a `Disallow: /` robots.txt automatically, so only production is indexed.

## Contact form

The form posts to `/.netlify/functions/contact`. Until one delivery route is configured it returns 503 and the page shows an error with the email fallback. It never shows a false success.

Set in Netlify > Site configuration > Environment variables:

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key (option A: email delivery) |
| `CONTACT_TO` | Inbox that receives enquiries |
| `CONTACT_FROM` | Verified sender, for example `Embark Website <web@embark-growth.com>` |
| `CONTACT_WEBHOOK_URL` | Option B: post enquiries to a CRM or automation webhook instead |
| `ALLOWED_ORIGINS` | Optional, comma separated, for example `https://embark-growth.com` |

Spam protection: hidden honeypot field and a 3 second minimum fill time.

## Analytics

Edit `src/content/analytics.ts`:

- `gtmId` (GTM-XXXX) or `ga4Id` (G-XXXX). Nothing loads until one is set and the visitor accepts the consent banner.
- `searchConsoleVerification` for the Google Search Console meta tag.

Events pushed to `dataLayer`: `cta_click`, `nav_click`, `embark_plus_click`, `case_study_view`, `filter_use`, `form_start`, `form_submit_success`, `form_submit_error`, `email_click`, `phone_click`. Any element with `data-track="name"` sends a click event.

## Editing content

All copy lives in `src/content/site.ts`: capabilities, sectors, case studies, client roster, contact details, page meta. Pages and the sitemap update from it.

- Images: `src/assets/work` (case studies), `src/assets/logos` (client logos), `src/assets/fluid` (Fluid Lines artwork). Files are matched by name in `src/content/images.ts`.
- Team: add people to the `TEAM` array in `src/pages/about/index.astro` (name, role, photo). Placeholder cards show until then.
- LinkedIn: set `SITE.linkedin` in `site.ts` and the footer link and schema `sameAs` appear.
- Privacy policy: `src/pages/privacy-policy/index.astro` is a placeholder and is set to noindex. Replace the text and remove the noindex.

## Structure

```
src/
  content/   site.ts, images.ts, analytics.ts
  layouts/   Base.astro (SEO, schema, consent, analytics)
  components/ Header, Footer, FluidLines, CaseCard, LogoWall, Closing, PageHero, Breadcrumbs
  pages/     home, why-embark, what-we-do/[slug], who-we-work-with/[slug], our-work/[slug], about, contact, privacy-policy, 404
  styles/    global.css (tokens, type scale, grids, buttons)
netlify/functions/contact.mjs
```
