import Link from "next/link";
import { auth } from "@/lib/auth";
import { getPortfolioData } from "@/lib/queries";

export default async function AdminDashboardPage() {
  const session = await auth();
  const { projects, skills, experience } = await getPortfolioData();
  const firstName = session?.user?.name?.split(" ")[0] ?? "Abdinasir";

  const stats = [
    { label: "Projects", value: projects.length, href: "/admin/projects", emoji: "📁" },
    { label: "Skills", value: skills.length, href: "/admin/skills", emoji: "🛠️" },
    { label: "Experience", value: experience.length, href: "/admin/experience", emoji: "💼" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="notion-heading mb-2 text-3xl">Hi, {firstName}</h2>
        <p className="text-[#6e6e6e]">Manage your portfolio content from here.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.href} className="notion-card block p-5">
            <div className="flex items-center gap-2">
              <span>{stat.emoji}</span>
              <p className="text-sm text-[#6e6e6e]">{stat.label}</p>
            </div>
            <p className="notion-accent mt-2 text-3xl font-semibold">{stat.value}</p>
          </Link>
        ))}
      </div>

      <div className="notion-card p-5">
        <h3 className="notion-accent text-lg font-semibold">Quick links</h3>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/admin/settings" className="notion-btn text-sm">
            Settings
          </Link>
          <Link href="/admin/projects" className="notion-btn text-sm">
            Projects
          </Link>
          <Link href="/" className="notion-btn text-sm">
            View site
          </Link>
        </div>
      </div>
    </div>
  );
}
