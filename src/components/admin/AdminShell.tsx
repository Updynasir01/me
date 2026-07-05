"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import AdminSidebar from "@/components/admin/AdminSidebar";

type AdminShellProps = {
  children: React.ReactNode;
  userName?: string | null;
  userEmail?: string | null;
  userImage?: string | null;
};

const pageTitles: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/settings": "Settings",
  "/admin/projects": "Projects",
  "/admin/skills": "Skills",
  "/admin/experience": "Experience",
};

export default function AdminShell({ children, userName, userEmail, userImage }: AdminShellProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const title = pageTitles[pathname] ?? "Admin";

  return (
    <div className="admin-shell flex min-h-screen w-full">
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close menu"
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <div
        className={`fixed inset-y-0 left-0 z-50 w-72 transform transition-transform duration-300 lg:static lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="relative h-full">
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="absolute right-4 top-4 z-10 rounded-lg bg-white/10 p-2 text-white lg:hidden"
          >
            <FaTimes />
          </button>
          <AdminSidebar userName={userName} userEmail={userEmail} userImage={userImage} />
        </div>
      </div>

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/80 px-4 py-4 backdrop-blur-xl sm:px-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="rounded-xl border border-slate-200 p-2.5 text-slate-700 lg:hidden"
              >
                <FaBars />
              </button>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400">Admin Panel</p>
                <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
              </div>
            </div>

            <Link
              href="/"
              prefetch={false}
              className="hidden rounded-xl bg-[#2f80ed] px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-[#2f80ed]/20 transition hover:bg-[#2563c7] sm:inline-flex"
            >
              Preview Portfolio
            </Link>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 sm:py-8">{children}</main>
      </div>
    </div>
  );
}
