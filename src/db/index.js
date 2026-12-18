import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

/**
 * Drizzle client over Neon's HTTP driver (works on Vercel serverless/edge).
 * `db` is null when DATABASE_URL is not configured, so the public site can
 * still render from the bundled static data during local setup.
 */
export const db = process.env.DATABASE_URL
  ? drizzle(neon(process.env.DATABASE_URL), { schema })
  : null;

export { schema };
