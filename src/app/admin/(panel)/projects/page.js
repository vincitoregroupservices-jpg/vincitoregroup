import Link from "next/link";
import { asc } from "drizzle-orm";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { requireAdminPage } from "@/lib/adminGuard";
import { cloudinaryConfigured } from "@/lib/cloudinary";
import { PageHeader } from "@/components/admin/AdminShell";
import DeleteButton from "@/components/admin/DeleteButton";
import SetupNotice from "@/components/admin/SetupNotice";

export default async function AdminProjectsPage() {
  await requireAdminPage();
  const rows = db
    ? await db.select().from(projects).orderBy(asc(projects.sortOrder), asc(projects.id))
    : [];

  return (
    <>
      <PageHeader
        title="Projects"
        description={`${rows.length} project${rows.length === 1 ? "" : "s"}`}
        action={
          <Link
            href="/admin/projects/new"
            className="inline-flex items-center gap-2 rounded-lg bg-gold-dark px-4 py-2 text-sm font-medium text-white hover:bg-gold-darker"
          >
            <span className="material-symbols-outlined text-base">add</span>
            New project
          </Link>
        }
      />
      <SetupNotice db={!!db} cloudinary={cloudinaryConfigured} />

      {rows.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gold p-10 text-center text-black-3/70">
          No projects yet. Create one, or run <code>npm run db:seed</code> to import the existing projects.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-gold-light bg-white">
          <table className="w-full text-sm">
            <thead className="bg-gold-lighter text-left text-black-3">
              <tr>
                <th className="px-4 py-3 font-medium">Project</th>
                <th className="px-4 py-3 font-medium hidden md:table-cell">Area</th>
                <th className="px-4 py-3 font-medium hidden sm:table-cell">Status</th>
                <th className="px-4 py-3 font-medium">Visibility</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gold-light">
              {rows.map((p) => (
                <tr key={p.id} className="hover:bg-gold-lighter/40">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.thumbnail || p.gallery?.[0] || "/vincitore-logo.png"}
                        alt=""
                        className="h-12 w-16 rounded-md object-cover bg-gold-lighter"
                      />
                      <div>
                        <Link href={`/admin/projects/${p.id}`} className="font-medium text-black-1 hover:underline">
                          {p.name}
                        </Link>
                        <p className="text-xs text-black-3/60">/project/{p.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">{p.locationSummary}</td>
                  <td className="px-4 py-3 hidden sm:table-cell">{p.status}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        p.published ? "bg-green-100 text-green-800" : "bg-gray-200 text-gray-700"
                      }`}
                    >
                      {p.published ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      {p.published && (
                        <a
                          href={`/project/${p.slug}`}
                          target="_blank"
                          rel="noreferrer"
                          title="View on site"
                          className="material-symbols-outlined rounded-md p-1.5 text-black-3 hover:bg-gold-lighter"
                        >
                          visibility
                        </a>
                      )}
                      <Link
                        href={`/admin/projects/${p.id}`}
                        title="Edit"
                        className="material-symbols-outlined rounded-md p-1.5 text-black-3 hover:bg-gold-lighter"
                      >
                        edit
                      </Link>
                      <DeleteButton endpoint={`/api/admin/projects/${p.id}`} label={p.name} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
