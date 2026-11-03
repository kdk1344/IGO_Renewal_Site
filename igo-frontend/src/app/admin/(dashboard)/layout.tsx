import AdminShell from "@/components/admin/layout/AdminShell";
import { Suspense } from "react";

export default function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminShell>
      <Suspense fallback={null}>{children}</Suspense>
    </AdminShell>
  );
}
