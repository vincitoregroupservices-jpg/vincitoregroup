import { eq } from "drizzle-orm";
import { db } from "@/db";
import { teamMembers } from "@/db/schema";
import {
  requireAdmin,
  readJson,
  revalidateSite,
  parseId,
} from "@/lib/adminGuard";
import { teamMemberSchema, formatZodError } from "@/lib/validation";
import { deleteCloudinaryUrls } from "@/lib/cloudinary";

async function findMember(id) {
  const [row] = await db
    .select()
    .from(teamMembers)
    .where(eq(teamMembers.id, id))
    .limit(1);
  return row;
}

export async function GET(request, { params }) {
  const { response } = await requireAdmin(request);
  if (response) return response;

  const id = parseId((await params).id);
  const row = id && (await findMember(id));
  if (!row) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json({ member: row });
}

export async function PUT(request, { params }) {
  const { response } = await requireAdmin(request);
  if (response) return response;

  const id = parseId((await params).id);
  const before = id && (await findMember(id));
  if (!before) return Response.json({ error: "Not found" }, { status: 404 });

  const parsed = teamMemberSchema.safeParse(await readJson(request));
  if (!parsed.success) {
    return Response.json(
      { error: "Validation failed", fields: formatZodError(parsed.error) },
      { status: 422 }
    );
  }

  const [updated] = await db
    .update(teamMembers)
    .set({ ...parsed.data, updatedAt: new Date() })
    .where(eq(teamMembers.id, id))
    .returning();

  if (before.image && before.image !== updated.image) {
    await deleteCloudinaryUrls([before.image]);
  }
  revalidateSite();
  return Response.json({ member: updated });
}

export async function DELETE(request, { params }) {
  const { response } = await requireAdmin(request);
  if (response) return response;

  const id = parseId((await params).id);
  const before = id && (await findMember(id));
  if (!before) return Response.json({ error: "Not found" }, { status: 404 });

  await db.delete(teamMembers).where(eq(teamMembers.id, id));
  if (before.image) await deleteCloudinaryUrls([before.image]);
  revalidateSite();
  return Response.json({ ok: true });
}
