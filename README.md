# Lokesh Sharma · Developer portfolio

A React and TypeScript portfolio with a midnight blue theme, five project case studies, an interactive backend & web architecture diagram, and a Vercel contact function.

## Local development

Use Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Copy `.env.example` to `.env.local` to configure email and public site settings. Without provider settings, the contact function returns an unavailable state and visitors can use the direct email link.

If PowerShell blocks the npm script shim, use `npm.cmd` in place of `npm`.

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run preview
```

`npm run preview` serves the prerendered home and case study pages. Use the dev server or a Vercel preview to exercise the contact function.

## Deploy on Vercel

1. Import the repository as a Vite project. Use `npm run build` as the build command and `dist` as the output directory. The `api/contact.ts` function is deployed from the repository root. [Vite on Vercel](https://vercel.com/docs/frameworks/frontend/vite)
2. Set `VITE_SITE_URL` to the final HTTPS origin. The build generates per-project HTML metadata, canonical URLs, Open Graph metadata, a sitemap, and robots rules. Vercel’s production project URL is used when available if the explicit origin is blank.
3. Configure `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` with a sender on a verified domain, and `CONTACT_TO_EMAIL` with the destination inbox. [Resend Send Email API](https://resend.com/docs/api-reference/emails/send-email)
4. Configure `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, and a long random `CONTACT_RATE_SECRET`. The endpoint allows five valid attempts per IP per hour and stores a keyed hash of the IP. [Upstash Redis REST API](https://upstash.com/docs/redis/features/restapi)

## Update content

Professional details live in `src/data/` (`profile.ts`, `skills.ts`, `experience.ts`, and `projects.ts`).
