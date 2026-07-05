"use client";

import { signIn } from "next-auth/react";
import { FaGoogle, FaMicrochip } from "react-icons/fa";

export default function LoginForm({ hasError }: { hasError?: boolean }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f6f4f1] px-4">
      <div className="admin-login-card w-full max-w-md p-8 sm:p-10">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eaf4fe] text-[#2f80ed]">
            <FaMicrochip size={22} />
          </div>
          <div>
            <p className="text-sm font-medium text-[#2f80ed]">Welcome, Abdinasir</p>
            <h1 className="text-xl font-bold text-slate-900">Admin Login</h1>
          </div>
        </div>

        <p className="mb-6 text-sm text-slate-600">
          Sign in with Google to manage your portfolio.
        </p>

        {hasError && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            Access denied. Only the portfolio owner can sign in.
          </div>
        )}

        <button
          type="button"
          onClick={() => signIn("google", { callbackUrl: "/admin" })}
          className="admin-google-btn w-full"
        >
          <FaGoogle />
          <span>Continue with Google</span>
        </button>
      </div>
    </div>
  );
}
