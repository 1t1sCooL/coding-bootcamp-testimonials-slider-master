# Frontend Mentor - Coding bootcamp testimonials slider solution

This is a solution to the [Coding bootcamp testimonials slider challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/coding-bootcamp-testimonials-slider-4FNyLA8JL). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Development](#development)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Navigate the slider using either their mouse/trackpad or keyboard
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

| Desktop — slide 1                                    | Desktop — slide 2                                    |
| ---------------------------------------------------- | ---------------------------------------------------- |
| ![Desktop slide 1](./screenshot-desktop-slide-1.webp) | ![Desktop slide 2](./screenshot-desktop-slide-2.webp) |

| Mobile — slide 1                                   | Mobile — slide 2                                   |
| -------------------------------------------------- | -------------------------------------------------- |
| ![Mobile slide 1](./screenshot-mobile-slide-1.webp) | ![Mobile slide 2](./screenshot-mobile-slide-2.webp) |

### Links

- Solution URL: [Vercel](https://coding-bootcamp-testimonials-slider-five-eta.vercel.app/)
- Live Site URL: [mmalabugin.ru/CodingBootcampTestimonialsSlider](https://mmalabugin.ru/CodingBootcampTestimonialsSlider/)

## My process

### Built with

- **[SolidStart 2](https://docs.solidjs.com/solid-start)** — this challenge's new framework: the meta-framework for Solid. Version 2 dropped Vinxi and is now a plain Vite 8 plugin (`solidStart()` in `vite.config.ts`), with [Nitro 3](https://v3.nitro.build/) as the server layer. Nitro prerenders `/` at build time; `scripts/collect-static.mjs` copies `.output/public` into `dist/`, so Vercel and nginx serve plain static files.
- **SSR + hydration instead of client rendering.** The prerendered HTML already contains both slides, the controls and the footer; Solid's hydration attaches to that markup by `data-hk` keys instead of re-creating it. 8 kB of gzipped JS, no virtual DOM — signals update exactly the attributes that change (`class`, `inert`, the live region text).
- **No router.** It's a single page, so `app.tsx` renders the page directly and `@solidjs/router` never ships. A side benefit: the app works under any Vite `base` without teaching a router about it.
- **FSD.**
  - `shared` — `withBase` (Vite `base`-aware URLs), font config, the design's chevrons as inline SVG with `currentColor`, test setup
  - `entities/testimonial` — data, `TestimonialPhoto`, `TestimonialQuote`, `TestimonialAuthor`
  - `features/slide-navigation` — pure `cycleIndex` and `arrowKeyStep`, the `createCarousel` signal model, `useArrowKeys`, `SliderControls`
  - `widgets` — `testimonial-slider` (composition + status text), `site-footer`
  - `pages/testimonials`, `app` (root component, HTML document, client/server entries, global styles)
- **Accessibility.** The slider is a labelled `region` with `aria-roledescription="carousel"`; each slide is a `figure` (photo, `blockquote`, `figcaption` with `cite`) labelled “1 of 2”. Hidden slides are `inert` — out of the tab order and the accessibility tree. A polite live region announces “Testimonial 2 of 2: John Tarkpor”. ←/→ work anywhere on the page, but not with modifiers or inside form fields.
- **Pixel matching by measurement.** Text rows, the photo, the background pattern, the zig-zag, the dots and the chevrons were measured in the JPG designs and in Playwright screenshots with Pillow. Desktop matches to the pixel on both slides; mobile within 1–2 px. The text column (632 px) is the only width where both slides break into the design's lines.
- **Performance.** ~44 kB for HTML + CSS + JS (gzip) + font. Inter is subset to Latin‑1, pinned to `opsz` 14 and `wght` 300–700 and shipped as one 30 kB variable woff2 with `preload` + `font-display: optional`. Photos are WebP (−44 % vs. the JPGs); Tanya's photo is `fetchpriority="high"`, John's is low priority but loads up front, so switching never waits for the network. The three decorative SVGs are inlined into the CSS. Hashed assets are cached as immutable in nginx and on Vercel.
- Desktop-first CSS with `em` media queries, logical properties, `rem` sizes, one `--photo` variable that scales the whole tablet/mobile composition, and the crossfade only inside `@media (prefers-reduced-motion: no-preference)`.
- **Tests:** Vitest 5 in three projects — `unit` (node: pure functions, data, URL/font config, the static-collect script), `components` (happy-dom + `@solidjs/testing-library` + user-event: every component, the carousel model, keyboard handling and an integration test of the whole page) and `ssr` (node, Solid's server build: the prerendered document). 69 tests, plus ESLint (`eslint-plugin-solid`) and `tsc --noEmit`.

### What I learned

- **SolidStart 2 = a Vite plugin.** `app.config.ts` and Vinxi are gone; framework options (`appRoot`, `ssr`, `serverFunctions`, …) go into `solidStart()` and deployment into `nitro()`. `appRoot: './src/app'` lets the FSD `app` layer own `app.tsx` and both entries.
- **The `static` Nitro preset vs. prerender.** With `preset: 'static'` the current Nitro beta fails after prerendering (a second SSR build gets an HTML input). The default preset with `prerender.routes: ['/']` produces the same static `public` directory.
- **`base` and the router.** SolidStart derives `import.meta.env.SERVER_BASE_URL` from Vite's `base`, but `<Router>` needs it passed explicitly — and the prerenderer still requests `/`, which then matches no route. Dropping the router for a one-page site removes the problem.
- **Solid reads props lazily.** Reading `props.x` once in the component body loses reactivity (`eslint-plugin-solid` flags it); the carousel takes `length` as an accessor, and the index is a memo clamped to the current length.
- **Design typography details.** The design's quotes are “`“ text ”`” with spaces; non-breaking spaces keep the closing mark from wrapping alone at 320 px without changing any line in the 375/1440 designs.

### Continued development

- Swipe gestures on touch screens (pointer events), keeping the buttons as the accessible path.
- An optional autoplay with a visible pause button (WCAG 2.2.2).

### Useful resources

- [SolidStart docs](https://docs.solidjs.com/solid-start) and the [v2 migration guide](https://docs.solidjs.com/solid-start/v2/migrating-from-v1).
- [Nitro: prerendering](https://v3.nitro.build/docs/configuration).
- [WAI-ARIA APG: Carousel pattern](https://www.w3.org/WAI/ARIA/apg/patterns/carousel/).
- [MDN: `inert`](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/inert).
- [Feature-Sliced Design](https://feature-sliced.design/).

## Development

```bash
npm install
npm run dev          # SolidStart dev server (Vite)
npm test             # vitest: unit + components + ssr
npm run lint         # eslint + eslint-plugin-solid
npm run typecheck    # tsc --noEmit
npm run build        # tsc, vite build (client + server + prerender), copy .output/public → dist/
```

Deploy convention: `main` targets **Vercel** (`base` commented out in `vite.config.ts`). The `deploy` branch sets `base: '/CodingBootcampTestimonialsSlider/'`; Jenkins builds that branch into an nginx image (Docker Hub `1t1scool/coding-bootcamp-testimonials-slider-master`) and Kubernetes serves it at `mmalabugin.ru/CodingBootcampTestimonialsSlider/`.

## Author

- Website - [mmalabugin.ru](https://mmalabugin.ru/)
- Frontend Mentor - [@1t1sCooL](https://www.frontendmentor.io/profile/1t1sCooL)
- Twitter - [@vi_el_mar](https://www.twitter.com/vi_el_mar)
- Telegram - [@ItIsCooL](https://t.me/ItIsCooL)
