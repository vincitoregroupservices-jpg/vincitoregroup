import AdminShell from "@/components/admin/AdminShell";
import { requireAdminPage } from "@/lib/adminGuard";
import { logoutAction } from "../actions";

export const metadata = {
  title: "Admin | Vincitore Group",
  robots: { index: false, follow: false },
};

export default async function AdminPanelLayout({ children }) {
  const session = await requireAdminPage();
  return (
    <AdminShell user={session.user} logoutAction={logoutAction}>
      {children}
    </AdminShell>
  );
}
