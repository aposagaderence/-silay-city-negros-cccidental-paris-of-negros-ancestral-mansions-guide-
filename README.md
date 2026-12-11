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
- `/visit` — practical visitor information and a demo inquiry form

## Built with

- Astro static site generation
- Tailwind CSS v4 through its Vite plugin, with project design tokens in `src/styles/global.css`
- GSAP and ScrollTrigger for reduced-motion-aware page and scroll reveals
- A persistent light/dark theme preference and responsive navigation

## Content and form notes

Structured destination content lives in `src/data/`. Attraction hours, event dates and transport schedules can change; confirm details with official local sources before travelling. The form on `/visit` demonstrates accessible client-side form layout and validation only: it does not transmit or store submissions.

Photographs are illustrative remote image references, not verified documentation of the named Silay sites. Replace them with locally verified, licensed destination photography before presenting the guide as an official resource.

## Build and deploy

```sh
npm run build
npm run preview
```

The site is configured as a static Astro build and can be deployed to Vercel by importing the repository. The default Astro build command and `dist` output directory are suitable for Vercel's static hosting.
