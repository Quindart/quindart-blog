# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Package manager is pnpm (pinned to `pnpm@8.10.0` via `packageManager`).

```bash
pnpm dev                 # dev server on :3000
pnpm build               # prisma generate && next build
pnpm lint                # next lint (currently passes with warnings)
pnpm typecheck           # tsc --noEmit
pnpm format              # prettier . --write
```

Database (Prisma schema lives at `lib/prisma/schema.prisma`, wired via the `prisma.schema` key in `package.json`, so no `--schema` flag is needed):

```bash
pnpm exec prisma generate
pnpm exec prisma migrate dev --name <name>
node scripts/seed-test-user.js    # upserts test@admin.local / TestPass123!
```

The shared database: `DATABASE_URL` uses Supabase's transaction pooler (port 6543), where `prisma migrate` hangs. Run `prisma migrate deploy` with the port changed to 5432 and without `pgbouncer=true`. Never run `migrate dev` or `migrate reset` against it: it records a migration (`add_landing_page`) that is not in this repo, so Prisma would offer to wipe the data.

`package.json` declares `prisma.seed = tsx prisma/seed.ts`, but that file does not exist — `pnpm exec prisma db seed` will fail. Use the script above. `lib/prisma/fake.ts` is entirely commented-out sample seed data, not runnable.

E2E tests (Playwright, `tests/`):

```bash
pnpm exec playwright test                          # all
pnpm exec playwright test tests/admin.spec.ts      # one file
pnpm exec playwright test -g "login"               # one test by name
```

`playwright.config.ts` has **no `webServer`** — start `pnpm dev` yourself first, and seed the test user, or the suite fails on setup. There is no `test` script in `package.json` and no unit-test runner.

## Architecture

Next.js 14 App Router portfolio/blog. Everything is in-process: no separate backend.

**Data flow:** client component → hook (`hooks/useBlog.ts`, `hooks/useProject.ts`) → `fetch('/api/...')` → route handler in `app/api/**` → service in `lib/services/*.service.ts` → `prisma` singleton (`lib/prisma/prisma.ts`). Public pages are almost all `"use client"` and fetch through the hooks rather than querying Prisma directly; route handlers and the admin pages are the server-side data access points. Services own all Prisma queries and always `include: { seo, author, category }`.

**Prisma generated client is non-standard and committed to git** at `lib/prisma/generated` (`output` override in the schema, with `debian-openssl-3.0.x` binary target for deploy). Import types from `@/lib/prisma/generated`, not `@prisma/client`. Regenerating produces large diffs in tracked files — expected, not accidental.

**Models** (`lib/prisma/schema.prisma`): `User`, `Category`, `Post`, `Project`, `SEO`. `SEO` is a shared one-to-one satellite pointed at either a `Post` or a `Project`. `Post.content` and `Project.description` hold raw HTML/markdown and are rendered with `dangerouslySetInnerHTML` (see `app/blog/[slug]/page.tsx`). `Post.status` is a plain string (`"draft"` default, `"published"` used in practice) — no enum. `blogService.getAllPosts` and `getPostBySlug` return published posts only unless called with `{ includeDrafts: true }`; the blog API passes that for a signed-in admin.

**Auth is hand-rolled JWT**, not NextAuth/Clerk:
- `POST /api/auth/login` verifies bcrypt (cost 12) and sets an HttpOnly `token` cookie signed with `process.env.JWT_SECRET` (`getJwtSecret()` in `lib/auth.ts` throws if it is unset). Every `User` row can log in with its email and password.
- `middleware.ts` only handles subdomains, not auth. Pages are guarded by `requireAdminPage()` in `lib/auth.ts`, which also turns away a token whose user was deleted.
- `lib/auth.ts` exports `requireAuth()` (throws `'Unauthorized'`) and `isSignedIn()` for route handlers. Every `/api/users` handler and every blog/project/theme write calls one of them; a new write handler must too, because the page guard does not cover the API.
- Never return a `User` row whole: `lib/services/user.service.ts` selects without `password`, and posts and projects include `author: publicAuthor` (id and name). `tests/api-access.spec.ts` checks both rules.
- A `GET` handler without a `request` argument is prerendered at build time, so one whose answer depends on the cookie needs `export const dynamic = 'force-dynamic'`.

**Admin:** `/admin/login` is a full-screen page of its own; `/admin/dashboard/login` only redirects there. Everything signed-in lives under `app/admin/dashboard/(protected)`, inside `components/admin/AdminShell.tsx` (sidebar, top bar, account menu). Unlike the public pages, admin pages are server components that call the services directly. Each one starts with `await requireAdminPage()`: the layout's own check is skipped when Next moves between pages, so a page without that call leaks its data. Tables, forms and dialogs are client components in `components/admin`, built on the shadcn/ui primitives in `components/ui` (add more with `pnpm dlx shadcn@2.3.0 add <name>`, the last line for Tailwind 3). They send JSON with `send()` from `lib/admin-fetch.ts`, which throws a message ready to show. Admin copy is in English.

