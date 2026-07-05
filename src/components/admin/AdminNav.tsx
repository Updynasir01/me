"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/settings", label: "Settings" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/skills", label: "Skills" },
  { href: "/admin/experience", label: "Experience" },
];

export default function AdminNav() {
  const pathname = usePathname();

  return (
    <header className="border-b border-[#e3e3e3] bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <div>
          <p className="text-sm text-gray-500">Portfolio Admin</p>
          <h1 className="text-xl font-semibold text-[#37352f]">Abdinasir Isse</h1>
        </div>

        <nav className="flex flex-wrap gap-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              prefetch={false}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                pathname === link.href
                  ? "bg-[#2f80ed] text-white"
                  : "text-[#37352f] hover:bg-[#eaf4fe]"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/" prefetch={false} className="rounded-md px-3 py-2 text-sm font-medium text-[#37352f] hover:bg-[#eaf4fe]">
            View Site
          </Link>
          <button
            type="button"
            onClick={() => signOut({ callbackUrl: "/admin/login" })}
            className="rounded-md px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
          >
            Sign Out
          </button>
        </nav>
      </div>
    </header>
  );
}
