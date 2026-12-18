// Seeds Neon Postgres with the projects and team members that used to be
// hard-coded in the repo. Safe to run multiple times:
//  - projects are inserted only when their slug does not exist yet
//  - team members are inserted only when the table is empty
//
// Usage: npm run db:seed
import { config } from "dotenv";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { sql } from "drizzle-orm";
import { projects, teamMembers } from "../src/db/schema.js";
import { staticProjectRows, staticTeamRows } from "../src/lib/staticProjects.js";

config({ path: ".env.local" });
config({ path: ".env" });

if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is not set (.env.local)");
  process.exit(1);
}

const db = drizzle(neon(process.env.DATABASE_URL));

const projectRows = staticProjectRows();
const inserted = await db
  .insert(projects)
  .values(projectRows)
  .onConflictDoNothing({ target: projects.slug })
  .returning({ slug: projects.slug });
console.log(
  `Projects: ${inserted.length} inserted, ${projectRows.length - inserted.length} already existed`
);

const [{ count }] = await db
  .select({ count: sql`count(*)::int` })
  .from(teamMembers);
if (count === 0) {
  const teamRows = staticTeamRows();
  await db.insert(teamMembers).values(teamRows);
  console.log(`Team members: ${teamRows.length} inserted`);
} else {
  console.log(`Team members: table already has ${count} rows, skipped`);
}
