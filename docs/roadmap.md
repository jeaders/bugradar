# BugRadar Roadmap

## Phase 0 — Bootstrap (Day 1)

- [x] Fork bbscope
- [x] Set up PostgreSQL
- [x] Run first poll with bbscope
- [x] Inspect schema and data
- [x] Create BugRadar repo structure
- [x] Write initial SQL schema

## Phase 1 — Product Layer (Days 2-4)

- [ ] New migrations: `program_links`, `program_rewards`, `program_events`, `target_events`, `sync_runs`
- [ ] Backfill script from bbscope tables
- [ ] Lifecycle parser (new/upcoming/active/older/suspended/reactivated/closed)
- [ ] Reward normalizer
- [ ] Canonical URL resolver

## Phase 2 — API (Days 5-8)

- [ ] `GET /api/v1/programs`
- [ ] `GET /api/v1/programs/:platform/:handle`
- [ ] `GET /api/v1/programs/:id/targets`
- [ ] `GET /api/v1/updates`
- [ ] `GET /r/:programId` redirect
- [ ] `GET /api/v1/search`
- [ ] `GET /api/v1/platforms`
- [ ] `GET /api/v1/stats`
- [ ] OpenAPI spec
- [ ] Pagination, filters, sorting

## Phase 3 — Frontend MVP (Days 9-12)

- [ ] Home: all programs list with filters
- [ ] Program detail page
- [ ] Latest updates page
- [ ] Badge system (NEW, REACTIVATED, SUSPENDED)
- [ ] Canonical bounty link button
- [ ] Target breakdown view

## Phase 4 — Digest & Alerts (Days 13-15)

- [ ] Daily cron job
- [ ] Email digest
- [ ] Telegram bot integration
- [ ] Saved filters / watchlist

## Phase 5 — Beyond bbscope (Post-MVP)

- [ ] Additional platform connectors (24 platforms vs 5)
- [ ] Advanced scoring
- [ ] Repository watch
- [ ] API key users
- [ ] MCP integration
