import "server-only";
import { v2 as cloudinary } from "cloudinary";

const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
export const CLOUDINARY_FOLDER = (process.env.CLOUDINARY_FOLDER || "vincitore")
  .replace(/[^a-zA-Z0-9_\-/]/g, "")
  .replace(/^\/+|\/+$/g, "");

export const cloudinaryConfigured = Boolean(
  cloudName && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET
);

if (cloudinaryConfigured) {
  cloudinary.config({
    cloud_name: cloudName,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
}

// What admins may upload. SVG is excluded on purpose (it can carry scripts).
export const UPLOAD_KINDS = {
  image: {
    resourceType: "image",
    allowedFormats: ["jpg", "jpeg", "png", "webp", "avif", "gif"],
  },
  pdf: {
    // PDFs go in as "raw" so they are downloadable on every Cloudinary plan.
    resourceType: "raw",
    allowedFormats: ["pdf"],
  },
};

const SUBFOLDERS = new Set(["projects", "team", "rera", "brochures", "misc"]);

/** Returns signed params the browser uses to upload straight to Cloudinary. */
export function createUploadSignature({ kind, subfolder }) {
  const spec = UPLOAD_KINDS[kind];
  if (!spec) throw new Error("Unsupported upload kind");
  const folder = `${CLOUDINARY_FOLDER}/${SUBFOLDERS.has(subfolder) ? subfolder : "misc"}`;
  const timestamp = Math.round(Date.now() / 1000);

  const params = { folder, timestamp };
  if (spec.resourceType !== "raw") {
    params.allowed_formats = spec.allowedFormats.join(",");
  }

  const signature = cloudinary.utils.api_sign_request(
    params,
    process.env.CLOUDINARY_API_SECRET
  );

  return {
    cloudName,
    apiKey: process.env.CLOUDINARY_API_KEY,
    resourceType: spec.resourceType,
    uploadUrl: `https://api.cloudinary.com/v1_1/${cloudName}/${spec.resourceType}/upload`,
    signature,
    params,
  };
}

/**
 * Parses a Cloudinary delivery URL from *our* cloud and folder into
 * { publicId, resourceType }. Anything else (local /public files, other
 * clouds, other folders) returns null and is never deleted.
 */
export function parseCloudinaryUrl(url) {
  if (!cloudinaryConfigured || typeof url !== "string") return null;
  const re = new RegExp(
    `^https://res\\.cloudinary\\.com/${cloudName}/(image|video|raw)/upload/(?:[^/]*,[^/]*/)*(?:v\\d+/)?(.+)$`
  );
  const m = url.match(re);
  if (!m) return null;
  const [, resourceType, rest] = m;
  if (!rest.startsWith(`${CLOUDINARY_FOLDER}/`)) return null;
  // raw public_ids keep their extension; image/video ones do not
  const publicId =
    resourceType === "raw" ? decodeURIComponent(rest) : decodeURIComponent(rest.replace(/\.[^/.]+$/, ""));
  return { publicId, resourceType };
}

/** Best-effort removal of assets that are no longer referenced. */
export async function deleteCloudinaryUrls(urls) {
  if (!cloudinaryConfigured) return;
  const targets = [...new Set(urls)].map(parseCloudinaryUrl).filter(Boolean);
  await Promise.allSettled(
    targets.map((t) =>
      cloudinary.uploader.destroy(t.publicId, {
        resource_type: t.resourceType,
        invalidate: true,
      })
    )
  );
}
