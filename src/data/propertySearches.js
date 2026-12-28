import projectData from "./projectData";

const hasType =
  (...types) =>
  (project) =>
    types.some((type) => project.type.includes(type));
const isFlat = hasType("2BHK", "3BHK", "4BHK");
const inArea = (area) => (project) => project.locationSummary.includes(area);

// Each entry becomes a page at /property/<slug>. The projects, prices and sizes
// on it come from projectData, so they stay in step with the project pages.
const searches = [
  {
    slug: "flats-in-ahmedabad",
    name: "Flats in Ahmedabad",
    intro:
      "Compare every Vincitore Group apartment project in Ahmedabad, from compact 2 BHK homes to spacious 4 BHK residences.",
    match: isFlat,
  },
  {
    slug: "2-bhk-flats-in-ahmedabad",
    name: "2 BHK Flats in Ahmedabad",
    intro:
      "Looking for a 2 BHK flat in Ahmedabad? These projects offer 2 BHK homes close to S.P. Ring Road, with allotted parking and family amenities.",
    match: hasType("2BHK"),
  },
  {
    slug: "3-bhk-flats-in-ahmedabad",
    name: "3 BHK Flats in Ahmedabad",
    intro:
      "Vincitore Group builds 3 BHK flats across east and south Ahmedabad. Compare areas, sizes and starting prices below.",
    match: hasType("3BHK"),
  },
  {
    slug: "4-bhk-flats-in-ahmedabad",
    name: "4 BHK Flats in Ahmedabad",
    intro:
      "For larger families, our 4 BHK apartments in Ahmedabad pair generous sizes with a prime 100 ft road location.",
    match: hasType("4BHK"),
  },
  {
    slug: "5-bhk-bungalows-in-ahmedabad",
    name: "5 BHK Bungalows near Ahmedabad",
    intro:
      "A private bungalow in a gated community, with a pool, club house and landscaped surroundings on the Naroda Dehgam Highway.",
    match: hasType("5BHK"),
  },
  {
    slug: "shops-and-showrooms-in-ahmedabad",
    name: "Shops & Showrooms in Ahmedabad",
    intro:
      "Commercial property in Ahmedabad with built-in footfall: shops and showrooms on the lower floors of our residential projects.",
    match: hasType("Shop", "Showrooms"),
    commercial: true,
  },
  {
    slug: "ready-to-move-flats-in-ahmedabad",
    name: "Ready to Move Flats in Ahmedabad",
    intro:
      "Skip the wait. These Vincitore Group projects in Ahmedabad are ready to move in, so you can visit the finished home before you decide.",
    match: (project) => isFlat(project) && project.status === "Ready to Move",
  },
  {
    slug: "new-projects-in-ahmedabad",
    name: "New Projects in Ahmedabad",
    intro:
      "Under-construction homes, bungalows and shops by Vincitore Group. Every project listed is registered with GujRERA.",
    match: (project) => project.status === "Under Construction",
  },
  {
    slug: "flats-in-hathijan",
    name: "Flats in Hathijan, Ahmedabad",
    intro:
      "Hathijan sits beside S.P. Ring Road in south-east Ahmedabad. Vincitore Group has two neighbouring projects here.",
    match: inArea("Hathijan"),
  },
  {
    slug: "flats-in-vastral",
    name: "Flats in Vastral, Ahmedabad",
    intro:
      "New Vastral has quick access to S.P. Ring Road and the metro. Compare our 3 BHK projects in the area.",
    match: inArea("Vastral"),
  },
  {
    slug: "flats-in-new-vatva",
    name: "Flats in New Vatva, Ahmedabad",
    intro:
      "Homes and shops in New Vatva, close to S.P. Ring Road, D-Mart and the APMC Karnavati Market.",
    match: inArea("New Vatva"),
  },
  {
    slug: "flats-in-hanspura",
    name: "Flats in Hanspura, Ahmedabad",
    intro:
      "Hanspura is a growing part of north-east Ahmedabad, about 1 km from Dastan Circle, with schools and a hospital nearby.",
    match: inArea("Hanspura"),
  },
];

export const propertySearches = searches.map(({ match, ...search }) => ({
  ...search,
  projects: projectData.filter(match),
}));
