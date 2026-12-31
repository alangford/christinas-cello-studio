# Christina's Cello Studio

A React + TypeScript website built with Vite. Page content and images are stored in this project; the build does not fetch content or assets from Wix.

## Requirements

Node.js 20.19+ (or 22.12+).

## Local development and build

```bash
npm install
npm run dev       # start the local development server
npm run build     # type-check and create the production site in dist/
npm run preview   # preview the production build locally
```

The production build is a single-page application: `dist/index.html` is the only HTML entry point, with shared JavaScript/CSS and image assets alongside it. It does not generate a separate folder and `index.html` for every route. Merging a pull request into `main` builds the site and publishes it to S3 (`.github/workflows/upload-to-s3.yml`).

### Hosting on both domains

The app can be served on either `www.christinascellostudio.com` or `christina.alangford.io`; domain acceptance is configured in DNS and the hosting layer, not in the Vite build. If using S3 behind CloudFront:

1. Add both hostnames as **Alternate domain names (CNAMEs)** on the same CloudFront distribution.
2. Attach an ACM TLS certificate in **US East (N. Virginia / us-east-1)** that covers both hostnames.
3. Point the DNS records for both hostnames to that CloudFront distribution.
4. No CloudFront rewrite is needed for page URLs. `scripts/deploy-site.sh` uploads `index.html` a second time under each path in `src/content/routes.json` (such as `about` and `lessons`), so direct visits and refreshes work. A new page needs an entry in that file as well as in `src/App.tsx`.

The canonical SEO URL remains `https://www.christinascellostudio.com`. The alternate domain can still serve the app; if you want it to redirect to the canonical domain instead, configure that as a separate CloudFront redirect rule.

## Editing content

- Page text lives in `src/pages/`.
- Page titles and descriptions: `src/content/routes.json`.
- Photos and their alt text: `src/content/images.json`; image files are in `public/images/`.
- Phone, email and social links: `src/content/site.ts`.
- Lesson prices (home and Pricing pages): `src/components/Rates.tsx`.
- Colours and type sizes: `src/styles/tokens.css`.
- Testimonials and their paired images: `src/pages/Testimonials.tsx`.
- The playable strings on the Recordings page are in `src/components/Strings.tsx`. Remove their section from `src/pages/Recordings.tsx` to take them out.
- The contact details, map and form on the home and Contact pages: `src/components/Booking.tsx`.

## Contact form

A static site has nowhere to receive form posts. By default the form opens the visitor's email app with the message filled in. To have it send directly instead, copy `.env.example` to `.env` and set `VITE_FORM_ENDPOINT` to a service that accepts a JSON POST with `name`, `email` and `message`. Rebuild after changing it.
