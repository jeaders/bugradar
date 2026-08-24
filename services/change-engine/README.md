# services/change-engine

Diff and event generation service.

## Responsibilities

- Compare consecutive program/target snapshots
- Emit events:
  - `program_added`
  - `program_updated`
  - `program_reactivated`
  - `program_suspended`
  - `target_added`
  - `target_removed`
  - `target_updated`
  - `reward_changed`
  - `url_changed`
- Write events to `program_events` and `target_events`

## Tech Stack

- Go or TypeScript
- Cron-triggered or stream-based
