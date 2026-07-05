"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import type { Experience } from "@/lib/db/schema";

const emptyExperience = {
  title: "",
  company: "",
  period: "",
  description: "",
  sortOrder: 0,
};

export default function ExperienceAdminPage() {
  const pathname = usePathname();
  const router = useRouter();
  const [items, setItems] = useState<Experience[]>([]);
  const [form, setForm] = useState(emptyExperience);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [message, setMessage] = useState("");

  const loadExperience = () => {
    fetch("/api/experience", { cache: "no-store" })
      .then((res) => res.json())
      .then(setItems)
      .catch(() => setMessage("Failed to load experience"));
  };

  useEffect(() => {
    loadExperience();
  }, [pathname]);

  const resetForm = () => {
    setForm(emptyExperience);
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    const payload = {
      ...(editingId ? { id: editingId } : {}),
      title: form.title,
      company: form.company,
      period: form.period,
      description: form.description.split("\n").map((line) => line.trim()).filter(Boolean),
      sortOrder: Number(form.sortOrder),
    };

    const response = await fetch("/api/experience", {
      method: editingId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      setMessage(editingId ? "Experience updated." : "Experience created.");
      resetForm();
      loadExperience();
      router.refresh();
    } else {
      const data = await response.json();
      setMessage(data.message ?? "Save failed");
    }
  };

  const handleEdit = (item: Experience) => {
    setEditingId(item.id);
    setForm({
      title: item.title,
      company: item.company ?? "",
      period: item.period ?? "",
      description: (item.description ?? []).join("\n"),
      sortOrder: item.sortOrder,
    });
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this experience entry?")) return;
    const response = await fetch(`/api/experience?id=${id}`, { method: "DELETE" });
    if (response.ok) {
      loadExperience();
      setMessage("Experience deleted.");
      router.refresh();
    }
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        emoji="💼"
        title="Experience"
        description="Manage your work experience timeline."
      />

      <form onSubmit={handleSubmit} className="notion-card space-y-4 p-6">
        <h3 className="text-lg font-semibold">{editingId ? "Edit Experience" : "New Experience"}</h3>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="admin-label">Title</label>
            <input className="admin-input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          </div>
          <div>
            <label className="admin-label">Company</label>
            <input className="admin-input" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="admin-label">Period</label>
            <input className="admin-input" value={form.period} onChange={(e) => setForm({ ...form, period: e.target.value })} placeholder="2022 - Present" />
          </div>
          <div>
            <label className="admin-label">Sort Order</label>
            <input type="number" className="admin-input" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })} />
          </div>
        </div>

        <div>
          <label className="admin-label">Bullet Points (one per line)</label>
          <textarea className="admin-input" rows={5} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </div>

        {message && <p className="text-sm text-[#2f80ed]">{message}</p>}

        <div className="flex gap-3">
          <button type="submit" className="notion-btn">{editingId ? "Update Experience" : "Create Experience"}</button>
          {editingId && (
            <button type="button" onClick={resetForm} className="rounded-md border border-gray-300 px-4 py-2 text-sm">
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.id} className="notion-card flex flex-col gap-4 p-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="font-semibold text-[#37352f]">{item.title}</h3>
              <p className="text-sm text-gray-600">
                {item.company}
                {item.company && item.period ? " · " : ""}
                {item.period}
              </p>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => handleEdit(item)} className="notion-btn text-sm">Edit</button>
              <button type="button" onClick={() => handleDelete(item.id)} className="rounded-md bg-red-600 px-4 py-2 text-sm text-white">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
