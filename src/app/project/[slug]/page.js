import { notFound } from "next/navigation";
import ProjectPageClient from "@/components/ProjectPage/ProjectPageClient";
import JsonLd from "@/components/seo/JsonLd";
import projectData from "@/data/projectData";
import { breadcrumbs, projectSchema } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return projectData.map(({ slug }) => ({ slug }));
}

const findProject = async (params) => {
  const { slug } = await params;
  return projectData.find((project) => project.slug === slug);
};

export async function generateMetadata({ params }) {
  const project = await findProject(params);
  if (!project) return {};

  const url = `/project/${project.slug}`;
  const title = `${project.name}: ${project.typeSummary[0]} in ${project.locationSummary}, Ahmedabad`;
  const description = `${project.typeSummary.join(", ")} at ${project.name}, ${project.locationSummary}, Ahmedabad. ${project.status}. Sizes ${project.residential.sizeRange}. RERA ${project.rera.reraNumber}.`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Vincitore Group",
      images: [{ url: project.thumbnail, alt: project.name }],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [project.thumbnail],
    },
  };
}

export default async function ProjectPage({ params }) {
  const project = await findProject(params);
  if (!project) notFound();

  return (
    <>
      <JsonLd data={projectSchema(project)} />
      <JsonLd
        data={breadcrumbs([
          ["Projects", "/projects"],
          [project.name, `/project/${project.slug}`],
        ])}
      />
      <ProjectPageClient project={project} />
    </>
  );
}
