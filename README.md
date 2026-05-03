# Atlas Studio — Nuxt UI Final Project

A 4-page marketing/portfolio site built with **Nuxt 4**, **Nuxt UI v4**, and a custom Tailwind CSS theme. Deployed on **Vercel**.

## Pages

| Route        | File                  | Key Nuxt UI components used |
|--------------|-----------------------|------------------------------|
| `/`          | `pages/index.vue`     | `UPageHero`, `UPageSection`, `UPageCTA` |
| `/about`     | `pages/about.vue`     | `UPageHeader`, `UPageBody`, `UPageSection` |
| `/portfolio` | `pages/portfolio.vue` | `UCarousel`, `UPageHeader`, `UPageSection` |
| `/contact`   | `pages/contact.vue`   | `UForm`, `UFormField`, `UAccordion`, `UPageHeader` |

All pages share `layouts/default.vue` which provides `UHeader` + `UNavigationMenu` + `UFooter`.

## Required components — coverage

- [x] `<UHeader>` — `layouts/default.vue`
- [x] `<UNavigationMenu>` — `layouts/default.vue`
- [x] `<UFooter>` — `layouts/default.vue`
- [x] `<UPageHero>` — `pages/index.vue`
- [x] `<UPageHeader>` — `pages/about.vue`, `portfolio.vue`, `contact.vue`
- [x] `<UPageBody>` — `pages/about.vue`
- [x] `<UPageSection>` — all four pages
- [x] `<UPageCTA>` — `pages/index.vue`
- [x] `<UCarousel>` — `pages/portfolio.vue` (4 items)
- [x] `<UForm>` + `<UFormField>` — `pages/contact.vue` (3 validated fields)
- [x] `<UAccordion>` — `pages/contact.vue` (4 FAQ items)

## Custom theme

Brand palette is defined in `assets/css/main.css` via Tailwind v4's `@theme` block:

```css
@theme static {
  --color-brand-50:  #f0f9ff;
  --color-brand-100: #e0f2fe;
  --color-brand-200: #bae6fd;
  --color-brand-300: #7dd3fc;
  --color-brand-400: #38bdf8;
  --color-brand-500: #0ea5e9;
  --color-brand-600: #0284c7;
  --color-brand-700: #0369a1;
  --color-brand-800: #075985;
  --color-brand-900: #0c4a6e;
  --color-brand-950: #082f49;
}
```

Nuxt UI is configured to use `brand` as its primary color in `app.config.ts`:

```ts
export default defineAppConfig({
  ui: {
    colors: { primary: 'brand' }
  }
})
```

## Local development

```bash
npm install
npm run dev
```

## Deploying to Vercel

Push to GitHub, then import the repo in Vercel. Nuxt is auto-detected.

## Project structure

```
nuxt-final/
├── nuxt.config.ts           # modules: ['@nuxt/ui'], colorMode: { disable: true }
├── app.config.ts            # ui.colors.primary = 'brand' + site metadata
├── app.vue                  # <UApp><NuxtLayout><NuxtPage/></NuxtLayout></UApp>
├── assets/css/main.css     # @import "tailwindcss"; @import "@nuxt/ui"; + @theme
├── layouts/default.vue      # UHeader + UNavigationMenu + UMain + UFooter
├── components/
│   └── Card.vue             # Tailwind-only card component
└── pages/
    ├── index.vue            # Home: UPageHero + UPageSection + UPageCTA
    ├── about.vue            # About: UPageHeader + UPageBody + UPageSection
    ├── portfolio.vue        # Portfolio: UPageHeader + UCarousel + UPageSection
    └── contact.vue          # Contact: UPageHeader + UForm + UAccordion
```