# Coding Standards & AI Guidelines

These rules apply to all code written or modified in this repository so that both human and AI contributions stay consistent.

## 1. Tech Stack & Environment

- **Framework:** Astro 5 (static output)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Language:** TypeScript (`strict` via `tsconfig.json`)
- **Formatter:** Prettier + `prettier-plugin-astro` (see `.prettierrc`)
- **Deployment:** GitHub Pages at `https://jasonkomari.github.io/Portfolio/` (`base: '/Portfolio'` in `astro.config.mjs`)

## 2. Project Structure & Naming

Place files in their designated directories and follow these naming conventions:

- `src/pages/` — Route pages (`index.astro`, `projects/[id].astro`).
- `src/layouts/` — Page layout wrappers (`PascalCase.astro`, e.g., `BaseLayout.astro`).
- `src/components/sections/` — Top-level homepage sections (`PascalCase` ending in `Section.astro`, e.g., `HeroSection.astro`).
- `src/components/project/` — Project detail page components (`PascalCase.astro`).
- `src/components/ui/` — Reusable UI primitives (`PascalCase.astro`, e.g., `ProjectCard.astro`).
- `src/scripts/` — Client-side TypeScript modules (`kebab-case.ts`, e.g., `scroll-reveal.ts`).
- `src/data/` — Typed static data modules (`camelCase.ts`, e.g., `profile.ts`).
- `src/utils/` — Pure utility functions (`camelCase.ts`, e.g., `url.ts`).
- `src/styles/` — `global.css` (Tailwind import, `@theme`, base styles, keyframes) and `components.css` (`@layer components`).
- `src/content/projects/` — Project Markdown entries (`kebab-case.md`) matching the Zod schema in `src/content.config.ts`.
- `public/images/projects/<slug>/` — Static project images.
- **Never manually edit** `dist/` or `.astro/` (both are build/generated outputs).

## 3. Base Path & Asset URLs (GitHub Pages)

- **Always** wrap internal routes and `public/` asset paths with `withBase()` from `src/utils/url.ts` when rendering in `.astro` files.
  - Good: `href={withBase('/projects/' + project.id)}`, `src={withBase(project.data.thumbnail)}`
  - Bad: `href="/projects/zero-hunger"`, `src="/images/projects/..."`
- In Markdown frontmatter (`src/content/projects/*.md`), store image paths as root-relative strings (e.g., `"/images/projects/zero-hunger/thumbnail.png"`), and apply `withBase()` in the component that renders them.
- External URLs (`https://...`) must include `target="_blank" rel="noopener noreferrer"`.

## 4. Astro & TypeScript Conventions

- Always declare component props with `interface Props { ... }` in the Astro frontmatter and destructure from `Astro.props` with explicit defaults where optional.
- Use `import type` for type-only imports (`verbatimModuleSyntax` is enabled).
- Avoid `any`. Only use a narrow JSDoc cast when working around third-party type mismatches (e.g., `astro.config.mjs`).
- Use `class:list={[...]}` for conditional classes in `.astro` templates instead of string concatenation.
- Keep client-side JavaScript out of inline `<script>` tags (except tiny blocking head scripts like theme init). Put interactive logic in `src/scripts/<feature>.ts`, export an `init<Feature>()` function, guard DOM queries with null checks / early returns, and call `init<Feature>()` at the bottom of the module.

## 5. Styling & UI Conventions

- Use Tailwind CSS v4 utility classes by default.
- Extract repeated multi-utility patterns into `@layer components` in `src/styles/components.css` (e.g., `.btn-primary`, `.btn-outline`, `.card-interactive`, `.badge-amber`, `.prose-content`).
- Stay consistent with the existing design tokens:
  - Primary ink: `#0A0A0A`, neutrals: `zinc-*`, accent: `amber-*`
  - Typography: `.font-display` (`Plus Jakarta Sans`) for headings, `Inter` for body, `.font-mono` (`JetBrains Mono`) for metadata/tags/labels
- Design mobile-first using responsive prefixes (`sm:`, `md:`, `lg:`).
- Use `data-reveal` and `data-reveal-delay` for scroll-reveal elements and respect `prefers-reduced-motion`.
- Maintain accessibility: use semantic HTML (`<header>`, `<main>`, `<section>`, `<article>`, `<nav>`, `<figure>`), add `aria-label` on icon-only buttons, and add `aria-hidden="true"` on purely decorative elements.

## 6. Formatting & Verification

- Follow `.prettierrc`:
  - `printWidth: 80`, `tabWidth: 2`, `semi: true`, `singleQuote: true`, `trailingComma: "es5"`.
- Run `npm run format` after significant edits to keep formatting identical.
- Before finalizing changes, verify:
  - `npm run build` succeeds without errors.
  - Any new content entries match `src/content.config.ts` and all referenced images exist under `public/`.
