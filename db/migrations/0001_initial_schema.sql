-- BugRadar: Core schema
-- Run this against an empty PostgreSQL database.

BEGIN;

-- Platforms
CREATE TABLE platforms (
  id            BIGSERIAL PRIMARY KEY,
  code          TEXT    NOT NULL UNIQUE,
  name          TEXT    NOT NULL,
  enabled       BOOLEAN NOT NULL DEFAULT TRUE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Programs
CREATE TABLE programs (
  id                  BIGSERIAL PRIMARY KEY,
  platform_id         BIGINT  NOT NULL REFERENCES platforms(id),
  external_id         TEXT,
  handle              TEXT    NOT NULL,
  title               TEXT    NOT NULL,
  kind                TEXT    NOT NULL,
  visibility          TEXT    NOT NULL,
  lifecycle_state     TEXT    NOT NULL,
  source_status       TEXT,
  first_seen_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
  last_seen_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  last_changed_at     TIMESTAMPTZ,
  UNIQUE (platform_id, handle)
);

CREATE INDEX idx_programs_platform ON programs(platform_id);
CREATE INDEX idx_programs_lifecycle ON programs(lifecycle_state);
CREATE INDEX idx_programs_kind ON programs(kind);
CREATE INDEX idx_programs_last_changed ON programs(last_changed_at DESC);

-- Program links (canonical URLs)
CREATE TABLE program_links (
  program_id              BIGINT PRIMARY KEY REFERENCES programs(id) ON DELETE CASCADE,
  canonical_program_url   TEXT    NOT NULL,
  canonical_bounty_url    TEXT,
  updates_url             TEXT,
  source_url              TEXT,
  last_verified_at        TIMESTAMPTZ
);

-- Program rewards
CREATE TABLE program_rewards (
  program_id      BIGINT PRIMARY KEY REFERENCES programs(id) ON DELETE CASCADE,
  reward_type     TEXT,
  reward_min      NUMERIC,
  reward_max      NUMERIC,
  currency        TEXT,
  raw_reward_text TEXT
);

-- Targets
CREATE TABLE targets (
  id                BIGSERIAL PRIMARY KEY,
  program_id        BIGINT  NOT NULL REFERENCES programs(id) ON DELETE CASCADE,
  identity          TEXT    NOT NULL,
  target_type       TEXT    NOT NULL,
  in_scope          BOOLEAN NOT NULL DEFAULT TRUE,
  eligibility       TEXT,
  normalized_identity TEXT,
  first_seen_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
  last_seen_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  is_active         BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE INDEX idx_targets_program ON targets(program_id);
CREATE INDEX idx_targets_active ON targets(is_active) WHERE is_active = TRUE;
CREATE UNIQUE INDEX idx_targets_unique ON targets(program_id, identity, in_scope);

-- Program events (lifecycle changes)
CREATE TABLE program_events (
  id          BIGSERIAL PRIMARY KEY,
  program_id  BIGINT  NOT NULL REFERENCES programs(id) ON DELETE CASCADE,
  event_type  TEXT    NOT NULL,
  payload     JSONB   NOT NULL DEFAULT '{}'::jsonb,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_program_events_program ON program_events(program_id);
CREATE INDEX idx_program_events_created ON program_events(created_at DESC);

-- Target events
CREATE TABLE target_events (
  id          BIGSERIAL PRIMARY KEY,
  target_id   BIGINT  NOT NULL REFERENCES targets(id) ON DELETE CASCADE,
  event_type  TEXT    NOT NULL,
  payload     JSONB   NOT NULL DEFAULT '{}'::jsonb,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_target_events_target ON target_events(target_id);
CREATE INDEX idx_target_events_created ON target_events(created_at DESC);

-- Sync runs (polling metadata)
CREATE TABLE sync_runs (
  id              BIGSERIAL PRIMARY KEY,
  platform_code   TEXT    NOT NULL,
  started_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  finished_at     TIMESTAMPTZ,
  status          TEXT    NOT NULL,
  programs_seen   INT     DEFAULT 0,
  targets_seen    INT     DEFAULT 0,
  error_text      TEXT
);

CREATE INDEX idx_sync_runs_platform ON sync_runs(platform_code);
CREATE INDEX idx_sync_runs_started ON sync_runs(started_at DESC);

-- Seed platforms
INSERT INTO platforms (code, name) VALUES
  ('h1',        'HackerOne'),
  ('bc',        'Bugcrowd'),
  ('it',        'Intigriti'),
  ('ywh',       'YesWeHack'),
  ('immunefi',  'Immunefi');

COMMIT;
