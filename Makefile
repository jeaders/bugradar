.PHONY: help db-up db-down db-migrate db-shell dev clean

help:
	@echo "BugRadar Makefile"
	@echo ""
	@echo "  db-up          Start PostgreSQL via docker-compose"
	@echo "  db-down        Stop PostgreSQL"
	@echo "  db-migrate     Run SQL migrations"
	@echo "  db-shell       Open psql shell"
	@echo "  dev            Start all dev services"
	@echo "  clean          Remove all containers and volumes"

db-up:
	docker compose -f infra/compose/docker-compose.yml up -d

db-down:
	docker compose -f infra/compose/docker-compose.yml down

db-migrate:
	docker compose -f infra/compose/docker-compose.yml exec -T postgres psql -U bugradar -d bugradar -f /docker-entrypoint-initdb.d/db/migrations/0001_initial_schema.sql

db-shell:
	docker compose -f infra/compose/docker-compose.yml exec postgres psql -U bugradar -d bugradar

dev:
	@echo "Starting BugRadar development environment..."
	@echo "1. Make sure PostgreSQL is running: make db-up"
	@echo "2. Run migrations: make db-migrate"
	@echo "3. Install dependencies: npm install"
	@echo "4. Start Next.js: cd apps/web && npm run dev"

clean:
	docker compose -f infra/compose/docker-compose.yml down -v
