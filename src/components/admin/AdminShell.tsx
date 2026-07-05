"use client";

import { useState } from "react";
import AdminSidebar from "@/components/admin/AdminSidebar";

type AdminShellProps = {
  children: React.ReactNode;
  userEmail?: string | null;
};

export default function AdminShell({ children, userEmail }: AdminShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="admin-layout flex min-h-screen w-full">
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close menu"
          className="fixed inset-0 z-40 bg-black/20 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <div
        className={`fixed inset-y-0 left-0 z-50 w-60 transform transition-transform lg:static lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <AdminSidebar userEmail={userEmail} />
      </div>

      <div className="min-w-0 flex-1 bg-white">
        <div className="flex items-center border-b border-[#eeeeec] px-4 py-3 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="notion-btn px-3 py-1.5 text-sm"
          >
            Menu
          </button>
        </div>
        <main className="mx-auto max-w-4xl px-6 py-8 sm:px-10 sm:py-10">{children}</main>
      </div>
    </div>
  );
}
