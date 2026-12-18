import { requireAdminPage } from "@/lib/adminGuard";
import { PageHeader } from "@/components/admin/AdminShell";
import ProjectForm from "@/components/admin/ProjectForm";

export default async function NewProjectPage() {
  await requireAdminPage();
  return (
    <>
      <PageHeader title="New project" description="Fill in the details and publish when ready." />
      <ProjectForm />
    </>
  );
}
