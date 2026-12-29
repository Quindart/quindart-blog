# Quindart — Portfolio & Blog

Personal portfolio and blog built with the Next.js 14 App Router. It has a public site (home page, blog, projects, community) and a small admin dashboard for managing posts, projects and users. Data lives in PostgreSQL and is accessed through Prisma.

## Tech stack

- **Framework:** Next.js 14 (App Router), React 18, TypeScript
- **Database:** PostgreSQL + Prisma 6 (generated client committed at `lib/prisma/generated`)
- **Styling:** Tailwind CSS with a monochrome HSL CSS-variable theme, `flowbite-react`, `framer-motion`
- **Auth:** custom JWT stored in an HttpOnly cookie (`jsonwebtoken` + `bcryptjs`)
- **Analytics:** PostHog
- **Testing:** Playwright (E2E), Jest
- **Package manager:** pnpm 8.10.0

## Getting started

### Prerequisites

- Node.js 18+
- pnpm 8 (`corepack enable` picks the pinned version)
- A PostgreSQL database

### Install

```bash
pnpm install          # also runs `prisma generate` via postinstall
```

### Environment variables

Create a `.env` file in the project root:

```bash
DATABASE_URL="postgresql://user:password@localhost:5432/quindart"
JWT_SECRET="a-long-random-string"           # signs the login cookie; login fails if unset
NEXT_PUBLIC_SITE_URL="http://localhost:3000"  # used for SEO metadata, sitemap and robots.txt
NEXT_PUBLIC_POSTHOG_KEY=""                    # optional
NEXT_PUBLIC_POSTHOG_HOST=""                   # optional
```

### Database

```bash
pnpm exec prisma migrate dev          # apply migrations
node scripts/seed-test-user.js        # create admin user test@admin.local / TestPass123!
```

The Prisma schema is at `lib/prisma/schema.prisma` (configured in `package.json`, so no `--schema` flag is needed).

### Run

```bash
pnpm dev               # http://localhost:3000
```

## Scripts

| Command          | Description                          |
| ---------------- | ------------------------------------ |
| `pnpm dev`       | Start the dev server on port 3000    |
| `pnpm build`     | Generate the Prisma client and build |
| `pnpm start`     | Start the production server          |
| `pnpm lint`      | Run ESLint (`next lint`)             |
| `pnpm typecheck` | Type-check with `tsc --noEmit`       |
| `pnpm format`    | Format with Prettier                 |
| `pnpm test`      | Run Jest tests                       |

### End-to-end tests

Playwright has no `webServer` configured, so start the app and seed the test user first:

```bash
pnpm dev
node scripts/seed-test-user.js
pnpm exec playwright install chromium   # first run only
pnpm exec playwright test
```

## Project structure

```
app/                 Routes (App Router)
  page.tsx           Home page (hero, blog list, projects)
  blog/              Blog posts (/blog/[slug])
  project/           Projects
  community/         Community page
  admin/             Admin login and dashboard (posts, projects, users)
  api/               Route handlers: auth, blogs, projects, users
  sitemap.ts, robots.ts, opengraph-image.tsx   SEO
components/
  ui/                Primitives
  shared/            Header, footer, navigation
  containers/        Page sections
  admin/             Dashboard components
hooks/               Client data hooks (useBlog, useProject)
lib/
  services/          Prisma queries, one service per model
  prisma/            Schema and generated client
  auth.ts            JWT helpers
constants/           Static copy (navigation, résumé content)
types/               Shared TypeScript types
styles/globals.css   Theme variables and global styles
tests/               Playwright and Jest tests
```

### Data flow

Client component → hook (`hooks/`) → `fetch('/api/...')` → route handler (`app/api/`) → service (`lib/services/`) → Prisma.

## Deployment

The app is deployed on Vercel. Set `DATABASE_URL`, `JWT_SECRET` and `NEXT_PUBLIC_SITE_URL` in the project's environment variables. The Prisma schema includes the `debian-openssl-3.0.x` binary target for the deploy environment.

## License

[MIT](LICENSE)
