"use client";

import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import { useEffect, useState } from "react";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import type { Project } from "@/lib/db/schema";

const emptyProject = {
  title: "",
  description: "",
  image: "",
  technologies: "",
  github: "",
  live: "",
  sortOrder: 0,
  featured: true,
};

export default function ProjectsAdminPage() {
  const pathname = usePathname();
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [form, setForm] = useState(emptyProject);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [uploading, setUploading] = useState(false);

  const loadProjects = () => {
    fetch("/api/projects", { cache: "no-store" })
      .then((res) => res.json())
      .then(setProjects)
      .catch(() => setMessage("Failed to load projects"));
  };

  useEffect(() => {
    loadProjects();
  }, [pathname]);

  const resetForm = () => {
    setForm(emptyProject);
    setEditingId(null);
  };

  const handleUpload = async (file: File) => {
    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    if (response.ok) {
      setForm((prev) => ({ ...prev, image: data.url }));
      setMessage("Image uploaded.");
    } else {
      setMessage(data.message ?? "Upload failed");
    }

    setUploading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    const payload = {
      ...(editingId ? { id: editingId } : {}),
      title: form.title,
      description: form.description,
      image: form.image,
      technologies: form.technologies.split(",").map((item) => item.trim()).filter(Boolean),
      github: form.github,
      live: form.live,
      sortOrder: Number(form.sortOrder),
      featured: form.featured,
    };

    const response = await fetch("/api/projects", {
      method: editingId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      setMessage(editingId ? "Project updated." : "Project created.");
      resetForm();
      loadProjects();
      router.refresh();
    } else {
      const data = await response.json();
      setMessage(data.message ?? "Save failed");
    }
  };

  const handleEdit = (project: Project) => {
    setEditingId(project.id);
    setForm({
      title: project.title,
      description: project.description ?? "",
      image: project.image ?? "",
      technologies: (project.technologies ?? []).join(", "),
      github: project.github ?? "",
      live: project.live ?? "",
      sortOrder: project.sortOrder,
      featured: project.featured,
    });
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this project?")) return;

    const response = await fetch(`/api/projects?id=${id}`, { method: "DELETE" });
    if (response.ok) {
      loadProjects();
      setMessage("Project deleted.");
      router.refresh();
    }
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        emoji="📁"
        title="Projects"
        description="Add, edit, or remove portfolio projects."
      />

      <form onSubmit={handleSubmit} className="notion-card space-y-4 p-6">
        <h3 className="text-lg font-semibold">{editingId ? "Edit Project" : "New Project"}</h3>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="admin-label">Title</label>
            <input className="admin-input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          </div>
          <div>
            <label className="admin-label">Sort Order</label>
            <input type="number" className="admin-input" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })} />
          </div>
        </div>

        <div>
          <label className="admin-label">Description</label>
          <textarea className="admin-input" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </div>

        <div>
          <label className="admin-label">Technologies (comma separated)</label>
          <input className="admin-input" value={form.technologies} onChange={(e) => setForm({ ...form, technologies: e.target.value })} />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="admin-label">GitHub URL</label>
            <input className="admin-input" value={form.github} onChange={(e) => setForm({ ...form, github: e.target.value })} />
          </div>
          <div>
            <label className="admin-label">Live URL</label>
            <input className="admin-input" value={form.live} onChange={(e) => setForm({ ...form, live: e.target.value })} />
          </div>
        </div>

        <div>
          <label className="admin-label">Image URL</label>
          <input className="admin-input" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="/images/p1.png or uploaded blob URL" />
          <input
            type="file"
            accept="image/*"
            className="mt-2 block w-full text-sm"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleUpload(file);
            }}
          />
          {uploading && <p className="text-sm text-gray-500">Uploading...</p>}
          {form.image && (
            <div className="mt-3">
              <Image src={form.image} alt="Preview" width={240} height={135} className="rounded-md object-cover" />
            </div>
          )}
        </div>

        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} />
          Featured project
        </label>

        {message && <p className="text-sm text-[#2f80ed]">{message}</p>}

        <div className="flex gap-3">
          <button type="submit" className="notion-btn">{editingId ? "Update Project" : "Create Project"}</button>
          {editingId && (
            <button type="button" onClick={resetForm} className="rounded-md border border-gray-300 px-4 py-2 text-sm">
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="space-y-4">
        {projects.map((project) => (
            <div key={project.id} className="notion-card flex flex-col gap-4 p-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="font-semibold text-[#37352f]">{project.title}</h3>
              <p className="text-sm text-gray-600">{project.description}</p>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => handleEdit(project)} className="notion-btn text-sm">Edit</button>
              <button type="button" onClick={() => handleDelete(project.id)} className="rounded-md bg-red-600 px-4 py-2 text-sm text-white">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
