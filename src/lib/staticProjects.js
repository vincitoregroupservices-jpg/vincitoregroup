// Plain module (no path aliases, explicit extensions) so that it can be
// imported both by Next.js and by the Node seed script.
import staticProjectDetails from "../data/projectData.js";
import { projectData as staticProjectCards } from "./projectsData.js";
import { teamMembers as staticTeam } from "../../public/teamMembers.js";

const STATUS_MAP = {
  "ready to move": "Ready to Move",
  "under construction": "Under Construction",
  "comming soon": "Coming Soon",
  "coming soon": "Coming Soon",
};

/** The original hard-coded projects, converted to DB row shape. */
export function staticProjectRows() {
  return staticProjectDetails.map((p, i) => {
    const card = staticProjectCards.find((c) => c.slug === p.slug) || {};
    return {
      slug: p.slug,
      name: p.name,
      status: STATUS_MAP[String(p.status).toLowerCase()] || "Under Construction",
      published: true,
      sortOrder: i,
      review: card.review ?? null,
      thumbnail: p.thumbnail ?? null,
      thumbnail1: p.thumbnail1 ?? null,
      thumbnail2: p.thumbnail2 ?? null,
      gallery: (p.gallery || []).map((g) => g.src),
      videos: p.video || [],
      brochure: p.brochure ?? null,
      contact: p.contact || [],
      interest: p.interest || [],
      type: p.type || [],
      typeSummary: p.typeSummary || [],
      locationAdvantages: p.locationAdvantages || [],
      whyChoose: p.Why || [],
      amenities: p.amenities || [],
      taglineQuote: p.tagline?.quate ?? null,
      taglineHeading: p.tagline?.heading ?? null,
      taglineDescription: p.tagline?.description ?? null,
      location: p.location ?? null,
      locationSummary: p.locationSummary ?? null,
      locationLink: p.locationLink ?? null,
      locationEmbed: p.locationEmbed ?? null,
      lat: p.coordinates?.lat ?? null,
      lng: p.coordinates?.lng ?? null,
      residential: p.residential || null,
      commercial: p.commercial || null,
      card1Title: card.category_title_1 ?? null,
      card1Price: card.category_price_1 ?? null,
      card1Size: card.category_size_1 ?? null,
      card2Title: card.category_title_2 ?? null,
      card2Price: card.category_price_2 ?? null,
      card2Size: card.category_size_2 ?? null,
      reraNumber: p.rera?.reraNumber ?? null,
      reraLink: p.rera?.reraLink ?? null,
      reraQr: p.rera?.qr ? `/Rera_QR/${p.rera.qr}` : null,
    };
  });
}

/** The original hard-coded team, converted to DB row shape. */
export function staticTeamRows() {
  return staticTeam.map((m, i) => ({
    name: m.name,
    role: m.role,
    image: m.image ?? null,
    sortOrder: i,
    published: true,
  }));
}
