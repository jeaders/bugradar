import { NextResponse } from "next/server";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q");

    if (!q) {
      return NextResponse.json(
        { error: "Query parameter 'q' is required" },
        { status: 400 }
      );
    }

    const client = await pool.connect();
    try {
      const result = await client.query(
        `
        SELECT 
          p.id,
          pl.code as platform,
          p.handle,
          p.title,
          p.kind,
          p.visibility,
          p.lifecycle_state as lifecycle
        FROM programs p
        JOIN platforms pl ON p.platform_id = pl.id
        WHERE p.title ILIKE $1 OR p.handle ILIKE $1
        ORDER BY p.last_changed_at DESC
        LIMIT 20
        `,
        [`%${q}%`]
      );

      return NextResponse.json({
        data: result.rows,
        meta: {
          total: result.rows.length,
          query: q,
        },
      });
    } finally {
      client.release();
    }
  } catch (error) {
    console.error("Error in GET /api/v1/search:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
