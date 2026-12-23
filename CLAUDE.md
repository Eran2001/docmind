# DocMind: Claude guidelines

## Repository

DocMind lets people ask questions about their own documents and get answers they can verify. It is one monorepo.

| Folder | What it is |
| --- | --- |
| `apps/app` | The product app. React 19 + Vite + TypeScript + Cloudflare Kumo. All the frontend rules below are inside it. |
| `apps/web` | The public website. React + TanStack Start, prerendered to static HTML. |
| `apps/api` | NestJS API and worker (Postgres with pgvector, Redis). It has its own `CLAUDE.md`. |
| `apps/ai` | Python FastAPI service: parsing, embeddings, model calls, judging. It has its own `CLAUDE.md`. |
| `deploy/` | Docker stack, Caddy config and server scripts. The guide is `docs/deploy.md`. |
| `brand/` | The logo kit. Each app keeps its own copies in `src/assets/brand/` and `public/`. |

- Each app has its own `package.json` (or `pyproject.toml`) and lock file. No npm workspaces and no Turborepo.
- Run scripts from the repo root, for example `npm run dev`. The root `package.json` only passes commands down.
- One root `.env` (git-ignored). Add every new key to `.env.example`. Anything starting with `VITE_` is public.
- Never put tokens, passwords or keys in source files, and never print them.
- No `packages/shared` until two apps truly share code.
- The API and the AI service are not touched by frontend work. The contract (envelopes, cookies, the chat stream) is in
  `apps/api/README.md`.

## Frontend (`apps/app`)

### Stack

React 19, Vite, TypeScript, Cloudflare Kumo (`@cloudflare/kumo`, components, no shadcn or Radix), Tailwind v4, Zustand for UI
state, TanStack Query for server state, TanStack Router (code-based `createRoute`, `lazyRouteComponent`), React Hook Form with
Zod 4, Axios, lucide-react through `@/components/icons`, ECharts through Kumo's `Chart` (`@/lib/echarts` registers only what is
drawn), Lenis smooth scroll (`lerp: 0.08`).

Kumo's component docs are in `node_modules/@cloudflare/kumo/ai/component-registry.md`. It is large: grep it for one component
rather than reading it.

### Folders

```
src/
  components/{icons,partials,shared,ui}   partials = parts of the frame (sidebar, top bar); shared = reused pieces
  config/      constants, env (Zod-checked), query keys, routes
  constant/    page data, one file per page
  hooks/       one hook per file
  layouts/     app-shell, default-layout, auth-layout
  lib/         api client, sse, query client, route guards, motion
  pages/<name>/index.tsx   the only `export default`; sub pages in pages/<name>/pages/<sub>
  queries/     TanStack Query hooks, one file per resource
  schemas/     Zod schemas
  services/    one object per API resource
  stores/      Zustand stores
  types/ utils/ router.tsx
tests/         unit tests (e2e lives in e2e/)
```

A page folder holds `index.tsx`, a `use-<page>.ts` hook for its state, and `components/` for pieces only that page uses.
Inside a page folder imports are relative; anything outside it uses the `@/` alias.

### Code rules

- kebab-case files, PascalCase components, arrow functions everywhere, named exports (page roots are the only default exports).
- No `any` and no `unknown`. No `useMemo`. Event handlers are named `handle*`.
- Optional chaining; `??` for strings and `||` for numbers.
- Components stay under 200 lines and functions under 50. Split before you pass them.
- Dialogs are modals, never drawers (`Modal`, `FormDialog`, `ConfirmDialog` with `useOverlay`). On a narrow screen a side
  panel becomes a modal.
- Toasts go through `Notification` from `@/components/ui/custom-toast`, and every message a person reads goes through
  `friendlyMessage` or `getErrorMessage`: plain words, no codes, no stack text.
- Loading is the real page shimmering: `PageShell` with `isLoading`, placeholder rows with real shapes, `data-value` on values.
  Never a lone spinner in the middle of a page.
- Status badges carry a dot.
- Keep a hook's server state in TanStack Query and UI state in Zustand. Do not copy server data into a store.

### Style

- One `src/index.css`, in numbered sections. Its first line is `@layer properties, theme, base, components, utilities;`, and the
  order matters, so do not reorder it.
- Style through semantic classes (`t-*` text, `pn` panels, `btn`, `status-*`, `data-table`, `seg`, `chip`, `paper`, `state`, `overlay-*`,
  and so on). Keep text size, weight, colour and rounding utilities out of JSX. Layout utilities (`flex`, `grid`, `gap`, spacing)
  are fine.
