import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { teamMembers } from "@/db/schema";
import { requireAdminPage, parseId } from "@/lib/adminGuard";
import { PageHeader } from "@/components/admin/AdminShell";
import TeamForm from "@/components/admin/TeamForm";

export default async function EditTeamMemberPage({ params }) {
  await requireAdminPage();
  const id = parseId((await params).id);
  if (!id || !db) notFound();

  const [member] = await db.select().from(teamMembers).where(eq(teamMembers.id, id)).limit(1);
  if (!member) notFound();

  return (
    <>
      <PageHeader title={`Edit: ${member.name}`} />
      <TeamForm member={JSON.parse(JSON.stringify(member))} />
    </>
  );
}
