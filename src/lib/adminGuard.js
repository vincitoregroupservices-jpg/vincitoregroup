import "server-only";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { db } from "@/db";

/**
 * Server-side check for admin API routes. Returns either
 * { session } or { response } (an error Response to return immediately).
 */
export async function requireAdmin(request) {
  // Reject cross-site state-changing requests (CSRF defence in depth;
  // the session cookie is also SameSite=Lax).
  if (request && request.method !== "GET") {
    const origin = request.headers.get("origin");
    const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
    if (origin && host && new URL(origin).host !== host) {
      return { response: Response.json({ error: "Forbidden" }, { status: 403 }) };
    }
  }

  const session = await auth();
  if (!session?.user) {
    return { response: Response.json({ error: "Unauthorized" }, { status: 401 }) };
  }
  if (!db) {
    return {
      response: Response.json(
        { error: "Database is not configured (DATABASE_URL)" },
        { status: 503 }
      ),
    };
  }
  return { session };
}

/** Server-side check for admin pages: redirects to login when signed out. */
export async function requireAdminPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");
  return session;
}

export async function readJson(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

/** Refresh every public page that shows projects / team members. */
export function revalidateSite() {
  revalidatePath("/", "layout");
}

export function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}
