# गावरान गोल्ड · Gaoran Gold Tea 🍃

A static marketing website for **Gaoran Gold (गावरान गोल्ड)** — premium **Darjeeling CTC
tea**. Tagline **शेतातून थेट कपात** · *Pure · Fresh · Natural*. Built with **Angular 19**
(standalone components, lazy-loaded routes, SCSS design system).

## Brand

- **Palette:** crimson red + gold + cream (green reserved for the farm emblem & leaves)
- **Type:** Playfair Display (display), Montserrat (body/UI), **Baloo 2** (Devanagari)
- **Product:** one tea — Gaoran Gold Premium CTC Tea — in four packs:
  **100 g ₹50 · 250 g ₹110 · 500 g ₹210 · 1 kg ₹410** (price-per-gram shown on each card)

## Tech stack

- Angular 19 (standalone components + signals)
- SCSS with a token-based design system (`src/styles.scss`)
- Reactive Forms (contact page)
- No backend — fully static, deployable to any static host

## Getting started

```bash
npm install        # install dependencies
npm start          # dev server at http://localhost:4200
npm run build      # production build into dist/
```

## Folder structure

```
src/
├── index.html                  # fonts, meta, <app-root>
├── styles.scss                 # global design system (tokens, buttons, page-hero)
├── main.ts                     # bootstrap
└── app/
    ├── app.component.*          # shell: header + <router-outlet> + footer
    ├── app.config.ts            # router + scroll restoration providers
    ├── app.routes.ts            # lazy-loaded page routes
    ├── core/
    │   ├── models/
    │   │   └── product.model.ts # ProductInfo + TeaPack interfaces
    │   └── services/
    │       └── product.service.ts   # single product info + pack sizes/prices
    ├── shared/
    │   ├── directives/
    │   │   └── reveal.directive.ts  # scroll-in reveal animation
    │   └── components/
    │       ├── logo/            # circular farm/tea-garden emblem (SVG)
    │       ├── header/          # sticky bilingual navbar (responsive)
    │       ├── footer/          # site footer + newsletter
    │       └── pack-card/       # stylised crimson pack card (per size)
    └── pages/
        ├── home/                # hero, PURE·FRESH·NATURAL, about, packs, brew, reviews
        ├── about/               # brand story, values, garden-to-cup process
        ├── products/            # pack sizes + product spec table
        └── contact/             # reactive-form contact page
```

## Product images

Real pack artwork lives in `public/products/`:

- `gaoran-front.jpg` — full front panel (used in the hero 3D pack & product showcase)
- `gaoran-front-clean.jpg` — front panel without the printed weight band (used in the
  pack cards, which overlay their own size badge)

Both were cropped from the official 1 kg dieline. To use nicer studio/mockup photos,
drop them into `public/products/` and update the `src` paths in
`pages/home/home.component.html`, `pages/products/products.component.html`, and
`shared/components/pack-card/pack-card.component.html`.

## Editing product / prices

All product copy and pack sizes/prices live in
`src/app/core/services/product.service.ts`:

- `info` — brand names, tagline, about copy, ingredients, origin, shelf life
- `packs` — array of `{ size, grams, price, popular }`. Set `price` (₹) to show it as
  "Add to cart"; leave it `null` to render "Price on request" / "Enquire now".

## Customising the look

All colours, fonts, spacing and radii are CSS variables at the top of `src/styles.scss`
(`:root`). Change them once and the whole site follows.
