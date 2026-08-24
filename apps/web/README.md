# apps/web

Next.js frontend for BugRadar.

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- React Query / SWR for data fetching

## Pages

- `/` - All programs with filters
- `/latest` - New and updated programs (last 24h / 7d)
- `/program/[platform]/[handle]` - Program detail
- `/targets/changes` - Target changes feed
- `/platforms` - Platform intelligence

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm run typecheck
```

## Environment

See root `.env.example` for required variables.
