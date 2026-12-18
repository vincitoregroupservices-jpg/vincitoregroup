import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { requireAdminPage, parseId } from "@/lib/adminGuard";
import { PageHeader } from "@/components/admin/AdminShell";
import ProjectForm from "@/components/admin/ProjectForm";

export default async function EditProjectPage({ params }) {
  await requireAdminPage();
  const id = parseId((await params).id);
  if (!id || !db) notFound();

  const [project] = await db.select().from(projects).where(eq(projects.id, id)).limit(1);
  if (!project) notFound();

  return (
    <>
      <PageHeader title={`Edit: ${project.name}`} description={`/project/${project.slug}`} />
      <ProjectForm project={JSON.parse(JSON.stringify(project))} />
    </>
  );
}
