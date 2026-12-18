import { requireAdminPage } from "@/lib/adminGuard";
import { PageHeader } from "@/components/admin/AdminShell";
import TeamForm from "@/components/admin/TeamForm";

export default async function NewTeamMemberPage() {
  await requireAdminPage();
  return (
    <>
      <PageHeader title="New team member" />
      <TeamForm />
    </>
  );
}
