import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  jsonb,
  doublePrecision,
  timestamp,
} from "drizzle-orm/pg-core";

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
};

export const adminUsers = pgTable("admin_users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  name: text("name"),
  passwordHash: text("password_hash").notNull(),
  ...timestamps,
});

export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  status: text("status").notNull().default("Under Construction"),
  published: boolean("published").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  review: text("review"),

  // Images (Cloudinary or /public URLs)
  thumbnail: text("thumbnail"),
  thumbnail1: text("thumbnail1"),
  thumbnail2: text("thumbnail2"),
  gallery: jsonb("gallery").$type().notNull().default([]), // string[]
  videos: jsonb("videos").$type().notNull().default([]), // string[] (YouTube embed URLs)
  brochure: text("brochure"),

  // Lists
  contact: jsonb("contact").$type().notNull().default([]), // string[]
  interest: jsonb("interest").$type().notNull().default([]), // string[]
  type: jsonb("type").$type().notNull().default([]), // string[]
  typeSummary: jsonb("type_summary").$type().notNull().default([]), // string[]
  locationAdvantages: jsonb("location_advantages")
    .$type()
    .notNull()
    .default([]), // string[]
  whyChoose: jsonb("why_choose").$type().notNull().default([]), // string[]
  amenities: jsonb("amenities").$type().notNull().default([]), // {label, icon}[]

  // Tagline
  taglineQuote: text("tagline_quote"),
  taglineHeading: text("tagline_heading"),
  taglineDescription: text("tagline_description"),

  // Location
  location: text("location"),
  locationSummary: text("location_summary"),
  locationLink: text("location_link"),
  locationEmbed: text("location_embed"),
  lat: doublePrecision("lat"),
  lng: doublePrecision("lng"),

  // Highlights: {spaces, units, sizeRange, priceFrom} or null
  residential: jsonb("residential").$type(),
  commercial: jsonb("commercial").$type(),

  // Listing card (projects page / home carousel)
  card1Title: text("card1_title"),
  card1Price: text("card1_price"),
  card1Size: text("card1_size"),
  card2Title: text("card2_title"),
  card2Price: text("card2_price"),
  card2Size: text("card2_size"),

  // RERA
  reraNumber: text("rera_number"),
  reraLink: text("rera_link"),
  reraQr: text("rera_qr"),

  ...timestamps,
});

export const teamMembers = pgTable("team_members", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  role: text("role").notNull(),
  image: text("image"),
  sortOrder: integer("sort_order").notNull().default(0),
  published: boolean("published").notNull().default(true),
  ...timestamps,
});
