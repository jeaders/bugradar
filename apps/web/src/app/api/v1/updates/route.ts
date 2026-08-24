import { NextResponse } from "next/server";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type") || "all";
    const since = searchParams.get("since");
    const page = Math.max(1, parseInt(searchParams.get("page") || "1"));
    const perPage = Math.min(100, Math.max(1, parseInt(searchParams.get("per_page") || "20")));
    const offset = (page - 1) * perPage;

    let query = `
      SELECT 
        pe.id,
        pe.program_id,
        pe.event_type as "eventType",
        pe.payload,
        pe.created_at as "createdAt",
        p.title as "programTitle",
        pl.code as "programPlatform",
        p.handle as "programHandle"
      FROM program_events pe
      JOIN programs p ON pe.program_id = p.id
      JOIN platforms pl ON p.platform_id = pl.id
      WHERE 1=1
    `;
    const params: (string | number)[] = [];
    let paramIndex = 1;

    if (type === "targets") {
      query += ` AND pe.event_type IN ('target_added', 'target_removed', 'target_updated')`;
    } else if (type === "programs") {
      query += ` AND pe.event_type NOT IN ('target_added', 'target_removed', 'target_updated')`;
    }

    if (since) {
      query += ` AND pe.created_at >= $${paramIndex}`;
      params.push(since);
      paramIndex++;
    }

    query += ` ORDER BY pe.created_at DESC`;
    query += ` LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
    params.push(perPage, offset);

    const client = await pool.connect();
    try {
      const result = await client.query(query, params);

      const countQuery = `
        SELECT COUNT(*) as total
        FROM program_events pe
        WHERE 1=1
        ${type === "targets" ? " AND pe.event_type IN ('target_added', 'target_removed', 'target_updated')" : ""}
        ${type === "programs" ? " AND pe.event_type NOT IN ('target_added', 'target_removed', 'target_updated')" : ""}
      `;
      
      const countResult = await client.query(countQuery, params.slice(0, -2));
      const total = parseInt(countResult.rows[0]?.total || "0");

      return NextResponse.json({
        data: result.rows.map((row) => ({
          ...row,
          type: "program",
        })),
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
    console.error("Error in GET /api/v1/updates:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
