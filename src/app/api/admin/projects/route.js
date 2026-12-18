import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { requireAdmin, readJson, revalidateSite } from "@/lib/adminGuard";
import { projectSchema, formatZodError } from "@/lib/validation";

export async function GET(request) {
  const { response } = await requireAdmin(request);
  if (response) return response;

  const rows = await db
    .select()
    .from(projects)
    .orderBy(asc(projects.sortOrder), asc(projects.id));
  return Response.json({ projects: rows });
}

export async function POST(request) {
  const { response } = await requireAdmin(request);
  if (response) return response;

  const parsed = projectSchema.safeParse(await readJson(request));
  if (!parsed.success) {
    return Response.json(
      { error: "Validation failed", fields: formatZodError(parsed.error) },
      { status: 422 }
    );
  }

  const [existing] = await db
    .select({ id: projects.id })
    .from(projects)
    .where(eq(projects.slug, parsed.data.slug))
    .limit(1);
  if (existing) {
    return Response.json(
      { error: "Slug already in use", fields: { slug: "Slug already in use" } },
      { status: 409 }
    );
  }

  const [created] = await db.insert(projects).values(parsed.data).returning();
  revalidateSite();
  return Response.json({ project: created }, { status: 201 });
}
