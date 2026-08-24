# services/enricher

Program enrichment and normalization service.

## Responsibilities

- Fetch raw data from bbscope upstream
- Normalize program metadata:
  - `kind`: bbp | vdp | audit | contest
  - `visibility`: public | application | registered | private-accessible
  - `lifecycle_state`: new | upcoming | active | older | suspended | reactivated | closed
- Extract rewards
- Resolve canonical URLs

## Tech Stack

- Go or TypeScript
- bbscope Go binary as library / subprocess
