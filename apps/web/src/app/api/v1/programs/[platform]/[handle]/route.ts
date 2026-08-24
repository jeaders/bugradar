import { NextResponse } from "next/server";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

interface RouteParams {
  params: Promise<{ platform: string; handle: string }>;
}

export async function GET(request: Request, { params }: RouteParams) {
  try {
    const { platform, handle } = await params;

    const client = await pool.connect();
    try {
      const query = `
        SELECT 
          p.id,
          pl.code as platform,
          p.handle,
          p.title,
          p.kind,
          p.visibility,
          p.lifecycle_state as lifecycle,
          p.source_status as "sourceStatus",
          p.first_seen_at as "firstSeenAt",
          p.last_seen_at as "lastSeenAt",
          p.last_changed_at as "lastChangedAt",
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
        WHERE pl.code = $1 AND p.handle = $2
        GROUP BY p.id, pl.code, pr.reward_min, pr.reward_max, pr.currency, pli.canonical_program_url
      `;

      const result = await client.query(query, [platform, handle]);

      if (result.rows.length === 0) {
        return NextResponse.json(
          { error: "Program not found" },
          { status: 404 }
        );
      }

      return NextResponse.json(result.rows[0]);
    } finally {
      client.release();
    }
  } catch (error) {
    console.error("Error in GET /api/v1/programs/:platform/:handle:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
