# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Working rules

- Follow the existing code style and patterns.
- Use npm for running project commands.
- Keep code in TypeScript unless migration is required.
- Create a feature branch (`feat/...`, `fix/...`) and commit automatically when a change is done. Push only when explicitly asked.
- Working in a git worktree is allowed (background jobs need one before editing).

## Commands

```bash
npm run dev          # Vite dev server on http://localhost:4200/profile-denys-slobodianyk
npm run build        # type-check + vite build in parallel, copies dist/index.html to dist/404.html, then prerenders routes
npm run build-only   # vite build without type-check
npm run prerender    # Playwright renders every sitemap route into dist/<route>/index.html (needs a built dist/)
npm run type-check   # vue-tsc --build --force
npm run lint         # eslint (eslint-config-vuetify, TS enabled)
npm run lint:fix
npm run preview      # serve the built dist/
```

There is no test runner and no tests. `npm run type-check` and `npm run lint` are the only automated checks.

## Deployment

Every push to `main` runs `.github/workflows/deployment-pipeline.yml`, which builds and deploys `dist/` to GitHub Pages. There is no staging step, so `main` is production.

Two things exist only because of GitHub Pages hosting:

- `base: '/profile-denys-slobodianyk'` in `vite.config.mts`. The site is served from that sub-path, and the router uses `createWebHistory(import.meta.env.BASE_URL)`.
- The `cp dist/index.html dist/404.html` step in `npm run build`. It is the SPA fallback for unknown paths, and it runs before prerender so `404.html` stays the empty shell.

### SEO

- SEO wording lives in `src/static/seo.ts`. Facts in it (years, Angular version, skill names, location) are read from `public/data/*.json` by `buildSeo()`, never typed twice. `build/seo-plugin.ts` runs `buildSeo()` at build time, bakes meta, Open Graph and JSON-LD into `index.html`, serves the result to `src/App.vue` as the `virtual:seo` module, and emits `robots.txt` and `sitemap.xml`.
- `scripts/prerender.mjs` renders each sitemap route with Playwright so GitHub Pages serves real HTML with HTTP 200. A new page needs an entry in `SEO_PATHS` and `buildSeo()` routes to be prerendered.

`import.meta.env.BASE_URL` has no trailing slash here, so code builds asset URLs as `` `${BASE_URL}/data/...` ``. Anything in `public/` must be referenced through `BASE_URL`, never by a root-relative path.

## Architecture

A single-page personal profile site: Vue 3 (`<script setup>`, TypeScript), Vuetify 4, Tailwind CSS 4, Pinia, vue-router, vue-i18n. There is no backend.

### Bootstrap

`src/main.ts` creates the app and calls `registerPlugins` from `src/plugins/index.ts`, which installs head, i18n, pinia, router and vuetify. Each plugin is configured in its own file under `src/plugins/`. `src/App.vue` composes the shell from `src/layout/` (header, navigation, main with `<router-view>` and the footer), sets the SEO/Open Graph meta tags, and persists the theme to `localStorage` (key in `src/static/storage-keys.ts`). The vuetify plugin reads that same key on startup to restore the choice.

### Content is data, not code

All profile content lives in JSON files in `public/data/` and is fetched at runtime:

1. `src/services/data-service.ts` — an axios instance pointed at `${BASE_URL}/data`, one method per JSON file.
2. `src/stores/data-store.ts` — a single Pinia store (`useDataStore`) holding every dataset, with plain setters.
3. Each page fetches in `onMounted`, skips the request when the store is already populated, and reads via `storeToRefs`.

The TypeScript shape of each JSON file is declared in that page's `models/` folder (`src/pages/<page>/models/`), and the service and store both import those types.

### Routes and navigation

`src/static/navigation-items.ts` (`NAVIGATION_ITEMS`) is the single source for pages: the router looks up each item by `id` to get its `path` and title, and `src/layout/navigation` renders the same array as a rail, or as bottom navigation below the `md` breakpoint. An item's `title` and `shortTitle` are i18n keys, not display text. Adding a page means adding an entry there, a route in `src/plugins/router.ts`, and a folder under `src/pages/`.

### Page folders

Each page is a folder under `src/pages/` with the page component, `components/`, `models/`, and `index.ts` barrels that default-export the main component, so pages are imported as `@/pages/skills`. `src/layout/header` and `src/layout/navigation` follow the same barrel pattern. `@` aliases `src/`.

### Styling: Vuetify and Tailwind together

Vuetify components are auto-imported by `vite-plugin-vuetify`; do not import them manually. Vuetify's utility classes and color pack are turned off (`$utilities: false` / `$color-pack: false` in `src/styles/settings.scss`). Theme color classes stay on (`theme.utilities: true` in `src/plugins/vuetify.ts`) because the `color` prop needs them: with them off, `color="primary"` silently renders grey. Layout and spacing use Tailwind utility classes on Vuetify components.

- `src/styles/layers.css` fixes the CSS cascade-layer order that lets the two libraries coexist: Tailwind utilities sit above Vuetify's components and below `vuetify-final`. Project overrides go in the `vuetify-overrides` layer (`src/styles/main.scss`).
- `src/styles/tailwind.css` maps Tailwind theme colors to Vuetify's `--v-theme-*` variables and defines `light:` / `dark:` variants keyed to Vuetify's theme classes, so theme switching stays driven by Vuetify.
- Breakpoints are declared three times and must stay identical: `display.thresholds` in `src/plugins/vuetify.ts`, `$grid-breakpoints` in `src/styles/settings.scss`, and `--breakpoint-*` in `src/styles/tailwind.css`.

### i18n

The site is English only. vue-i18n holds the UI strings in one place, `src/plugins/i18n/en.ts`; there is no language switch.

## Updating profile content

Most changes to this repo are content updates, and they usually need no component changes:

- Edit the relevant file in `public/data/` (`personal-info.json`, `skills.json`, `work-timeline.json`, `personal-projects.json`). If the shape changes, update the matching interface in `src/pages/<page>/models/`.
- `skills.json` is a map: each top-level key becomes a card on the Skills page, in file order, its title derived from the key by splitting on `_` and capitalizing. The card's icon and grid width come from `SKILL_LAYOUT` in `src/pages/skills/SkillPage.vue`; a key missing there gets the default layout.
- On the home page, `additionalDetails` entries with an `href` become contact buttons, in file order, and the others become facts. Email and Phone are both. Icons, labels and grouping per entry title are in `CONTACTS` and `FACTS` in `src/pages/personal-info/components/ProfileCard.vue`; an entry missing there still shows under its own title, but one with an `href` shows only as a button, without its `desciption`.
- `personal-info.json` entries use the property name `desciption` (spelled that way in the model and the data); a new entry must match it.
- The CV is `public/data/CV_Denys_S_Angular_React_Vue.pdf`. Its filename is hardcoded in `src/layout/header/DownloadCVAction.vue`, so replace the file under the same name or update that path.
- SEO text follows the JSON: years, Angular version, the first Angular skills in `skills.json` (their order matters), and the "Based in …" location in `personal-info.json` feed titles, descriptions, keywords and JSON-LD. Only the positioning wording (name, "Senior Angular Developer") is in `src/static/seo.ts`.
- Whenever the content of `personal-info.json` or `skills.json` changes, set `dateModified` at the top of `personal-info.json` to today's date (`YYYY-MM-DD`). It becomes the ProfilePage `dateModified` in the JSON-LD and is edited by hand on purpose: CI checks out with depth 1, so git history cannot supply it.
- Any new UI string needs a key in `src/plugins/i18n/en.ts`.
