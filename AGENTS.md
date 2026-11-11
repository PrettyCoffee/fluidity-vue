# AGENTS.md

Fluidity-vue is a customizable browser startpage. It is a client-only SPA: there is no backend, user settings are persisted in `localStorage`, and the only outgoing network interaction is the web search handing off to a search engine. Do not introduce servers or remote sync.

## Stack

- Vue 3 (`<script setup lang="ts">`), Pinia, Vue Router, Vite, TypeScript
- Tests: Vitest + `@vue/test-utils` + happy-dom
- Linting/formatting: oxlint + ESLint (Vue rules), oxfmt
- Package manager: **pnpm** (Node `^22.18.0 || >=24.12.0`)

## Commands

| Task                | Command           |
| ------------------- | ----------------- |
| Install             | `pnpm install`    |
| Dev server          | `pnpm dev`        |
| Unit tests          | `pnpm test --run` |
| Type check          | `pnpm type-check` |
| Lint (auto-fixes)   | `pnpm lint`       |
| Format              | `pnpm format`     |
| Build (type-checks) | `pnpm build`      |

`pnpm test` starts watch mode; always use `pnpm test --run` for a single run.

### Validating changes

Documentation-only changes need no checks. For code changes, run these on the whole codebase, in this order, before finishing:

1. `pnpm format`
2. `pnpm lint` (runs oxlint, then ESLint, both with `--fix`)
3. `pnpm build` (includes the type check)
4. `pnpm test --run`

The codebase is small, so full checks are cheap. Do not call the underlying tools (`oxfmt`, `oxlint`, `eslint`, `vitest`, `vue-tsc`) or the `lint:*` sub-scripts, and do not scope checks to individual files. Format and lint modify files; review their changes before finishing.

## Project structure

```
src/
  app.vue, main.ts     App entry, plugins (Pinia, router)
  assets/              Global CSS, fonts
  components/          Flat folder of components + co-located tests
    icons/             Icon components (`icon-*.vue`), rendered via svg-icon.vue
    index.ts           Barrel file of public components
  data/                Static data and defaults (links, search engines, themes)
  router/              Vue Router setup
  stores/              Pinia stores
  utils/               Framework-independent helpers
  views/               Route-level components (`*-view.vue`)
```

The `@` alias points to `src/` (e.g. `import { x } from "@/data/links"`).

## Conventions

- **File names** are kebab-case: `input-search.vue`, `user-config.ts`. Views end in `-view.vue`.
- **Components** use `<script setup lang="ts">`, then `<template>`, then `<style scoped>`. Export props of generic components as an interface (`XxxProps`).
- **Barrel exports**: export components consumed outside `src/components` from `src/components/index.ts`, along with their props types if needed. Keep internal components out of the barrel.
- **Styling**: use plain CSS in scoped blocks with native nesting. The `--theme-*` variables (`bg`, `fg`, `accent1`, `accent2`) define the underlying palette and are set at runtime in `app.vue`. Purpose-bound tokens in the `:root` block of `src/assets/main.css` assign palette colors to roles so they can change independently: `--color-text(-muted)`, `--color-stroke(-muted)`, `--color-background(-hover|-press)`, `--color-accent1|2`. Use these in component styles, never `--theme-*`. Ask before adding a token when none fits.
- **Persistence**: user settings live in the `user-config` Pinia store and are persisted through the `LocalStorage` helper (keys are prefixed with `fluidity-vue/`). Defaults come from `src/data`. Keep existing stored settings compatible where possible; ask for input if a stored shape or key needs to change.
- **Icons**: add `icon-<name>.vue` to `src/components/icons/`, type its props with `IconProps` from `icon-props.ts`, and render it through `svg-icon.vue`.
- **Dependencies**: versions are pinned exactly (no `^`/`~`, see `savePrefix` in `pnpm-workspace.yaml`). Do not edit `pnpm-lock.yaml` by hand.

## Design

- Extract a reusable generic component from a purpose-bound one once a second consumer appears or it needs its own tests.
- Separate logic into `src/utils` when it needs independent testing; `utils` stays framework-independent.

## Testing

- Tests are co-located with the source as `*.test.ts` (e.g. `input-search.test.ts`).
- Import `describe`, `it`, `expect` explicitly from `vitest`; mount with `@vue/test-utils`.
- Test behavior (rendered output, emitted events, v-model), not implementation details.
- The environment is happy-dom (`tsconfig.vitest.json`), so tests relying on real layout or rendering will not work.
- New components and non-trivial utils get a test; stores should be tested when they contain logic beyond get/set.

## Git

- Commits follow Conventional Commits with the component or area as scope, e.g. `feat(SearchBar): Add component to search the web`, `refactor(SearchBar): Extract InputSearch`, `docs: Add agents.md`. Scopes for components are PascalCase.
- Do not edit generated or local files: `dist/`, `.eslintcache`.