**Writing content:** `lib/content-input.ts` validates every post and project (`parsePost`, `parseProject`) and holds `slugify`; route handlers answer failed Prisma writes with `writeError` from `lib/api-errors.ts`. The author is always the signed-in user. A category is sent by name and created on first use. Deleting a post or project also deletes its `SEO` row, which the foreign key alone would leave behind. `Post.content` is stored and shown as raw HTML, so only admins may write it.

**Styling:** Tailwind with a shadcn-style HSL CSS-variable theme in `styles/globals.css` (imported by `app/layout.tsx`), plus `flowbite-react` (`ThemeModeScript` in the root layout, `flowbite.plugin()` in `tailwind.config.ts`). The Tailwind `theme.screens`/`spacing`/`fontFamily` keys are **overridden, not extended** — arbitrary spacing steps outside the listed scale won't exist. **Site themes:** `tailwind.config.ts` maps `neutral`, `gray`, `slate`, `white` and `black` to CSS variables set per `[data-theme]` in `styles/globals.css`, so these classes recolor with the theme picked at `/admin/dashboard/theme` (stored in the single `SiteSetting` row, read in `app/layout.tsx` through `unstable_cache` and invalidated with `revalidateTag`). `gray` has no `<alpha-value>` because the Flowbite plugin reads it raw. Add a theme in both `lib/theme.ts` and `globals.css`: a color theme only needs its id in the light or dark selector list plus a `--h` (hue) and `--sat` block, and `tests/theme.spec.ts` fails if an id has no palette. Sections that are dark by design carry the `surface-dark` class: the dark theme keeps the monochrome palette inside them, so add it to any new dark section. Waves fill with `--page-white`, which resolves on `<html>` and so matches the page, not the section they sit in. Compose classes with `cn()` from `lib/utils.ts`; the ESLint Tailwind plugin also lints classes inside `twMerge(...)` and `createTheme(...)`.

