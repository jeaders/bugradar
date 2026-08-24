# Deploying BugRadar

BugRadar can be deployed using several methods. Choose the one that best fits your needs.

## Option 1: Vercel (Recommended)

Vercel is the official hosting platform for Next.js and provides the easiest deployment experience.

### Steps

1. **Push your code to GitHub**
   ```bash
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your `bugradar` repository
   - Vercel will auto-detect Next.js

3. **Configure Environment Variables**
   
   In your Vercel project settings, add these environment variables:
   
   | Variable | Value | Description |
   |----------|-------|-------------|
   | `DATABASE_URL` | `postgres://user:pass@host:5432/bugradar` | PostgreSQL connection string |
   | `NEXT_PUBLIC_API_URL` | `https://your-domain.vercel.app/api/v1` | Public API URL |

4. **Deploy**
   
   Click "Deploy" and wait for the build to complete. Your site will be live at `https://your-project.vercel.app`.

### Custom Domain

1. Go to your project Settings → Domains
2. Add your custom domain (e.g., `bugradar.io`)
3. Update your DNS records as instructed by Vercel
4. Wait for SSL certificate provisioning

## Option 2: Docker

Deploy using Docker on any VPS or cloud provider.

### Using Docker Compose

```bash
# Clone the repository
git clone https://github.com/yourusername/bugradar.git
cd bugradar

# Create environment file
cp .env.example .env
# Edit .env with your production values

# Start all services
docker compose -f infra/compose/docker-compose.yml up -d --build

# View logs
docker compose -f infra/compose/docker-compose.yml logs -f web
```

### Manual Docker Build

```bash
# Build the image
docker build -t bugradar-web apps/web/

# Run the container
docker run -d \
  -p 3000:3000 \
  -e DATABASE_URL=postgres://user:pass@host:5432/bugradar \
  -e NEXT_PUBLIC_API_URL=http://localhost:3000/api/v1 \
  --name bugradar-web \
  bugradar-web
```

## Option 3: Self-Hosted Node.js

For self-hosting on a VPS with Node.js.

### Steps

1. **Clone and install**
   ```bash
   git clone https://github.com/yourusername/bugradar.git
   cd bugradar
   npm install
   cd apps/web
   npm install
   ```

2. **Build the application**
   ```bash
   npm run build
   ```

3. **Set environment variables**
   ```bash
   export DATABASE_URL=postgres://user:pass@host:5432/bugradar
   export NEXT_PUBLIC_API_URL=https://your-domain.com/api/v1
   ```

4. **Start the server**
   ```bash
   npm start
   ```

5. **Use PM2 for process management (recommended)**
   ```bash
   npm install -g pm2
   pm2 start npm --name "bugradar" -- start
   pm2 save
   pm2 startup
   ```

## Option 4: GitHub Pages (Static Only)

GitHub Pages can only serve static HTML. For a full BugRadar deployment with API and database, use Vercel or Docker instead.

If you want to deploy a static version to GitHub Pages:

1. Update `apps/web/next.config.js` to enable static export:
   ```js
   module.exports = {
     output: 'export',
     images: { unoptimized: true },
   }
   ```

2. Build and export:
   ```bash
   cd apps/web
   npm run build
   ```

3. Deploy the `out/` folder to GitHub Pages

**Note:** This will disable API routes and server-side functionality.

## Database Setup

BugRadar requires PostgreSQL. For production:

### Managed PostgreSQL (Recommended)

- **Supabase**: Free tier available at [supabase.com](https://supabase.com)
- **Railway**: Free tier at [railway.app](https://railway.app)
- **Neon**: Serverless Postgres at [neon.tech](https://neon.tech)
- **AWS RDS**: For production workloads

### Self-Hosted PostgreSQL

```bash
# Using Docker
docker run -d \
  --name bugradar-db \
  -e POSTGRES_USER=bugradar \
  -e POSTGRES_PASSWORD=your-secure-password \
  -e POSTGRES_DB=bugradar \
  -p 5432:5432 \
  postgres:16-alpine

# Run migrations
docker exec -i bugradar-db psql -U bugradar -d bugradar -f /docker-entrypoint-initdb.d/db/migrations/0001_initial_schema.sql
```

## Environment Variables

### Required

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | `postgres://user:pass@host:5432/bugradar` |
| `NEXT_PUBLIC_API_URL` | Public API URL | `https://bugradar.io/api/v1` |

### Optional

| Variable | Description | Default |
|----------|-------------|---------|
| `BBSCOPE_DB_URL` | bbscope database URL | Same as `DATABASE_URL` |
| `API_PORT` | API server port | `3000` |

## Post-Deployment

After deploying:

1. **Run database migrations**
   ```bash
   # If using Vercel, use Vercel CLI or dashboard
   # If using Docker, migrations run automatically
   # If self-hosted:
   psql $DATABASE_URL -f db/migrations/0001_initial_schema.sql
   ```

2. **Set up bbscope upstream**
   ```bash
   # Clone bbscope
   git clone https://github.com/sw33tLie/bbscope.git upstream/
   
   # Run initial poll
   cd upstream && go run *.go poll --db
   ```

3. **Verify deployment**
   ```bash
   # Check health endpoint
   curl https://your-domain.com/api/health
   
   # Check stats
   curl https://your-domain.com/api/v1/stats
   ```

## Monitoring

- **Vercel**: Built-in analytics and logs in dashboard
- **Docker**: Use `docker compose logs -f`
- **PM2**: Use `pm2 logs bugradar`

## Troubleshooting

### Build fails on Vercel

- Ensure all dependencies are in `package.json`
- Check that TypeScript compiles without errors
- Verify environment variables are set

### Database connection errors

- Verify `DATABASE_URL` is correct
- Check PostgreSQL is running and accessible
- Ensure database user has proper permissions

### 404 on pages

- Verify file structure matches Next.js App Router conventions
- Check that pages are in `src/app/` directory
- Ensure dynamic routes use correct naming: `[param]`

## Support

For deployment issues:
- Check [docs/setup.md](docs/setup.md)
- Open an issue on GitHub
- Contact: [alex@mirici.dev](mailto:alex@mirici.dev)
