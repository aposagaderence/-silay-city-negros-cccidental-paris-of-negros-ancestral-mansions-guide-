# Silay, Slowly

A multi-page cultural heritage and visitor guide to Silay City, Negros Occidental — a visitor-oriented project, not a commercial website.

## Run locally

Requires Node.js 22.23.4 or newer.

```sh
npm install
npm run dev
```

## Routes

- `/` — destination introduction and featured heritage
- `/landmarks` — six heritage places and attractions
- `/festivals` — annual celebrations and visitor etiquette
- `/visit` — practical visitor information and the visitor inquiry form

## Built with

- Astro static site generation
- Tailwind CSS v4 through its Vite plugin, with project design tokens in `src/styles/global.css`
- GSAP and ScrollTrigger for reduced-motion-aware page and scroll reveals
- A persistent light/dark theme preference and responsive navigation

## Content and form notes

Structured destination content lives in `src/data/`. Attraction hours, event dates and transport schedules can change; confirm details with official local sources before travelling. The form on `/visit` posts to a server-side Resend contact route, validates submissions, includes a honeypot, and redirects to a thank-you or error page. The visitor's email is used as the reply-to address; the message is delivered to `CONTACT_TO_EMAIL`.

To receive inquiries in Gmail:

1. Copy `.env.example` to `.env` for local development.
2. Set `RESEND_API_KEY` to a real API key from [Resend](https://resend.com/api-keys) (it starts with `re_`; this is not your email address).
3. Set `CONTACT_TO_EMAIL` to the Gmail or Google Workspace inbox where inquiries should arrive.
4. In Resend, verify the recipient address. The default `onboarding@resend.dev` sender can only deliver to the Resend account's verified recipient. To send to a different Gmail inbox, verify a domain in Resend and set `CONTACT_FROM_EMAIL` to an address on that domain (for example, `Silay Visitor Guide <inquiries@your-domain.com>`).
5. For the live site, add these values under the Vercel project's environment variables and redeploy. Local `.env` values do not configure the deployed site.

The sample API key in `.env.example` is not usable. Never expose the API key in client-side code or commit it.

Photographs are illustrative remote image references, not verified documentation of the named Silay sites. Replace them with locally verified, licensed destination photography before presenting the guide as an official resource.

## Build and deploy

```sh
npm run build
npm run preview
```

The site is configured as a static Astro build and can be deployed to Vercel by importing the repository. The default Astro build command and `dist` output directory are suitable for Vercel's static hosting.
