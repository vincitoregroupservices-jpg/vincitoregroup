import { menuItems } from "@/data/menuItems";

export const SITE_URL = "https://www.vincitoregroup.in";

const absolute = (path) => (path.startsWith("http") ? path : SITE_URL + path);

export const pageMetadata = ({ title, description, path, image, keywords }) => ({
  title,
  description,
  keywords,
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    url: path,
    siteName: "Vincitore Group",
    images: [{ url: image, alt: title }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [image],
  },
});

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "@id": `${SITE_URL}/#organization`,
  name: "Vincitore Group",
  url: SITE_URL,
  logo: `${SITE_URL}/vincitore-gold.png`,
  image: `${SITE_URL}/projects/vincitore-sky/VincitoreSky-2.jpeg`,
  description:
    "Real estate developer in Ahmedabad building flats, bungalows, shops and showrooms.",
  telephone: "+91 95128 08909",
  email: "vincitoregroup07@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ahmedabad",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  areaServed: { "@type": "City", name: "Ahmedabad" },
  sameAs: [
    "https://www.instagram.com/vincitore_group_/",
    "https://www.facebook.com/share/19o7C1AuQ1/",
  ],
};

// Tells Google the site's name and its main menu pages
export const websiteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Vincitore Group",
      alternateName: "Vincitore",
      url: `${SITE_URL}/`,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    ...menuItems.map(({ label, path }) => ({
      "@type": "SiteNavigationElement",
      name: label,
      url: SITE_URL + path,
    })),
  ],
};

export const projectSchema = (project) => ({
  "@context": "https://schema.org",
  "@type": "ApartmentComplex",
  name: project.name,
  description: project.tagline.description,
  url: `${SITE_URL}/project/${project.slug}`,
  image: project.gallery.slice(0, 5).map(({ src }) => encodeURI(absolute(src))),
  telephone: "+91 95128 08909",
  address: {
    "@type": "PostalAddress",
    streetAddress: project.location,
    addressLocality: "Ahmedabad",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: project.coordinates.lat,
    longitude: project.coordinates.lng,
  },
  hasMap: project.locationLink,
  amenityFeature: project.amenities.map(({ label }) => ({
    "@type": "LocationFeatureSpecification",
    name: label,
    value: true,
  })),
});

export const breadcrumbs = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [["Home", "/"], ...items].map(([name, path], index) => ({
    "@type": "ListItem",
    position: index + 1,
    name,
    item: SITE_URL + path,
  })),
});
