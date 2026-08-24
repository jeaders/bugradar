# BugRadar

![License](https://img.shields.io/badge/license-MIT-green.svg)
![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue?logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-blue?logo=postgresql&logoColor=white)

**BugRadar** is a modern, real-time bounty program intelligence platform. Track bug bounty programs, monitor target changes, and discover new opportunities across HackerOne, Bugcrowd, Intigriti, YesWeHack, and Immunefi.

## ⚠️ Important: GitHub Pages vs. Full Site

GitHub Pages will only show this README.  
BugRadar is a **full Next.js app** with API routes and a PostgreSQL backend.  
To use the actual site, deploy via **Vercel** or **Docker** — see [docs/deployment.md](docs/deployment.md).

## ✨ Features

- 🔍 **Program Discovery** - Browse and search bug bounty programs across 5+ platforms
- 🎯 **Target Tracking** - Monitor target additions, removals, and updates in real-time
- 🔔 **Lifecycle Intelligence** - Track program states: New, Active, Suspended, Reactivated, Closed
- 💰 **Reward Intelligence** - Normalized bounty ranges and reward information
- 📊 **Platform Analytics** - Platform-level statistics and program distribution
- 🔗 **Canonical Links** - Persistent deep links that survive URL changes
- 🌐 **Modern UI** - Beautiful, responsive interface with dark mode
- ⚡ **Fast API** - RESTful API with powerful filtering, sorting, and pagination
- 🔄 **Real-time Updates** - Stay informed with the latest program changes
- 📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile

## 🚀 Quick Start

### Prerequisites

- Node.js >= 18
- PostgreSQL >= 16
- Docker & Docker Compose (optional)

### Option 1: Docker (Recommended)

```bash
# Clone the repository
git clone https://github.com/yourusername/bugradar.git
cd bugradar

# Start all services
docker compose -f infra/compose/docker-compose.yml up -d

# Run migrations
docker compose -f infra/compose/docker-compose.yml exec postgres psql -U bugradar -d bugradar -f /docker-entrypoint-initdb.d/db/migrations/0001_initial_schema.sql
```

### Option 2: Manual Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/bugradar.git
cd bugradar

# Install dependencies
npm install

# Start PostgreSQL
make db-up

# Run migrations
make db-migrate

# Set up bbscope upstream
git clone https://github.com/sw33tLie/bbscope.git upstream/

# Run first poll with bbscope
cd upstream && go run *.go poll --db

# Start development
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the BugRadar web app.

## 🚨 Important Notes

- **GitHub Pages**: This repo's GitHub Pages will show the README, **not** the site. BugRadar is a full-stack app. Deploy it on Vercel, Docker, or a Node.js host.
- **Database required**: You need PostgreSQL running before starting the app.
- **bbscope upstream**: Optional but recommended for populating initial data. See setup guide below.

## 🏗️ Architecture

```
bugradar/
├── apps/
│   ├── web/                 # Next.js frontend + API routes
│   └── api/                 # Future NestJS microservices
├── services/
│   ├── enricher/            # Program enrichment & normalization
│   ├── change-engine/       # Diff & event generation
│   └── notifier/            # Alerts, digests
├── db/
│   ├── migrations/          # SQL migrations
│   └── views/               # Useful queries
├── infra/
│   └── compose/             # Docker Compose configs
├── scripts/                 # Backfill, enrich, change detection
└── docs/                    # Documentation
```

### Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 14, React 18, Tailwind CSS |
| **API** | Next.js API Routes |
| **Database** | PostgreSQL 16 |
| **Ingestion** | bbscope (Go) |
| **Styling** | Tailwind CSS with custom design system |
| **Deployment** | Docker, Vercel-ready |

## 📊 Database Schema

### Core Tables

| Table | Description |
|-------|-------------|
| `platforms` | Supported bug bounty platforms |
| `programs` | Bug bounty programs with lifecycle state |
| `program_links` | Canonical URLs for programs |
| `program_rewards` | Reward information |
| `targets` | Program targets (in-scope/out-of-scope) |
| `program_events` | Program lifecycle events |
| `target_events` | Target change events |
| `sync_runs` | Polling metadata |

See [`db/migrations/0001_initial_schema.sql`](db/migrations/0001_initial_schema.sql) for the full schema.

## 🔌 API Documentation

### Base URL

```
/api/v1
```

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/programs` | List programs with filters |
| `GET` | `/programs/:platform/:handle` | Get program details |
| `GET` | `/programs/:id/targets` | Get program targets |
| `GET` | `/updates` | Get recent updates |
| `GET` | `/platforms` | List supported platforms |
| `GET` | `/stats` | Get aggregated statistics |
| `GET` | `/search?q=` | Full-text search |
| `GET` | `/r/:id` | Redirect to canonical bounty URL |

### Example Request

```bash
curl http://localhost:3000/api/v1/programs?platform=h1,bc&kind=bbp&sort=freshness&per_page=20
```

### Example Response

```json
{
  "data": [
    {
      "id": 1,
      "platform": "h1",
      "handle": "shopify",
      "title": "Shopify",
      "kind": "bbp",
      "visibility": "public",
      "lifecycle": "active",
      "rewardMin": 500,
      "rewardMax": 100000,
      "currency": "USD",
      "canonicalUrl": "https://hackerone.com/shopify",
      "targetCount": 1247
    }
  ],
  "meta": {
    "total": 42,
    "page": 1,
    "per_page": 20,
    "total_pages": 3
  }
}
```

## 🎨 Design System

BugRadar features a modern, dark-themed design system built with Tailwind CSS:

- **Color Palette**: Slate backgrounds with Indigo primary and Emerald accent
- **Typography**: Inter font family for excellent readability
- **Components**: Reusable cards, badges, buttons, and filters
- **Responsive**: Mobile-first design with breakpoints for all screen sizes
- **Animations**: Smooth transitions and hover effects

## 🛠️ Development

### Project Structure

```
bugradar/
├── apps/
│   └── web/                 # Next.js application
│       ├── src/
│       │   ├── app/         # App Router pages
│       │   ├── components/  # React components
│       │   ├── lib/         # Utilities
│       │   └── types/       # TypeScript types
│       └── public/          # Static assets
├── services/                # Microservices (future)
├── db/                      # Database migrations
├── scripts/                 # Utility scripts
└── docs/                    # Documentation
```

### Available Scripts

```bash
# Development
npm run dev                  # Start all dev services
npm run dev:web              # Start Next.js dev server

# Database
npm run db:up                # Start PostgreSQL
npm run db:down              # Stop PostgreSQL
npm run db:migrate           # Run migrations
npm run db:seed              # Seed database

# Data
npm run backfill             # Backfill from bbscope
npm run backfill:dry-run     # Dry run backfill
npm run enrich               # Enrich program data
npm run changes              # Detect recent changes

# Quality
npm run lint                 # Run ESLint
npm run typecheck            # Run TypeScript compiler
npm run build                # Build for production
```

## 🚢 Deployment

**GitHub Pages is NOT supported** — this is a full-stack Next.js app requiring a Node.js runtime and PostgreSQL.

Recommended deployment options:

### Vercel (Recommended)

See [docs/deployment.md](docs/deployment.md#option-1-vercel-recommended) for step-by-step instructions.

Quick version:
1. Push to GitHub
2. Import repo in [vercel.com/new](https://vercel.com/new)
3. Set `DATABASE_URL` and `NEXT_PUBLIC_API_URL`
4. Deploy

### Docker

See [docs/deployment.md](docs/deployment.md#option-2-docker) for Docker deployment.

```bash
docker compose -f infra/compose/docker-compose.yml up -d
```

## 📈 Roadmap

- [x] Core database schema
- [x] Next.js frontend with modern UI
- [x] REST API with filtering and pagination
- [x] bbscope upstream integration
- [ ] Additional platform connectors (24 platforms)
- [ ] Advanced scoring and ranking
- [ ] Telegram/Discord alerts
- [ ] Email digests
- [ ] Saved filters and watchlists
- [ ] MCP integration
- [ ] API key management
- [ ] Repository watch

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

Copyright (c) 2024 Alex Mirici - Web Developer

## 🙏 Acknowledgments

- [bbscope](https://github.com/sw33tLie/bbscope) - The open-source bug bounty scope tracker
- [bbradar.io](https://bbradar.io) - Inspiration for product features and UX
- All bug bounty platforms for their public APIs

## 👨‍💻 Author

**Alex Mirici**

- 🌐 Website: [alexmirici.dev](https://alexmirici.dev)
- 💼 LinkedIn: [linkedin.com/in/alexmirici](https://linkedin.com/in/alexmirici)
- 🐙 GitHub: [@alexmirici](https://github.com/alexmirici)

## ⭐ Star History

If you find BugRadar useful, please consider giving it a star!

---

<p align="center">
  Made with ❤️ by Alex Mirici
</p>
