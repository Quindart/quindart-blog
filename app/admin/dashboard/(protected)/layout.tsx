import { cookies } from "next/headers";
import AdminShell from "@/components/admin/AdminShell";
import { requireAdminPage } from "@/lib/auth";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { name, email } = await requireAdminPage();
  return (
    <AdminShell
      user={{ name, email }}
      defaultCollapsed={cookies().get("admin_sidebar")?.value === "collapsed"}
    >
      {children}
    </AdminShell>
  );
}
