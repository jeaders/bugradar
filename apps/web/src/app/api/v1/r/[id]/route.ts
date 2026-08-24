import { NextResponse } from "next/server";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(request: Request, { params }: RouteParams) {
  try {
    const { id } = await params;
    const programId = parseInt(id);

    if (isNaN(programId)) {
      return NextResponse.json(
        { error: "Invalid program ID" },
        { status: 400 }
      );
    }

    const client = await pool.connect();
    try {
      const result = await client.query(
        `
        SELECT canonical_bounty_url, canonical_program_url
        FROM program_links
        WHERE program_id = $1
        `,
        [programId]
      );

      if (result.rows.length === 0) {
        return NextResponse.json(
          { error: "Program not found" },
          { status: 404 }
        );
      }

      const { canonical_bounty_url, canonical_program_url } = result.rows[0];
      const targetUrl = canonical_bounty_url || canonical_program_url;

      if (!targetUrl) {
        return NextResponse.json(
          { error: "No canonical URL found for this program" },
          { status: 404 }
        );
      }

      return NextResponse.redirect(targetUrl);
    } finally {
      client.release();
    }
  } catch (error) {
    console.error("Error in GET /api/v1/r/:id:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
