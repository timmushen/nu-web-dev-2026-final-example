# Atlas Studio — Nuxt UI Final Project

A 4-page marketing/portfolio site built with **Nuxt 4**, **Nuxt UI v3**, **Tailwind CSS v4**, and a custom theme. Deployed on **Vercel**.

This repo is a **reference implementation** for the BKMT 3543 final project. Read it, run it, study how the pieces fit together — but do not copy it line-for-line. The goal is for you to make your own design and content decisions.

## Pages

| Route        | File                  | Key Nuxt UI components used                                                    |
|--------------|-----------------------|--------------------------------------------------------------------------------|
| `/`          | `pages/index.vue`     | `UPageHero`, `UPageSection`, `UPageCTA`, `UHeader`, `UFooter`                  |
| `/about`     | `pages/about.vue`     | `UPageHeader`, `UPageBody`, `UPageSection`, `UHeader`, `UFooter`               |
| `/portfolio` | `pages/portfolio.vue` | `UCarousel`, `UPageHeader`, `UPageSection`, `UHeader`, `UFooter`               |
| `/contact`   | `pages/contact.vue`   | `UForm` + `UFormField`, `UAccordion`, `UPageHeader`, `UPageSection`, `UHeader`, `UFooter` |

The site-wide navigation lives in `components/AppHeader.vue` and uses `UNavigationMenu` inside `UHeader`. The footer (`components/AppFooter.vue`) wraps `UFooter`.

## Required components — coverage checklist

- [x] `<UNavigationMenu>` — `components/AppHeader.vue`
- [x] `<UPageHero>` — `pages/index.vue`
- [x] `<UPageHeader>` — `pages/about.vue`, `portfolio.vue`, `contact.vue`
- [x] `<UHeader>` — `components/AppHeader.vue` (used on every page via the default layout)
- [x] `<UFooter>` — `components/AppFooter.vue` (used on every page via the default layout)
- [x] `<UCarousel>` — `pages/portfolio.vue`
- [x] `<UPageSection>` — every page
- [x] `<UPageCTA>` — `pages/index.vue`
- [x] `<UForm>` + `<UFormField>` — `pages/contact.vue`
- [x] `<UPageBody>` — `pages/about.vue`
- [x] `<UAccordion>` — `pages/contact.vue` (FAQ)
- [x] Custom Tailwind theme — `assets/css/main.css` (`@theme` block) + `app.config.ts` (`ui.colors`)

## Local development

```bash
npm install
npm run dev    # http://localhost:3000
```

Other scripts:

```bash
npm run build       # production build
npm run preview     # preview the production build
npm run typecheck   # type-check the project
```

## Where Tailwind shows up

Tailwind utility classes are used throughout the site. The repo is structured so you can see **three flavors** of styling side by side:

1. **Nuxt UI components** — `<UPageHero>`, `<UPageCTA>`, `<UCarousel>`, `<UForm>`, etc. These come pre-styled and accept variant props.
2. **Tailwind utilities composed inside Nuxt UI** — every page uses Tailwind classes like `grid`, `gap-6`, `md:grid-cols-3`, `mt-8` to lay components out.
3. **Pure Tailwind components, no Nuxt UI** — see `components/StatCard.vue` and `components/SkillBadge.vue`. These are plain Vue SFCs styled entirely with Tailwind utility classes (`bg-white`, `rounded-2xl`, `border-slate-200`, `hover:shadow-md`, dark-mode variants, etc.). They live alongside Nuxt UI on the Home page in two clearly-labeled sections (search the file for `STATS SECTION` and `TECH STACK SECTION`).

The "Tech Stack" section on the Home page is intentionally a **100% Tailwind** block — no Nuxt UI components — so you can see what utility-first styling looks like without any library on top.

## Custom theme

The brand palette is registered in `assets/css/main.css` via Tailwind v4's `@theme` block:

```css
@theme static {
  --color-brand-500: #2aa370;
  /* ... full 50–950 scale ... */
  --font-sans:    "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Fraunces", ui-serif, Georgia, serif;
}
```

Nuxt UI is then told to use `brand` as its `primary` slot in `app.config.ts`:

```ts
export default defineAppConfig({
  ui: {
    colors: { primary: 'brand', neutral: 'slate' }
  }
})
```

Change the brand color by editing the `--color-brand-*` scale — every `color="primary"` button, link, and accent updates automatically.

## Deploying to Vercel

This project is configured with the Vercel Nitro preset (`nitro.preset = 'vercel'` in `nuxt.config.ts`), so it deploys as an SSR app with zero extra config.

**Option A — Git import (recommended):**

1. Push this folder to a new GitHub repo.
2. In the Vercel dashboard, click **Add New… → Project** and import the repo.
3. Vercel auto-detects Nuxt; confirm:
   - Build Command: `nuxt build`
   - Output Directory: *(leave blank — Vercel uses `.vercel/output`)*
   - Install Command: `npm install`
4. Click **Deploy**. You'll get a production URL plus preview URLs for every push to a non-production branch.

**Option B — Vercel CLI:**

```bash
npm i -g vercel
vercel        # follow the prompts to link
vercel --prod # promote to production
```

### Environment variables

None are required for this template. If you wire the `/contact` form to a real API, add the relevant secrets in **Vercel → Project Settings → Environment Variables** (and locally in a `.env` file — see `.env.example`).

## Project structure

```
nuxt-final/
├── app.config.ts            # Nuxt UI theme tokens + site metadata
├── app.vue                  # Root with <UApp> + <NuxtLayout> + <NuxtPage>
├── assets/
│   └── css/main.css         # Tailwind + Nuxt UI imports + @theme palette
├── components/
│   ├── AppHeader.vue        # UHeader + UNavigationMenu
│   ├── AppFooter.vue        # UFooter
│   ├── StatCard.vue         # PURE TAILWIND — no Nuxt UI
│   └── SkillBadge.vue       # PURE TAILWIND — no Nuxt UI
├── layouts/
│   └── default.vue          # Header + <slot/> + Footer
├── nuxt.config.ts           # Nuxt config (modules, head, Vercel preset)
├── pages/
│   ├── index.vue            # Home (UPageHero, UPageCTA, UPageSection)
│   ├── about.vue            # About (UPageHeader, UPageBody, UPageSection)
│   ├── portfolio.vue        # Portfolio (UCarousel, UPageHeader, UPageSection)
│   └── contact.vue          # Contact (UForm, UFormField, UAccordion, …)
├── public/
│   └── favicon.svg
├── package.json
├── tsconfig.json
└── README.md
```

## Stack

- [Nuxt 3](https://nuxt.com)
- [Nuxt UI v3](https://ui.nuxt.com)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Zod](https://zod.dev) — form validation
- [Iconify](https://icones.js.org) — Lucide and Simple Icons
