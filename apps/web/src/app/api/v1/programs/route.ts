import { NextResponse } from "next/server";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const platform = searchParams.get("platform");
    const kind = searchParams.get("kind");
    const visibility = searchParams.get("visibility");
    const lifecycle = searchParams.get("lifecycle");
    const rewardMin = searchParams.get("reward_min");
    const targetType = searchParams.get("target_type");
    const updatedSince = searchParams.get("updated_since");
    const q = searchParams.get("q");
    const sort = searchParams.get("sort") || "freshness";
    const page = Math.max(1, parseInt(searchParams.get("page") || "1"));
    const perPage = Math.min(100, Math.max(1, parseInt(searchParams.get("per_page") || "20")));
    const offset = (page - 1) * perPage;

    let query = `
      SELECT 
        p.id,
        p.platform_id,
        pl.code as platform,
        p.handle,
        p.title,
        p.kind,
        p.visibility,
        p.lifecycle_state as lifecycle,
        p.source_status as sourceStatus,
        p.first_seen_at as firstSeenAt,
        p.last_seen_at as lastSeenAt,
        p.last_changed_at as lastChangedAt,
        pr.reward_min as "rewardMin",
        pr.reward_max as "rewardMax",
        pr.currency,
        pli.canonical_program_url as "canonicalUrl",
        COUNT(DISTINCT t.id) as "targetCount"
      FROM programs p
      JOIN platforms pl ON p.platform_id = pl.id
      LEFT JOIN program_links pli ON p.id = pli.program_id
      LEFT JOIN program_rewards pr ON p.id = pr.program_id
      LEFT JOIN targets t ON p.id = t.program_id AND t.is_active = TRUE
      WHERE 1=1
    `;
    const params: (string | number)[] = [];
    let paramIndex = 1;

    if (platform) {
      const platformList = platform.split(",").map((p) => `'${p.trim()}'`).join(",");
      query += ` AND pl.code IN (${platformList})`;
    }

    if (kind) {
      query += ` AND p.kind = $${paramIndex}`;
      params.push(kind);
      paramIndex++;
    }

    if (visibility) {
      query += ` AND p.visibility = $${paramIndex}`;
      params.push(visibility);
      paramIndex++;
    }

    if (lifecycle) {
      const lifecycleList = lifecycle.split(",").map((l) => `'${l.trim()}'`).join(",");
      query += ` AND p.lifecycle_state IN (${lifecycleList})`;
    }

    if (rewardMin) {
      query += ` AND pr.reward_min >= $${paramIndex}`;
      params.push(parseFloat(rewardMin));
      paramIndex++;
    }

    if (updatedSince) {
      query += ` AND p.last_changed_at >= $${paramIndex}`;
      params.push(updatedSince);
      paramIndex++;
    }

    if (q) {
      query += ` AND (p.title ILIKE $${paramIndex} OR p.handle ILIKE $${paramIndex})`;
      params.push(`%${q}%`, `%${q}%`);
      paramIndex += 2;
    }

    const orderByMap: Record<string, string> = {
      freshness: "p.last_changed_at DESC NULLS LAST",
      reward: "pr.reward_max DESC NULLS LAST",
      name: "p.title ASC",
      updated: "p.last_seen_at DESC",
    };

    query += ` GROUP BY p.id, pl.code, pr.reward_min, pr.reward_max, pr.currency, pli.canonical_program_url`;
    query += ` ORDER BY ${orderByMap[sort] || orderByMap.freshness}`;
    query += ` LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
    params.push(perPage, offset);

    const client = await pool.connect();
    try {
      const result = await client.query(query, params);
      
      const countQuery = `
        SELECT COUNT(DISTINCT p.id) as total
        FROM programs p
        JOIN platforms pl ON p.platform_id = pl.id
        LEFT JOIN program_rewards pr ON p.id = pr.program_id
        WHERE 1=1
      `;
      
      const countResult = await client.query(countQuery, params.slice(0, -2));
      const total = parseInt(countResult.rows[0]?.total || "0");

      return NextResponse.json({
        data: result.rows,
        meta: {
          total,
          page,
          per_page: perPage,
          total_pages: Math.ceil(total / perPage),
        },
      });
    } finally {
      client.release();
    }
  } catch (error) {
    console.error("Error in GET /api/v1/programs:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
