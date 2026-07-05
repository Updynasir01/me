import Link from "next/link";
import { auth } from "@/lib/auth";
import { getPortfolioData } from "@/lib/queries";
import {
  FaBriefcase,
  FaCog,
  FaFolderOpen,
  FaPlus,
  FaRocket,
  FaTools,
} from "react-icons/fa";

export default async function AdminDashboardPage() {
  const session = await auth();
  const { projects, skills, experience } = await getPortfolioData();
  const firstName = session?.user?.name?.split(" ")[0] ?? "Abdinasir";

  const stats = [
    {
      label: "Projects",
      value: projects.length,
      href: "/admin/projects",
      icon: FaFolderOpen,
      color: "from-blue-500 to-cyan-500",
    },
    {
      label: "Skills",
      value: skills.length,
      href: "/admin/skills",
      icon: FaTools,
      color: "from-violet-500 to-purple-500",
    },
    {
      label: "Experience",
      value: experience.length,
      href: "/admin/experience",
      icon: FaBriefcase,
      color: "from-emerald-500 to-teal-500",
    },
  ];

  return (
    <div className="space-y-8">
      <section className="admin-hero-card relative overflow-hidden p-8">
        <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-[#2f80ed]/10 blur-3xl" />
        <div className="relative z-10">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#eaf4fe] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#2f80ed]">
            <FaRocket />
            Admin Studio
          </div>
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Welcome back, <span className="text-[#2f80ed]">{firstName}</span>
          </h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            Your portfolio command center is ready. Update content, publish projects, and keep your site sharp.
          </p>
          <p className="mt-2 text-sm text-slate-500">
            Signed in as <span className="font-medium text-slate-700">{session?.user?.email}</span>
          </p>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link key={stat.label} href={stat.href} className="admin-stat-card group p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                  <p className="mt-2 text-4xl font-bold text-slate-900">{stat.value}</p>
                </div>
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${stat.color} text-white shadow-lg`}
                >
                  <Icon />
                </div>
              </div>
              <p className="mt-4 text-sm font-medium text-[#2f80ed] group-hover:underline">
                Manage {stat.label.toLowerCase()} →
              </p>
            </Link>
          );
        })}
      </section>

      <section className="admin-panel-card p-6">
        <h3 className="text-lg font-semibold text-slate-900">Quick actions</h3>
        <p className="mt-1 text-sm text-slate-500">Jump straight into the work that matters.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/admin/settings" className="admin-action-btn">
            <FaCog />
            Edit settings
          </Link>
          <Link href="/admin/projects" className="admin-action-btn">
            <FaPlus />
            Add project
          </Link>
          <Link href="/" className="admin-action-btn admin-action-btn-primary">
            <FaRocket />
            Preview portfolio
          </Link>
        </div>
      </section>
    </div>
  );
}
