"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

const links = [
  { href: "/admin", label: "Dashboard", emoji: "🏠" },
  { href: "/admin/settings", label: "Settings", emoji: "⚙️" },
  { href: "/admin/projects", label: "Projects", emoji: "📁" },
  { href: "/admin/skills", label: "Skills", emoji: "🛠️" },
  { href: "/admin/experience", label: "Experience", emoji: "💼" },
];

type AdminSidebarProps = {
  userEmail?: string | null;
};

export default function AdminSidebar({ userEmail }: AdminSidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="admin-sidebar flex h-full min-h-screen w-60 shrink-0 flex-col">
      <div className="px-4 py-5">
        <div className="flex items-center gap-2">
          <span className="text-xl">👨‍💻</span>
          <div className="min-w-0">
            <h1 className="truncate text-sm font-semibold text-[#37352f]">Abdinasir Isse</h1>
            <p className="truncate text-xs text-[#6e6e6e]">{userEmail}</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-0.5 px-2">
        {links.map((link) => {
          const isActive = pathname === link.href;

          return (
            <Link
              key={link.href}
              href={link.href}
              prefetch={false}
              className={`admin-sidebar-link ${isActive ? "admin-sidebar-link-active" : ""}`}
            >
              <span className="text-base leading-none">{link.emoji}</span>
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="space-y-0.5 border-t border-[#eeeeec] px-2 py-3">
        <Link href="/" prefetch={false} className="admin-sidebar-link">
          <span className="text-base leading-none">🌐</span>
          <span>View Site</span>
        </Link>
        <button
          type="button"
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
          className="admin-sidebar-link w-full text-left text-[#6e6e6e]"
        >
          <span className="text-base leading-none">↩️</span>
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
