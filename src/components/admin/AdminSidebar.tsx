"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  FaBriefcase,
  FaCog,
  FaExternalLinkAlt,
  FaFolderOpen,
  FaMicrochip,
  FaSignOutAlt,
  FaThLarge,
  FaTools,
} from "react-icons/fa";

const links = [
  { href: "/admin", label: "Dashboard", icon: FaThLarge },
  { href: "/admin/settings", label: "Settings", icon: FaCog },
  { href: "/admin/projects", label: "Projects", icon: FaFolderOpen },
  { href: "/admin/skills", label: "Skills", icon: FaTools },
  { href: "/admin/experience", label: "Experience", icon: FaBriefcase },
];

type AdminSidebarProps = {
  userName?: string | null;
  userEmail?: string | null;
  userImage?: string | null;
};

export default function AdminSidebar({ userName, userEmail, userImage }: AdminSidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="admin-sidebar flex h-full min-h-screen w-72 shrink-0 flex-col">
      <div className="border-b border-white/10 px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2f80ed]/20 text-[#6eb1ff]">
            <FaMicrochip size={22} />
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-400">Portfolio</p>
            <h1 className="text-lg font-semibold text-white">Admin Studio</h1>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-1.5 px-4 py-6">
        <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
          Navigation
        </p>
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;

          return (
            <Link
              key={link.href}
              href={link.href}
              prefetch={false}
              className={`admin-sidebar-link ${isActive ? "admin-sidebar-link-active" : ""}`}
            >
              <Icon className="text-base" />
              <span>{link.label}</span>
              {isActive && <span className="ml-auto h-2 w-2 rounded-full bg-[#6eb1ff]" />}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto border-t border-white/10 p-4">
        <div className="mb-4 rounded-2xl bg-white/5 p-4">
          <div className="flex items-center gap-3">
            {userImage ? (
              <Image
                src={userImage}
                alt={userName ?? "Admin"}
                width={40}
                height={40}
                className="h-10 w-10 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2f80ed] text-sm font-bold text-white">
                AI
              </div>
            )}
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">{userName ?? "Abdinasir Isse"}</p>
              <p className="truncate text-xs text-slate-400">{userEmail}</p>
            </div>
          </div>
        </div>

        <Link href="/" prefetch={false} className="admin-sidebar-link mb-2">
          <FaExternalLinkAlt className="text-sm" />
          <span>View Site</span>
        </Link>

        <button
          type="button"
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
          className="admin-sidebar-link w-full text-red-300 hover:bg-red-500/10 hover:text-red-200"
        >
          <FaSignOutAlt className="text-sm" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
