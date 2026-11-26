# AGENTS.md

Fluidity-vue: a customizable browser startpage. Client-only SPA: no backend, settings persist in `localStorage`, the only network interaction is handing web searches to a search engine.

Stack: Vue 3, Pinia, Vue Router, Vite, TypeScript; Vitest + `@vue/test-utils` + happy-dom; oxlint + ESLint, oxfmt

## Commands

`pnpm install`, `pnpm dev`. Use `pnpm test --run` (plain `pnpm test` is watch mode).

After code changes (not docs-only), run on the whole codebase, in order:

1. `pnpm format`
2. `pnpm lint` (oxlint + ESLint with `--fix`)
3. `pnpm build` (includes type check)
4. `pnpm test --run`

Don't call the underlying tools or `lint:*` sub-scripts, and don't scope checks to files. Review the changes format and lint make.

## Structure

```
src/
  app.vue, main.ts   App entry, plugins
  assets/            Global CSS, fonts
  components/        Generic components + tests; compound components in subfolders
    icons/           icon-*.vue, rendered via svg-icon.vue
    index.ts         Barrel of public components
  data/              Static data and defaults
  router/            Vue Router setup
  stores/            Pinia stores
  utils/             Framework-independent helpers
  views/             Route-level *-view.vue
    <view>/          Purpose-bound components of that view
```

`@` aliases `src/`.

## Conventions

- Kebab-case file names; views end in `-view.vue`.
- Components: `<script setup lang="ts">`, `<template>`, `<style scoped>`. Export props of generic components as `XxxProps`.
- Prefer declarative template features (e.g. `@keydown.prevent.arrow-right`) over imperative handlers.
- Comments only for non-obvious reasons, not what the code does.
- Barrel: export components used outside `src/components` (plus needed props types); keep internal ones out.
- Styling: plain scoped CSS with native nesting. Use the role tokens from `:root` in `src/assets/main.css` (`--color-text(-muted)`, `--color-stroke(-muted)`, `--color-background(-hover|-press)`, `--color-accent1|2`), never the `--theme-*` palette set in `app.vue`. Ask before adding a token. Target evergreen browsers, no fallbacks.
- Persistence: settings live in the `user-config` store, persisted via the `LocalStorage` helper (keys prefixed `fluidity-vue/`), defaults from `src/data`. Keep stored settings compatible; ask before changing a stored shape or key.
- Icons: `src/components/icons/icon-<name>.vue`, props typed with `IconProps`, rendered through `svg-icon.vue`.
- Dependencies are pinned exactly (no `^`/`~`). Never edit `pnpm-lock.yaml` by hand.

## Design

- Implement only what the current use case needs; no API surface (v-model, extra props) or edge-case handling for hypothetical future use.
- Prefer CSS (`:has()`, custom properties) over JS state where possible.
- Composite generic components use a compound API in `src/components/<name>/`, whose `index.ts` exports a namespace object (`Accordion.Group`, `Accordion.Item`, …).
- `src/components` stays generic: no stores or purpose-bound data. Purpose-bound components go in `src/views/<view>/`; they may use `src/data` types and style generic components, but get data via props from the view.
- Extract a generic component once a second consumer appears or it needs its own tests.
- Move logic to `src/utils` when it needs independent testing.

## Testing

- Co-located `*.test.ts`; import `describe`, `it`, `expect` from `vitest` explicitly.
- Test behavior (rendered output, events, v-model), not implementation details.
- happy-dom has no layout or CSS engine (sizes are 0, styles aren't applied): test DOM/ARIA state, not visuals.
- New components and non-trivial utils get tests; stores only with logic beyond get/set.

## Git

- Conventional Commits, scope = area or PascalCase component: `feat(SearchBar): Add component to search the web`, `docs: Add agents.md`.
- Don't edit `dist/` or `.eslintcache`.
