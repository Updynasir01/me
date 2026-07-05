import { redirect } from "next/navigation";
import AdminShell from "@/components/admin/AdminShell";
import { auth } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();

  if (!session?.user) {
    redirect("/admin/login");
  }

  return (
    <AdminShell userEmail={session.user.email}>{children}</AdminShell>
  );
}
