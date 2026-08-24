import { NextResponse } from "next/server";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export async function GET() {
  try {
    const client = await pool.connect();
    try {
      const result = await client.query(`
        SELECT 
          pl.code,
          pl.name,
          COUNT(p.id) as program_count
        FROM platforms pl
        LEFT JOIN programs p ON p.platform_id = pl.id
        GROUP BY pl.code, pl.name
        ORDER BY program_count DESC
      `);

      return NextResponse.json(
        result.rows.map((row) => ({
          code: row.code,
          name: row.name,
          programCount: parseInt(row.program_count),
        }))
      );
    } finally {
      client.release();
    }
  } catch (error) {
    console.error("Error in GET /api/v1/platforms:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
