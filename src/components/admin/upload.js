"use client";

const LIMITS = {
  image: {
    maxBytes: 10 * 1024 * 1024,
    types: ["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"],
    label: "JPG, PNG, WEBP, AVIF or GIF up to 10 MB",
  },
  pdf: {
    maxBytes: 10 * 1024 * 1024,
    types: ["application/pdf"],
    label: "PDF up to 10 MB",
  },
};

export const ACCEPT = {
  image: LIMITS.image.types.join(","),
  pdf: "application/pdf",
};

/**
 * Uploads a file straight from the browser to Cloudinary using a signature
 * issued by our authenticated API. Returns the secure URL.
 */
export async function uploadToCloudinary(file, { kind = "image", folder = "misc" } = {}) {
  const limit = LIMITS[kind];
  if (!limit.types.includes(file.type)) {
    throw new Error(`${file.name}: unsupported file type (${limit.label})`);
  }
  if (file.size > limit.maxBytes) {
    throw new Error(`${file.name}: file too large (${limit.label})`);
  }

  const sigRes = await fetch("/api/admin/upload-signature", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ kind, folder }),
  });
  const sig = await sigRes.json().catch(() => ({}));
  if (!sigRes.ok) throw new Error(sig.error || "Could not get upload signature");

  const fd = new FormData();
  fd.append("file", file);
  fd.append("api_key", sig.apiKey);
  fd.append("signature", sig.signature);
  for (const [k, v] of Object.entries(sig.params)) fd.append(k, v);

  const res = await fetch(sig.uploadUrl, { method: "POST", body: fd });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.error?.message || "Upload failed");
  return data.secure_url;
}
