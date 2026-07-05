import { auth, signIn } from "@/lib/auth";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const session = await auth();
  const params = await searchParams;

  if (session) {
    return null;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f6f4f1] px-4">
      <div className="notion-card w-full max-w-md p-8">
        <h1 className="notion-heading text-2xl">Admin Login</h1>
        <p className="mb-6 text-gray-600">Sign in with your Google account to manage your portfolio.</p>

        {params.error && (
          <p className="mb-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-600">
            Access denied. Only the portfolio owner can sign in.
          </p>
        )}

        <form
          action={async () => {
            "use server";
            await signIn("google", { redirectTo: "/admin" });
          }}
        >
          <button type="submit" className="notion-btn w-full justify-center">
            Continue with Google
          </button>
        </form>
      </div>
    </div>
  );
}
