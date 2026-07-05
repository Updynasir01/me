import { redirect } from "next/navigation";
import LoginForm from "@/components/admin/LoginForm";
import { auth } from "@/lib/auth";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const session = await auth();
  const params = await searchParams;

  if (session) {
    redirect("/admin");
  }

  return <LoginForm hasError={!!params.error} />;
}
