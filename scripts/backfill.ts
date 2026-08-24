import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config({ path: "../../.env" });

const BUGRADAR_DB = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const BBSCOPE_DB = new Pool({
  connectionString: process.env.BBSCOPE_DB_URL,
});

interface ProgramRow {
  id: number;
  platform_id: number;
  external_id?: string;
  handle: string;
  title: string;
  kind?: string;
  visibility?: string;
  lifecycle_state?: string;
  source_status?: string;
  first_seen_at: Date;
  last_seen_at: Date;
  last_changed_at?: Date;
}

interface TargetRow {
  id: number;
  program_id: number;
  identity: string;
  target_type: string;
  in_scope: boolean;
  eligibility?: string;
  normalized_identity?: string;
  first_seen_at: Date;
  last_seen_at: Date;
  is_active: boolean;
}

async function backfill() {
  console.log("🔄 Starting backfill from bbscope to BugRadar...\n");

  const dryRun = process.argv.includes("--dry-run");

  if (dryRun) {
    console.log("⚠️  DRY RUN MODE - no changes will be made\n");
  }

  try {
    const platformsResult = await BUGSCOPE_DB.query(`
      SELECT DISTINCT p.platform, COUNT(*) as count
      FROM programs p
      GROUP BY p.platform
    `);

    console.log(`Found ${platformsResult.rows.length} platforms in bbscope\n`);

    for (const platform of platformsResult.rows) {
      console.log(`Processing platform: ${platform.platform} (${platform.count} programs)`);

      const programsResult = await BBSCOPE_DB.query(`
        SELECT * FROM programs WHERE platform = $1
      `, [platform.platform]);

      const bugradarClient = await BUGSCOPE_DB.connect();
      
      try {
        await bugradarClient.query("BEGIN");

        for (const program of programsResult.rows as ProgramRow[]) {
          const existingResult = await bugradarClient.query(
            `
            SELECT id FROM programs 
            WHERE platform_id = (SELECT id FROM platforms WHERE code = $1) 
            AND handle = $2
            `,
            [program.platform, program.handle]
          );

          if (existingResult.rows.length === 0) {
            if (!dryRun) {
              await bugradarClient.query(
                `
                INSERT INTO programs (platform_id, handle, title, kind, visibility, lifecycle_state, source_status, first_seen_at, last_seen_at)
                VALUES (
                  (SELECT id FROM platforms WHERE code = $1),
                  $2, $3, $4, $5, $6, $7, $8, $9
                )
                RETURNING id
                `,
                [
                  program.platform,
                  program.handle,
                  program.title,
                  program.kind || "unknown",
                  program.visibility || "unknown",
                  program.lifecycle_state || "active",
                  program.source_status,
                  program.first_seen_at,
                  program.last_seen_at,
                ]
              );
            }
            console.log(`  + Added: ${program.title}`);
          } else {
            await bugradarClient.query(
              `
              UPDATE programs 
              SET title = $3, last_seen_at = $4, last_changed_at = $5
              WHERE id = $1 AND platform_id = (SELECT id FROM platforms WHERE code = $2)
              `,
              [
                existingResult.rows[0].id,
                program.platform,
                program.title,
                program.last_seen_at,
                program.last_changed_at,
              ]
            );
          }

          const targetsResult = await BBSCOPE_DB.query(`
            SELECT * FROM targets WHERE program_id = $1
          `, [program.id]);

          for (const target of targetsResult.rows as TargetRow[]) {
            await bugradarClient.query(
              `
              INSERT INTO targets (program_id, identity, target_type, in_scope, eligibility, normalized_identity, first_seen_at, last_seen_at, is_active)
              VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
              ON CONFLICT (program_id, identity, in_scope) DO UPDATE SET
                last_seen_at = EXCLUDED.last_seen_at,
                is_active = EXCLUDED.is_active
              `,
              [
                existingResult.rows[0]?.id || program.id,
                target.identity,
                target.target_type,
                target.in_scope,
                target.eligibility,
                target.normalized_identity,
                target.first_seen_at,
                target.last_seen_at,
                target.is_active,
              ]
            );
          }
        }

        await bugradarClient.query("COMMIT");
        console.log(`✓ Completed ${platform.platform}\n`);
      } catch (error) {
        await bugradarClient.query("ROLLBACK");
        console.error(`✗ Error processing ${platform.platform}:`, error);
      } finally {
        bugradarClient.release();
      }
    }

    console.log("✅ Backfill completed!");
  } catch (error) {
    console.error("❌ Backfill failed:", error);
    process.exit(1);
  } finally {
    await BUGSCOPE_DB.end();
    await BUGRADAR_DB.end();
  }
}

backfill();
