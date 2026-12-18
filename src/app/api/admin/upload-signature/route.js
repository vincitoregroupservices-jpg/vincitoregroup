import { requireAdmin, readJson } from "@/lib/adminGuard";
import { cloudinaryConfigured, createUploadSignature } from "@/lib/cloudinary";

export async function POST(request) {
  const { response } = await requireAdmin(request);
  if (response) return response;

  if (!cloudinaryConfigured) {
    return Response.json(
      { error: "Cloudinary is not configured (CLOUDINARY_* env vars)" },
      { status: 503 }
    );
  }

  const body = (await readJson(request)) || {};
  try {
    return Response.json(
      createUploadSignature({ kind: body.kind, subfolder: body.folder })
    );
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}
