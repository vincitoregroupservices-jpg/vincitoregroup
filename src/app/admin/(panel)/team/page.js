import Link from "next/link";
import { asc } from "drizzle-orm";
import { db } from "@/db";
import { teamMembers } from "@/db/schema";
import { requireAdminPage } from "@/lib/adminGuard";
import { cloudinaryConfigured } from "@/lib/cloudinary";
import { PageHeader } from "@/components/admin/AdminShell";
import DeleteButton from "@/components/admin/DeleteButton";
import SetupNotice from "@/components/admin/SetupNotice";

export default async function AdminTeamPage() {
  await requireAdminPage();
  const rows = db
    ? await db.select().from(teamMembers).orderBy(asc(teamMembers.sortOrder), asc(teamMembers.id))
    : [];

  return (
    <>
      <PageHeader
        title="Team members"
        description="Shown in the “Our Team” section of the About page, in this order."
        action={
          <Link
            href="/admin/team/new"
            className="inline-flex items-center gap-2 rounded-lg bg-gold-dark px-4 py-2 text-sm font-medium text-white hover:bg-gold-darker"
          >
            <span className="material-symbols-outlined text-base">person_add</span>
            New member
          </Link>
        }
      />
      <SetupNotice db={!!db} cloudinary={cloudinaryConfigured} />

      {rows.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gold p-10 text-center text-black-3/70">
          No team members yet. Add one, or run <code>npm run db:seed</code> to import the existing team.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {rows.map((m) => (
            <div key={m.id} className="flex items-center gap-3 rounded-xl border border-gold-light bg-white p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={m.image || "/vincitore-logo.png"}
                alt=""
                className="h-16 w-16 shrink-0 rounded-full object-cover bg-gold-lighter"
              />
              <div className="min-w-0 flex-1">
                <Link href={`/admin/team/${m.id}`} className="block truncate font-medium text-black-1 hover:underline">
                  {m.name}
                </Link>
                <p className="truncate text-xs text-black-3/70">{m.role}</p>
                <p className="text-xs text-black-3/50">
                  #{m.sortOrder}
                  {!m.published && <span className="ml-2 rounded bg-gray-200 px-1.5 text-gray-700">Hidden</span>}
                </p>
              </div>
              <div className="flex flex-col">
                <Link
                  href={`/admin/team/${m.id}`}
                  title="Edit"
                  className="material-symbols-outlined rounded-md p-1.5 text-black-3 hover:bg-gold-lighter"
                >
                  edit
                </Link>
                <DeleteButton endpoint={`/api/admin/team/${m.id}`} label={m.name} />
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
