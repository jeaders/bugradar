import { NextResponse } from "next/server";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export async function GET() {
  try {
    const client = await pool.connect();
    try {
      const [programsResult, platformsResult, newTodayResult, updatedTodayResult] = await Promise.all([
        client.query("SELECT COUNT(*) as total FROM programs"),
        client.query("SELECT COUNT(*) as total FROM platforms WHERE enabled = TRUE"),
        client.query(`
          SELECT COUNT(*) as total 
          FROM programs 
          WHERE first_seen_at >= CURRENT_DATE
        `),
        client.query(`
          SELECT COUNT(*) as total 
          FROM programs 
          WHERE last_changed_at >= CURRENT_DATE
        `),
      ]);

      return NextResponse.json({
        totalPrograms: parseInt(programsResult.rows[0]?.total || "0"),
        totalPlatforms: parseInt(platformsResult.rows[0]?.total || "0"),
        newToday: parseInt(newTodayResult.rows[0]?.total || "0"),
        updatedToday: parseInt(updatedTodayResult.rows[0]?.total || "0"),
      });
    } finally {
      client.release();
    }
  } catch (error) {
    console.error("Error in GET /api/v1/stats:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
