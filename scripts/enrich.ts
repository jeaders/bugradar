import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config({ path: "../../.env" });

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

interface Program {
  id: number;
  title: string;
  sourceStatus?: string;
}

const KIND_KEYWORDS: Record<string, string[]> = {
  bbp: ["bug bounty program", "bbp", "private program", "coordinated disclosure"],
  vdp: ["vulnerability disclosure", "vdp", "security disclosure"],
  audit: ["audit", "code audit", "security audit"],
  contest: ["capture the flag", "ctf", "contest", "competition"],
};

const VISIBILITY_KEYWORDS: Record<string, string[]> = {
  public: ["public", "open", "anyone"],
  application: ["application", "invite only", "by application"],
  registered: ["registered researchers", "registered users"],
  "private-accessible": ["private", "invite-only", "by invite"],
};

function classifyKind(text: string): string {
  const lower = text.toLowerCase();
  for (const [kind, keywords] of Object.entries(KIND_KEYWORDS)) {
    if (keywords.some((kw) => lower.includes(kw))) {
      return kind;
    }
  }
  return "unknown";
}

function classifyVisibility(text: string): string {
  const lower = text.toLowerCase();
  for (const [visibility, keywords] of Object.entries(VISIBILITY_KEYWORDS)) {
    if (keywords.some((kw) => lower.includes(kw))) {
      return visibility;
    }
  }
  return "unknown";
}

async function enrich() {
  console.log("🔍 Enriching programs...\n");

  try {
    const result = await pool.query(`
      SELECT id, title, source_status
      FROM programs
      WHERE kind = 'unknown' OR visibility = 'unknown'
    `);

    console.log(`Found ${result.rows.length} programs to enrich\n`);

    for (const program of result.rows as Program[]) {
      const text = `${program.title} ${program.sourceStatus || ""}`;
      const kind = classifyKind(text);
      const visibility = classifyVisibility(text);

      await pool.query(
        `
        UPDATE programs
        SET kind = $2, visibility = $3
        WHERE id = $1
        `,
        [program.id, kind, visibility]
      );

      console.log(`  ${program.title}: kind=${kind}, visibility=${visibility}`);
    }

    console.log("\n✅ Enrichment completed!");
  } catch (error) {
    console.error("❌ Enrichment failed:", error);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

enrich();
