import Link from "next/link";
import { auth } from "@/lib/auth";
import { getPortfolioData } from "@/lib/queries";

export default async function AdminDashboardPage() {
  const session = await auth();
  const { projects, skills, experience } = await getPortfolioData();

  return (
    <div className="space-y-6">
      <div className="notion-card p-6">
        <h2 className="text-2xl font-semibold text-[#37352f]">Welcome back</h2>
        <p className="mt-2 text-gray-600">
          Signed in as <span className="font-medium">{session?.user?.email}</span>
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="notion-card p-6">
          <p className="text-sm text-gray-500">Projects</p>
          <p className="text-3xl font-bold text-[#37352f]">{projects.length}</p>
          <Link href="/admin/projects" className="mt-3 inline-block text-sm text-[#2f80ed] hover:underline">
            Manage projects
          </Link>
        </div>
        <div className="notion-card p-6">
          <p className="text-sm text-gray-500">Skills</p>
          <p className="text-3xl font-bold text-[#37352f]">{skills.length}</p>
          <Link href="/admin/skills" className="mt-3 inline-block text-sm text-[#2f80ed] hover:underline">
            Manage skills
          </Link>
        </div>
        <div className="notion-card p-6">
          <p className="text-sm text-gray-500">Experience</p>
          <p className="text-3xl font-bold text-[#37352f]">{experience.length}</p>
          <Link href="/admin/experience" className="mt-3 inline-block text-sm text-[#2f80ed] hover:underline">
            Manage experience
          </Link>
        </div>
      </div>

      <div className="notion-card p-6">
        <h3 className="text-lg font-semibold text-[#37352f]">Quick actions</h3>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/admin/settings" className="notion-btn text-sm">
            Edit site settings
          </Link>
          <Link href="/admin/projects" className="notion-btn text-sm">
            Add new project
          </Link>
          <Link href="/" className="notion-btn text-sm">
            Preview portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}
