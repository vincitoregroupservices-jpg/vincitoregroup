// Creates an admin user, or resets the password of an existing one.
//
// Usage:
//   npm run admin:create -- admin@example.com "a-long-strong-password" "Admin Name"
// or set ADMIN_EMAIL / ADMIN_PASSWORD / ADMIN_NAME in .env.local and run
//   npm run admin:create
import { config } from "dotenv";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import bcrypt from "bcryptjs";
import { adminUsers } from "../src/db/schema.js";

config({ path: ".env.local" });
config({ path: ".env" });

const [, , argEmail, argPassword, argName] = process.argv;
const email = (argEmail || process.env.ADMIN_EMAIL || "").trim().toLowerCase();
const password = argPassword || process.env.ADMIN_PASSWORD || "";
const name = argName || process.env.ADMIN_NAME || "Admin";

if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is not set (.env.local)");
  process.exit(1);
}
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  console.error("Provide a valid admin email.");
  process.exit(1);
}
if (password.length < 10) {
  console.error("Password must be at least 10 characters.");
  process.exit(1);
}

const db = drizzle(neon(process.env.DATABASE_URL));
const passwordHash = await bcrypt.hash(password, 12);

await db
  .insert(adminUsers)
  .values({ email, name, passwordHash })
  .onConflictDoUpdate({
    target: adminUsers.email,
    set: { passwordHash, name, updatedAt: new Date() },
  });

console.log(`Admin user ready: ${email}`);
