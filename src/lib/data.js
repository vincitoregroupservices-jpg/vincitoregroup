import "server-only";
import { asc, eq, and } from "drizzle-orm";
import { db } from "@/db";
import { projects, teamMembers } from "@/db/schema";
import { staticProjectRows, staticTeamRows } from "@/lib/staticProjects";

/** Resolves the stored RERA QR value to a usable image URL. */
function qrUrl(value) {
  if (!value) return null;
  if (/^(https?:\/\/|\/)/.test(value)) return value;
  return `/Rera_QR/${value}`;
}

/** DB row -> shape used by the project detail page components. */
export function toProjectDetail(row) {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    status: row.status,
    thumbnail: row.thumbnail || row.gallery?.[0] || "/images/craftsmanship.png",
    thumbnail1: row.thumbnail1 || row.thumbnail || "/images/craftsmanship.png",
    thumbnail2: row.thumbnail2 || row.thumbnail || "/images/craftsmanship.png",
    contact: row.contact?.length ? row.contact : ["+919512808909"],
    interest: row.interest || [],
    type: row.type || [],
    typeSummary: row.typeSummary || [],
    tagline: {
      quate: row.taglineQuote || "",
      heading: row.taglineHeading || "",
      description: row.taglineDescription || "",
    },
    location: row.location || "",
    locationSummary: row.locationSummary || "",
    locationLink: row.locationLink || "#",
    locationEmbed: row.locationEmbed || "",
    coordinates:
      row.lat != null && row.lng != null ? { lat: row.lat, lng: row.lng } : null,
    locationAdvantages: row.locationAdvantages || [],
    Why: row.whyChoose || [],
    residential: row.residential || undefined,
    commercial: row.commercial || undefined,
    amenities: row.amenities || [],
    rera: {
      reraNumber: row.reraNumber || "",
      reraLink: row.reraLink || "#",
      qr: qrUrl(row.reraQr),
    },
    gallery: (row.gallery || []).map((src) => ({ src })),
    video: row.videos || [],
    brochure: row.brochure || null,
  };
}

/** DB row -> shape used by ProjectCard and the projects filter page. */
export function toProjectCard(row) {
  const category = [];
  if (row.residential) category.push("residential");
  if (row.commercial) category.push("commercial");
  return {
    slug: row.slug,
    title: row.name,
    location: row.locationSummary || "",
    category,
    interest: row.interest || [],
    type: (row.type || []).map((t) => t.toLowerCase()),
    fullAddress: row.location || "",
    category_title_1: row.card1Title,
    category_price_1: row.card1Price,
    category_size_1: row.card1Size,
    category_title_2: row.card2Title,
    category_price_2: row.card2Price,
    category_size_2: row.card2Size,
    imageUrl: row.thumbnail || row.gallery?.[0] || "/images/craftsmanship.png",
    review: row.review || "",
    status: row.status,
  };
}

function staticRows() {
  return staticProjectRows().map((r, i) => ({ id: i + 1, ...r }));
}

/* ------------------------------------------------------------------ */
/* Public queries                                                      */
/* ------------------------------------------------------------------ */

async function getPublishedProjectRows() {
  if (!db) return staticRows();
  return db
    .select()
    .from(projects)
    .where(eq(projects.published, true))
    .orderBy(asc(projects.sortOrder), asc(projects.id));
}

export async function getProjectDetails() {
  return (await getPublishedProjectRows()).map(toProjectDetail);
}

export async function getProjectCards() {
  return (await getPublishedProjectRows()).map(toProjectCard);
}

export async function getProjectBySlug(slug) {
  if (!db) {
    const row = staticRows().find((r) => r.slug === slug);
    return row ? toProjectDetail(row) : null;
  }
  const [row] = await db
    .select()
    .from(projects)
    .where(and(eq(projects.slug, slug), eq(projects.published, true)))
    .limit(1);
  return row ? toProjectDetail(row) : null;
}

export async function getTeamMembers() {
  if (!db) return staticTeamRows();
  const rows = await db
    .select()
    .from(teamMembers)
    .where(eq(teamMembers.published, true))
    .orderBy(asc(teamMembers.sortOrder), asc(teamMembers.id));
  return rows.map((r) => ({
    id: r.id,
    name: r.name,
    role: r.role,
    image: r.image || "/vincitore-logo.png",
  }));
}
