import Link from "next/link";
import { sql } from "drizzle-orm";
import { db } from "@/db";
import { projects, teamMembers } from "@/db/schema";
import { requireAdminPage } from "@/lib/adminGuard";
import { cloudinaryConfigured } from "@/lib/cloudinary";
import { PageHeader } from "@/components/admin/AdminShell";
import SetupNotice from "@/components/admin/SetupNotice";

async function getStats() {
  if (!db) return null;
  const [[p], [t]] = await Promise.all([
    db
      .select({
        total: sql`count(*)::int`,
        published: sql`count(*) filter (where ${projects.published})::int`,
      })
      .from(projects),
    db
      .select({
        total: sql`count(*)::int`,
        published: sql`count(*) filter (where ${teamMembers.published})::int`,
      })
      .from(teamMembers),
  ]);
  return { projects: p, team: t };
}

function StatCard({ href, icon, label, total, published, cta }) {
  return (
    <div className="bg-white rounded-xl border border-gold-light p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className="material-symbols-outlined text-3xl text-gold-dark">{icon}</span>
        <Link href={`${href}/new`} className="text-sm font-medium text-gold-dark hover:underline">
          + {cta}
        </Link>
      </div>
      <div>
        <p className="text-4xl font-semibold text-black-1">{total ?? "—"}</p>
        <p className="text-sm text-black-3/70">
          {label}
          {total != null && ` · ${published} published`}
        </p>
      </div>
      <Link href={href} className="text-sm text-black-2 underline underline-offset-4">
        Manage {label.toLowerCase()}
      </Link>
    </div>
  );
}

export default async function AdminDashboard() {
  const session = await requireAdminPage();
  const stats = await getStats();

  return (
    <>
      <PageHeader
        title={`Welcome${session.user?.name ? `, ${session.user.name}` : ""}`}
        description="Manage the projects and team shown on vincitoregroup.in"
      />
      <SetupNotice db={!!db} cloudinary={cloudinaryConfigured} />
      <div className="grid sm:grid-cols-2 gap-6">
        <StatCard
          href="/admin/projects"
          icon="apartment"
          label="Projects"
          cta="New project"
          total={stats?.projects.total}
          published={stats?.projects.published}
        />
        <StatCard
          href="/admin/team"
          icon="groups"
          label="Team members"
          cta="New member"
          total={stats?.team.total}
          published={stats?.team.published}
        />
      </div>
    </>
  );
}