- `rem` and `%` only, no `px` for sizes (convert the design's px to rem). Colours are CSS variables (`--dm-*`) defined once in
  sections 1 and 2 (light and dark).
- The design is the Claude Design canvas "DocMind redesign" (`Style.dc.html` is its standard). Type is Host Grotesk for the product
  and Newsreader for document text on white paper, both self-hosted from `@fontsource-variable`. Sizes: page title `--text-xl`
  (38px, -0.04em), section title `--text-lg` (21px), body `--text-base` (16px), small `--text-sm` (14px). Never write a one-off
  `font-size` in a component.
- Shape: buttons and fields are 44px tall (`--dm-row`) with the `--dm-r-row` radius (12px), panels and cards use `--dm-r-card`
  (20px). Page padding is 40px / 48px, the sidebar 264px, the source pane 500px. Icons are 20px, or 16px inside small buttons.
- The app is dark first (someone who never chose gets dark). Under 820px the sidebar becomes a bottom bar of five places.
- The identity: indigo (`--dm-brand`) for actions, and highlighter yellow (`--dm-mark`) used **only** for evidence: citation
  chips, the passage they point to, and the thread between them. Yellow is never a button or a badge. Blue is for what you can
  act on. Paper (white, Newsreader) stays white in both themes.
- The logo is the indigo tile with a white page and one yellow line. Never give an app its own icon colour.
- Kumo stays only where it does behaviour (Dialog, DropdownMenu, Select, Popover, Tooltip, toasts). Anything drawn on screen uses
  our own `Button`, `Input`, `Tabs` from `src/components/ui/`. Kumo's utility classes beat layered CSS, so a rule that has to
  override Kumo goes unlayered in section 8.
- Do not show what the backend cannot back up. The answer line says "Cited from N passages" or "Not in your documents"; there is
  no confidence score, conflict finder or "add to evals" yet.
- Every app keeps the scrollbar's place (`html { scrollbar-gutter: stable; }`).
- Smooth scrolling is Lenis from `src/lib/smooth-scroll.ts`. Never add CSS `scroll-behavior: smooth`. Anything with its own
  scroll needs `data-lenis-prevent` (or `allowNestedScroll`). People who ask for reduced motion keep normal scrolling.
- Scroll animation is GSAP ScrollTrigger on the Lenis glide (Lenis runs on the GSAP ticker). Each effect is one function in
  `src/lib/motion/`, started from `hooks/use-scroll-motion.ts`, and the page must read whole when the script does not run (the
  moving state is set by the script, never by the CSS). **Pin with CSS `position: sticky`, never with ScrollTrigger `pin`**:
  `.site` is a size container, which makes it the containing block of `position: fixed`, so a GSAP pin would scroll away.
  The hero is `100dvh` and scaled by one unit `--u` (see `styles/hero.css`) so it fits every desktop screen without scrolling.
- The portal's Collections page deletes in bulk with an undo window (`use-undoable-delete.ts`): nothing is sent until the window
  ends or the page is left, because the API cannot restore a deleted collection. There is no endpoint to move documents between
  collections, so the page does not pretend to have drag-and-drop between folders.
- Call `useScrollOnTop` once at the root, and do not turn on the router's scroll restoration.

## Public site (`apps/web`)

- Routes are thin (`src/routes/`), pages live in `src/pages/`, and `routeTree.gen.ts` is generated by Vite.
- Its CSS is split into `src/styles/*.css`, one file per area, imported by `src/index.css`. Colours only in `styles/tokens.css`.
  Narrow layouts are container queries on `.site` (68.75rem and 51.25rem), next to the rules they change.
- Tailwind's preflight is left out on purpose. Adding it changes the layout.
- Type: Host Grotesk for the page and Newsreader for passages, both from `@fontsource-variable` (no requests to a font host).
  It follows the same design canvas as the app: blue top, dark statement, yellow only for cited text and the closing band.
- It makes no API calls. Every button opens the app at `VITE_APP_URL`.
- **It must not describe a planned feature as working.** Current gaps (stated on the site): no OCR for scanned PDFs, no team sharing,
  upload only (no Drive, Notion or Slack import).
- The eval scores shown on the site are labelled as an example. Keep them labelled.

## Checking your work

- `npm run typecheck`, `npm test`, and for anything touching a flow `npm run e2e`.
- The site's build prerenders every page and fails on a broken one, so `npm run build:web` is part of checking it.
- Run the dev server and look at the page in a browser before calling frontend work done. Typechecks do not show layout.
- Build commands are fine here (unlike the Ledger repo, which forbids them), because the deploy depends on both builds.

## Git

- Work on `development`. `production` is protected and deploys, so it only takes a PR with CI green.
- Commits end with the attribution line the tooling gives. Never commit `.env`, `.env.prod` or any key.
