import { notFound } from "next/navigation";
import ProjectDetail from "@/components/ProjectPage/ProjectDetail";
import { getProjectBySlug } from "@/lib/data";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project not found | Vincitore Group" };

  const description =
    project.tagline.description ||
    `${project.name} by Vincitore Group in ${project.locationSummary}, Ahmedabad.`;
  return {
    title: `${project.name} | Vincitore Group`,
    description,
    openGraph: {
      title: `${project.name} | Vincitore Group`,
      description,
      images: project.thumbnail ? [{ url: project.thumbnail }] : undefined,
      type: "website",
    },
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();
  return <ProjectDetail project={project} />;
}
