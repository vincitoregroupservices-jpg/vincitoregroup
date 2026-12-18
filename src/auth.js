import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { adminUsers } from "@/db/schema";
import { loginSchema } from "@/lib/validation";
import { authConfig } from "./auth.config";

// Used when the email is unknown so the response time does not reveal
// whether an account exists.
const DUMMY_HASH =
  "$2b$12$iBIB831j0gzNTSEUZqkrXev3CH/g0uuC9Z72Fa..gP0qPEFFQfCRe";

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success || !db) return null;
        const { email, password } = parsed.data;

        const [user] = await db
          .select()
          .from(adminUsers)
          .where(eq(adminUsers.email, email))
          .limit(1);

        const ok = await bcrypt.compare(
          password,
          user?.passwordHash || DUMMY_HASH
        );
        if (!user || !ok) return null;

        return { id: String(user.id), email: user.email, name: user.name };
      },
    }),
  ],
});
