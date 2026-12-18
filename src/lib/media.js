/** Every media URL a project row references. */
export function projectMediaUrls(p) {
  if (!p) return [];
  return [
    p.thumbnail,
    p.thumbnail1,
    p.thumbnail2,
    p.brochure,
    p.reraQr,
    ...(p.gallery || []),
  ].filter(Boolean);
}

/** URLs present in `before` but not in `after`. */
export function removedUrls(before, after) {
  const keep = new Set(after);
  return before.filter((u) => !keep.has(u));
}
