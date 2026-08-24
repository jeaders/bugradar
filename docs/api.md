# BugRadar API Specification

## Base URL

```
/api/v1
```

## Programs

### List programs

```
GET /programs
```

**Query params:**

| Param | Type | Description |
|-------|------|-------------|
| `platform` | string | Comma-separated platform codes (e.g. `h1,bc`) |
| `kind` | string | Program kind: `bbp`, `vdp`, `audit`, `contest` |
| `visibility` | string | `public`, `application`, `registered`, `private-accessible` |
| `lifecycle` | string | Comma-separated states: `new`, `upcoming`, `active`, `older`, `suspended`, `reactivated`, `closed` |
| `reward_min` | number | Minimum reward (inclusive) |
| `target_type` | string | `wildcard`, `domain`, `url`, `ip`, `cidr`, `repo`, `contract`, `mobile` |
| `updated_since` | ISO8601 | Programs updated after this date |
| `q` | string | Full-text search on title/handle |
| `sort` | string | `freshness`, `reward`, `name`, `updated` |
| `page` | number | Page number (default 1) |
| `per_page` | number | Results per page (default 20, max 100) |

**Response:**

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
      "reward_min": 500,
      "reward_max": 100000,
      "currency": "USD",
      "last_changed_at": "2026-08-24T10:00:00Z",
      "canonical_url": "https://hackerone.com/shopify"
    }
  ],
  "meta": {
    "total": 42,
    "page": 1,
    "per_page": 20
  }
}
```

### Get program detail

```
GET /programs/:platform/:handle
```

### Get program targets

```
GET /programs/:id/targets
```

**Query params:**

| Param | Type | Description |
|-------|------|-------------|
| `in_scope` | boolean | `true` or `false` |
| `target_type` | string | Target type filter |
| `sort` | string | `added`, `updated` |

### Redirect to canonical bounty URL

```
GET /r/:programId
```

Returns a `302` redirect to the program's canonical bounty URL.

## Updates

### List recent updates

```
GET /updates
```

**Query params:**

| Param | Type | Description |
|-------|------|-------------|
| `type` | string | `programs`, `targets`, `all` |
| `since` | ISO8601 | Updates after this date |
| `page` | number | Page number |
| `per_page` | number | Results per page |

## Search

```
GET /search?q=
```

Full-text search across programs and targets.

## Platforms

```
GET /platforms
```

Returns list of supported platforms with counts.

## Stats

```
GET /stats
```

Aggregated statistics (program counts, new today, etc.).
