import { asc } from "drizzle-orm";
import { db } from "@/db";
import { teamMembers } from "@/db/schema";
import { requireAdmin, readJson, revalidateSite } from "@/lib/adminGuard";
import { teamMemberSchema, formatZodError } from "@/lib/validation";

export async function GET(request) {
  const { response } = await requireAdmin(request);
  if (response) return response;

  const rows = await db
    .select()
    .from(teamMembers)
    .orderBy(asc(teamMembers.sortOrder), asc(teamMembers.id));
  return Response.json({ members: rows });
}

export async function POST(request) {
  const { response } = await requireAdmin(request);
  if (response) return response;

  const parsed = teamMemberSchema.safeParse(await readJson(request));
  if (!parsed.success) {
    return Response.json(
      { error: "Validation failed", fields: formatZodError(parsed.error) },
      { status: 422 }
    );
  }

  const [created] = await db.insert(teamMembers).values(parsed.data).returning();
  revalidateSite();
  return Response.json({ member: created }, { status: 201 });
}
