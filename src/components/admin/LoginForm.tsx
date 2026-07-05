"use client";

import { signIn } from "next-auth/react";
import { FaGoogle } from "react-icons/fa";

export default function LoginForm({ hasError }: { hasError?: boolean }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f6f4f1] px-4">
      <div className="notion-card w-full max-w-md p-8">
        <span className="text-3xl">👋</span>
        <h1 className="notion-heading mt-3 text-2xl">Welcome, Abdinasir</h1>
        <p className="mt-2 text-[#6e6e6e]">Sign in to manage your portfolio.</p>

        {hasError && (
          <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
            Access denied. Only the portfolio owner can sign in.
          </p>
        )}

        <button
          type="button"
          onClick={() => signIn("google", { callbackUrl: "/admin" })}
          className="notion-btn mt-6 w-full justify-center"
        >
          <FaGoogle />
          <span className="ml-2">Continue with Google</span>
        </button>
      </div>
    </div>
  );
}
