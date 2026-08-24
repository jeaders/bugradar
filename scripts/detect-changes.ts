import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config({ path: "../../.env" });

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function detectChanges() {
  console.log("🔎 Detecting changes...\n");

  try {
    const programsResult = await pool.query(`
      SELECT id, platform_id, handle, title, lifecycle_state, last_changed_at
      FROM programs
      WHERE last_changed_at >= NOW() - INTERVAL '1 day'
    `);

    console.log(`Found ${programsResult.rows.length} changed programs\n`);

    for (const program of programsResult.rows) {
      console.log(`  ${program.title} (${program.handle})`);
      console.log(`    State: ${program.lifecycle_state}`);
      console.log(`    Changed: ${new Date(program.last_changed_at).toLocaleString()}`);
    }

    console.log("\n✅ Change detection completed!");
  } catch (error) {
    console.error("❌ Change detection failed:", error);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

detectChanges();
