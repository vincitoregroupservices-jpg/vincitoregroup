import ProjectsExplorer from "@/components/sections/ProjectsExplorer/ProjectsExplorer";
import { getProjectCards } from "@/lib/data";

export const metadata = {
  title: "Our Projects | Vincitore Group",
  description:
    "Explore Vincitore Group's residential and commercial projects across Ahmedabad — luxury flats, bungalows, shops and showrooms.",
};

export default async function ProjectsPage() {
  const projects = await getProjectCards();
  const locations = [
    ...new Set(projects.map((p) => p.location).filter(Boolean)),
  ];
  return <ProjectsExplorer projects={projects} locations={locations} />;
}
