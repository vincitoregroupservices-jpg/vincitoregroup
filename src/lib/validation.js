import { z } from "zod";

export const PROJECT_STATUSES = [
  "Ready to Move",
  "Under Construction",
  "Coming Soon",
];
export const PROJECT_INTERESTS = ["Buy", "Invest", "Lease"];
export const PROJECT_TYPES = [
  "2BHK",
  "3BHK",
  "4BHK",
  "5BHK",
  "Showrooms",
  "Shop",
];

// Empty strings from form inputs become null.
const optionalText = z
  .string()
  .trim()
  .max(5000)
  .nullish()
  .transform((v) => (v ? v : null));

// A URL that is either absolute http(s) or a site-relative path (/projects/...).
const optionalUrl = z
  .string()
  .trim()
  .max(2000)
  .nullish()
  .transform((v) => (v ? v : null))
  .refine((v) => v === null || /^(https?:\/\/|\/)/i.test(v), {
    message: "Must be an http(s) URL or a path starting with /",
  });

const stringList = z
  .array(z.string().trim().max(1000))
  .default([])
  .transform((arr) => arr.filter(Boolean));

const urlList = z
  .array(z.string().trim().max(2000))
  .default([])
  .transform((arr) => arr.filter(Boolean))
  .refine((arr) => arr.every((v) => /^(https?:\/\/|\/)/i.test(v)), {
    message: "Every entry must be an http(s) URL or a path starting with /",
  });

const optionalNumber = z
  .union([z.number(), z.string()])
  .nullish()
  .transform((v) => {
    if (v === null || v === undefined || v === "") return null;
    const n = Number(v);
    return Number.isFinite(n) ? n : NaN;
  })
  .refine((v) => v === null || Number.isFinite(v), {
    message: "Must be a number",
  });

const highlight = z
  .object({
    spaces: optionalText,
    units: optionalText,
    sizeRange: optionalText,
    priceFrom: optionalText,
  })
  .nullish()
  .transform((v) => {
    if (!v) return null;
    return Object.values(v).some(Boolean) ? v : null;
  });

/** Converts YouTube watch / short links into embed URLs. */
export function toYoutubeEmbed(url) {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtu.be")) {
      return `https://www.youtube.com/embed/${u.pathname.slice(1)}`;
    }
    if (u.hostname.includes("youtube.com") && u.pathname === "/watch") {
      const id = u.searchParams.get("v");
      if (id) return `https://www.youtube.com/embed/${id}`;
    }
    if (u.hostname.includes("youtube.com") && u.pathname.startsWith("/shorts/")) {
      return `https://www.youtube.com/embed/${u.pathname.split("/")[2]}`;
    }
  } catch {
    // not a URL — validation will catch it
  }
  return url;
}

export const projectSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(200),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(2, "Slug is required")
    .max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and dashes"),
  status: z.enum(PROJECT_STATUSES),
  published: z.boolean().default(true),
  sortOrder: z.coerce.number().int().min(0).max(100000).default(0),
  review: optionalText,

  thumbnail: optionalUrl,
  thumbnail1: optionalUrl,
  thumbnail2: optionalUrl,
  gallery: urlList,
  videos: urlList.transform((arr) => arr.map(toYoutubeEmbed)),
  brochure: optionalUrl,

  contact: stringList,
  interest: z.array(z.enum(PROJECT_INTERESTS)).default([]),
  type: z.array(z.enum(PROJECT_TYPES)).default([]),
  typeSummary: stringList,
  locationAdvantages: stringList,
  whyChoose: stringList,
  amenities: z
    .array(
      z.object({
        label: z.string().trim().max(200),
        icon: z.string().trim().max(100).default(""),
      })
    )
    .default([])
    .transform((arr) => arr.filter((a) => a.label)),

  taglineQuote: optionalText,
  taglineHeading: optionalText,
  taglineDescription: optionalText,

  location: optionalText,
  locationSummary: optionalText,
  locationLink: optionalUrl,
  locationEmbed: optionalUrl,
  lat: optionalNumber,
  lng: optionalNumber,

  residential: highlight,
  commercial: highlight,

  card1Title: optionalText,
  card1Price: optionalText,
  card1Size: optionalText,
  card2Title: optionalText,
  card2Price: optionalText,
  card2Size: optionalText,

  reraNumber: optionalText,
  reraLink: optionalUrl,
  reraQr: optionalUrl,
});

export const teamMemberSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(200),
  role: z.string().trim().min(2, "Role is required").max(200),
  image: optionalUrl,
  sortOrder: z.coerce.number().int().min(0).max(100000).default(0),
  published: z.boolean().default(true),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(1).max(200),
});

/** Turns a ZodError into { "field.path": "message" }. */
export function formatZodError(error) {
  const out = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "_";
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