**Background scenes:** `lib/scene.ts` lists the scenes (holidays, nature, places and times of day) and the holiday calendar; the admin picks one under Theme. The choice is separate from the color theme and stored in `SiteSetting.scene` as text, `"nature"` or `"auto:nature"` when holidays take over (lunar dates come from `Intl`'s Chinese calendar). `app/layout.tsx` works out today's scene and hands it to `SceneProvider`; its `revalidate = 3600` rebuilds static pages hourly so a holiday starts and ends by itself. `<Backdrop>` draws the scene behind a section (use it instead of `<Bubbles>`; pass `wave` if the section ends in a `<Wave>`), and `<SceneOverlay>` lets snow, petals or leaves fall over every public page. Drawings are SVG in `components/ui/scene`, colors and motion in `styles/scenes.css`, where a new dark theme has to be added to the night color lists. Particle positions come from `random.ts`, never `Math.random`, so server and client markup match. A new scene needs an entry in `SCENES`, a drawing (`Landscapes.tsx` has places and times of day, `Scenery.tsx` the rest and the registry; both build on `shapes.tsx`), day and night colors, and particles in `Particles.tsx`.

**Layout structure:** `app/layout.tsx` wraps every route — including `/admin` — with the public `Header`/`Footer`/`MainBottomNavigation`. Components are grouped as `components/ui` (primitives), `components/shared` (chrome), `components/containers/<page>/<section>` (page sections), `components/admin`. Static copy (nav items, résumé/experience content) lives in `constants/`.

## Conventions and existing rough edges

- Path alias `@/*` → repo root.
- Prettier is 2-space (`.prettierrc`), but `lib/services/**` and `app/api/**` were written with 4-space indent and are unformatted. Running `pnpm format` across the repo would reindent them — scope formatting to files you actually change.
- Comments and user-facing API error strings are mixed English/Vietnamese (`app/api/projects/route.ts` returns Vietnamese messages). Match the surrounding file.
- Posts are written through `POST /api/blogs` and `PUT`/`DELETE /api/blogs/[slug]`; projects through `/api/projects` alone, with the id in the body (`PUT`) or the query (`DELETE`).
- `app/blog/page.tsx` is a placeholder stub; the blog list actually renders on `/` via `app/page.tsx`.
- `types/Blog.ts` and `types/Project.ts` hand-mirror the Prisma models (with `createdAt` as `string`, matching JSON responses). Keep them in sync when the schema changes.
- `.ai/clerk.prompt.md` is an unapplied plan to migrate to Clerk auth — the codebase does not use Clerk today.
- `.env` is gitignored and holds `DATABASE_URL` and `JWT_SECRET`. `DATABASE_URL` points at Supabase, so seeding writes to that shared database.

<!-- rtk-instructions v2 -->
# RTK (Rust Token Killer) - Token-Optimized Commands

## Golden Rule

**Always prefix commands with `rtk`**. If RTK has a dedicated filter, it uses it. If not, it passes through unchanged. This means RTK is always safe to use.

**Important**: Even in command chains with `&&`, use `rtk`:
```bash
# ❌ Wrong
git add . && git commit -m "msg" && git push

# ✅ Correct
rtk git add . && rtk git commit -m "msg" && rtk git push
```

## RTK Commands by Workflow

### Build & Compile (80-90% savings)
```bash
rtk cargo build         # Cargo build output
rtk cargo check         # Cargo check output
rtk cargo clippy        # Clippy warnings grouped by file (80%)
rtk tsc                 # TypeScript errors grouped by file/code (83%)
rtk lint                # ESLint/Biome violations grouped (84%)
rtk prettier --check    # Files needing format only (70%)
rtk next build          # Next.js build with route metrics (87%)
```

### Test (60-99% savings)
```bash
rtk cargo test          # Cargo test failures only (90%)
rtk go test             # Go test failures only (90%)
rtk jest                # Jest failures only (99.5%)
rtk vitest              # Vitest failures only (99.5%)
rtk playwright test     # Playwright failures only (94%)
rtk pytest              # Python test failures only (90%)
rtk rake test           # Ruby test failures only (90%)
rtk rspec               # RSpec test failures only (60%)
rtk test <cmd>          # Generic test wrapper - failures only
```

### Git (59-80% savings)
```bash
rtk git status          # Compact status
rtk git log             # Compact log (works with all git flags)
rtk git diff            # Compact diff (80%)
rtk git show            # Compact show (80%)
rtk git add             # Ultra-compact confirmations (59%)
rtk git commit          # Ultra-compact confirmations (59%)
rtk git push            # Ultra-compact confirmations
rtk git pull            # Ultra-compact confirmations
rtk git branch          # Compact branch list
rtk git fetch           # Compact fetch
rtk git stash           # Compact stash
rtk git worktree        # Compact worktree
```

Note: Git passthrough works for ALL subcommands, even those not explicitly listed.

### GitHub (26-87% savings)
```bash
rtk gh pr view <num>    # Compact PR view (87%)
rtk gh pr checks        # Compact PR checks (79%)
rtk gh run list         # Compact workflow runs (82%)
rtk gh issue list       # Compact issue list (80%)
rtk gh api              # Compact API responses (26%)
```

### JavaScript/TypeScript Tooling (70-90% savings)
```bash
rtk pnpm list           # Compact dependency tree (70%)
rtk pnpm outdated       # Compact outdated packages (80%)
rtk pnpm install        # Compact install output (90%)
rtk npm run <script>    # Compact npm script output
rtk npx <cmd>           # Compact npx command output
rtk prisma              # Prisma without ASCII art (88%)
rtk uv run <cmd>        # Compact uv project command output
```

### Files & Search (60-75% savings)
```bash
rtk ls <path>           # Tree format, compact (65%)
rtk read <file>         # Code reading with filtering (60%)
rtk grep <pattern>      # Search grouped by file (75%). Format flags (-c, -l, -L, -o, -Z) run raw.
rtk find <pattern>      # Find grouped by directory (70%)
```

### Analysis & Debug (70-90% savings)
```bash
rtk err <cmd>           # Filter errors only from any command
rtk log <file>          # Deduplicated logs with counts
rtk json <file>         # JSON structure without values
rtk deps                # Dependency overview
rtk env                 # Environment variables compact
rtk summary <cmd>       # Smart summary of command output
rtk diff                # Ultra-compact diffs
```

### Infrastructure (85% savings)
```bash
rtk docker ps           # Compact container list
rtk docker images       # Compact image list
rtk docker logs <c>     # Deduplicated logs
rtk kubectl get         # Compact resource list
rtk kubectl logs        # Deduplicated pod logs
```

### Network (65-70% savings)
```bash
rtk curl <url>          # Compact HTTP responses (70%)
rtk wget <url>          # Compact download output (65%)
```

### Meta Commands
```bash
rtk gain                # View token savings statistics
rtk gain --history      # View command history with savings
rtk discover            # Analyze Claude Code sessions for missed RTK usage
rtk proxy <cmd>         # Run command without filtering (for debugging)
rtk init                # Add RTK instructions to CLAUDE.md
rtk init --global       # Add RTK to ~/.claude/CLAUDE.md
```

## Token Savings Overview

| Category | Commands | Typical Savings |
|----------|----------|-----------------|
| Tests | vitest, playwright, cargo test | 90-99% |
| Build | next, tsc, lint, prettier | 70-87% |
| Git | status, log, diff, add, commit | 59-80% |
| GitHub | gh pr, gh run, gh issue | 26-87% |
| Package Managers | pnpm, npm, npx | 70-90% |
| Files | ls, read, grep, find | 60-75% |
| Infrastructure | docker, kubectl | 85% |
| Network | curl, wget | 65-70% |

Overall average: **60-90% token reduction** on common development operations.
<!-- /rtk-instructions -->