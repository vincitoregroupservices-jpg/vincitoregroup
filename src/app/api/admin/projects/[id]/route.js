import { and, eq, ne } from "drizzle-orm";
import { db } from "@/db";
import { projects } from "@/db/schema";
import {
  requireAdmin,
  readJson,
  revalidateSite,
  parseId,
} from "@/lib/adminGuard";
import { projectSchema, formatZodError } from "@/lib/validation";
import { deleteCloudinaryUrls } from "@/lib/cloudinary";
import { projectMediaUrls, removedUrls } from "@/lib/media";

async function findProject(id) {
  const [row] = await db.select().from(projects).where(eq(projects.id, id)).limit(1);
  return row;
}

export async function GET(request, { params }) {
  const { response } = await requireAdmin(request);
  if (response) return response;

  const id = parseId((await params).id);
  const row = id && (await findProject(id));
  if (!row) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json({ project: row });
}

export async function PUT(request, { params }) {
  const { response } = await requireAdmin(request);
  if (response) return response;

  const id = parseId((await params).id);
  const before = id && (await findProject(id));
  if (!before) return Response.json({ error: "Not found" }, { status: 404 });

  const parsed = projectSchema.safeParse(await readJson(request));
  if (!parsed.success) {
    return Response.json(
      { error: "Validation failed", fields: formatZodError(parsed.error) },
      { status: 422 }
    );
  }

  const [clash] = await db
    .select({ id: projects.id })
    .from(projects)
    .where(and(eq(projects.slug, parsed.data.slug), ne(projects.id, id)))
    .limit(1);
  if (clash) {
    return Response.json(
      { error: "Slug already in use", fields: { slug: "Slug already in use" } },
      { status: 409 }
    );
  }

  const [updated] = await db
    .update(projects)
    .set({ ...parsed.data, updatedAt: new Date() })
    .where(eq(projects.id, id))
    .returning();

  await deleteCloudinaryUrls(
    removedUrls(projectMediaUrls(before), projectMediaUrls(updated))
  );
  revalidateSite();
  return Response.json({ project: updated });
}

export async function DELETE(request, { params }) {
  const { response } = await requireAdmin(request);
  if (response) return response;

  const id = parseId((await params).id);
  const before = id && (await findProject(id));
  if (!before) return Response.json({ error: "Not found" }, { status: 404 });

  await db.delete(projects).where(eq(projects.id, id));
  await deleteCloudinaryUrls(projectMediaUrls(before));
  revalidateSite();
  return Response.json({ ok: true });
}
