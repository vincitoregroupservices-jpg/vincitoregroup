import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectCard from "@/components/cards/ProjectCard/ProjectCard";
import QuestionSection from "@/components/sections/QuestionSection/QuestionSection";
import JsonLd from "@/components/seo/JsonLd";
import HeroSection from "@/components/ui/HeroSection/HeroSection";
import Line from "@/components/ui/Line/Line";
import Section from "@/components/ui/Section/Section";
import SectionTitle from "@/components/ui/SectionTitle/SectionTitle";
import { propertySearches } from "@/data/propertySearches";
import { projectData as cards } from "@/lib/projectsData";
import { SITE_URL, breadcrumbs, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return propertySearches.map(({ slug }) => ({ slug }));
}

const findSearch = async (params) => {
  const { slug } = await params;
  return propertySearches.find((search) => search.slug === slug);
};

export async function generateMetadata({ params }) {
  const search = await findSearch(params);
  if (!search) return {};

  return pageMetadata({
    title: `${search.name} | Vincitore Group`,
    description: `${search.intro} See ${search.projects
      .map(({ name }) => name)
      .join(", ")}.`,
    path: `/property/${search.slug}`,
    image: search.projects[0].thumbnail,
  });
}

export default async function PropertySearchPage({ params }) {
  const search = await findSearch(params);
  if (!search) notFound();

  const { name, intro, projects, commercial } = search;

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name,
          itemListElement: projects.map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: project.name,
            url: `${SITE_URL}/project/${project.slug}`,
          })),
        }}
      />
      <JsonLd
        data={breadcrumbs([
          ["Projects", "/projects"],
          [name, `/property/${search.slug}`],
        ])}
      />

      <HeroSection
        title={[name]}
        decription={[intro]}
        image={projects[0].thumbnail}
      />

      <Section>
        <div className="flex flex-wrap justify-center gap-5">
          {projects.map(({ slug }) => (
            <ProjectCard
              key={slug}
              {...cards.find((card) => card.slug === slug)}
            />
          ))}
        </div>
      </Section>

      <Line />

      <Section>
        <SectionTitle text="Compare Sizes, Prices & Locations" />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-black-2">
            <thead>
              <tr className="bg-gold-light">
                {["Project", "Area", "Status", "Size", "Price from", "RERA No."].map(
                  (heading) => (
                    <th key={heading} scope="col" className="p-3 font-semibold">
                      {heading}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => {
                const space = commercial
                  ? project.commercial
                  : project.residential;
                return (
                  <tr key={project.slug} className="odd:bg-gold-lighter">
                    <th scope="row" className="p-3 font-medium">
                      <Link
                        href={`/project/${project.slug}`}
                        className="underline text-gold-dark"
                      >
                        {project.name}
                      </Link>
                    </th>
                    <td className="p-3">{project.locationSummary}</td>
                    <td className="p-3">{project.status}</td>
                    <td className="p-3">{space.sizeRange}</td>
                    <td className="p-3">
                      ₹{space.priceFrom.replace("₹", "")}
                    </td>
                    <td className="p-3">{project.rera.reraNumber}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Section>

      <Line />

      <Section>
        <SectionTitle text="What’s Nearby" />
        <div className="grid md:grid-cols-2 gap-5">
          {projects.map((project) => (
            <div key={project.slug} className="bg-gold-lighter rounded-xl p-6">
              <h3 className="text-xl font-semibold text-gold-dark">
                {project.name}, {project.locationSummary}
              </h3>
              <ul className="list-disc pl-5 mt-2 text-black-2">
                {project.locationAdvantages.map((advantage) => (
                  <li key={advantage}>{advantage}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Line />
      <QuestionSection />
    </main>
  );
}
