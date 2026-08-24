# BugRadar Setup Guide

## Prerequisites

- Node.js >= 18
- PostgreSQL >= 16
- Docker & Docker Compose
- Go >= 1.21 (for bbscope upstream)

## Quick Start

### 1. Clone and enter the project

```bash
cd "/Users/jeaders/Desktop/bounty tracker/bugradar"
```

### 2. Start PostgreSQL

```bash
make db-up
```

Wait a few seconds for the database to be ready.

### 3. Run migrations

```bash
make db-migrate
```

Or directly:

```bash
psql -U bugradar -d bugradar -f db/migrations/0001_initial_schema.sql
```

### 4. Install dependencies

```bash
npm install
```

### 5. Set up bbscope upstream

```bash
cd upstream
git clone https://github.com/sw33tLie/bbscope.git .
```

Follow bbscope's own README to run the first poll and populate the database.

### 6. Start development

```bash
# In one terminal
cd apps/api && npm run dev

# In another terminal
cd apps/web && npm run dev
```

## Database Schema

See `db/migrations/0001_initial_schema.sql` for the full schema.

## API Documentation

See `docs/api.md`.
