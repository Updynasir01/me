"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import { iconOptions } from "@/lib/icons";
import type { Skill } from "@/lib/db/schema";

const colorOptions = [
  "bg-accent-blue",
  "bg-accent-green",
  "bg-accent-purple",
  "bg-accent-yellow",
  "bg-accent-pink",
];

const emptySkill = {
  name: "",
  iconKey: "react",
  level: "Advanced",
  description: "",
  color: "bg-accent-blue",
  sortOrder: 0,
};

export default function SkillsAdminPage() {
  const pathname = usePathname();
  const router = useRouter();
  const [skills, setSkills] = useState<Skill[]>([]);
  const [form, setForm] = useState(emptySkill);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [message, setMessage] = useState("");

  const loadSkills = () => {
    fetch("/api/skills", { cache: "no-store" })
      .then((res) => res.json())
      .then(setSkills)
      .catch(() => setMessage("Failed to load skills"));
  };

  useEffect(() => {
    loadSkills();
  }, [pathname]);

  const resetForm = () => {
    setForm(emptySkill);
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    const payload = {
      ...(editingId ? { id: editingId } : {}),
      ...form,
      sortOrder: Number(form.sortOrder),
    };

    const response = await fetch("/api/skills", {
      method: editingId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      setMessage(editingId ? "Skill updated." : "Skill created.");
      resetForm();
      loadSkills();
      router.refresh();
    } else {
      const data = await response.json();
      setMessage(data.message ?? "Save failed");
    }
  };

  const handleEdit = (skill: Skill) => {
    setEditingId(skill.id);
    setForm({
      name: skill.name,
      iconKey: skill.iconKey,
      level: skill.level ?? "",
      description: skill.description ?? "",
      color: skill.color ?? "bg-accent-blue",
      sortOrder: skill.sortOrder,
    });
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this skill?")) return;
    const response = await fetch(`/api/skills?id=${id}`, { method: "DELETE" });
    if (response.ok) {
      loadSkills();
      setMessage("Skill deleted.");
      router.refresh();
    }
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        emoji="🛠️"
        title="Skills"
        description="Manage your skills and expertise cards."
      />

      <form onSubmit={handleSubmit} className="notion-card space-y-4 p-6">
        <h3 className="text-lg font-semibold">{editingId ? "Edit Skill" : "New Skill"}</h3>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="admin-label">Name</label>
            <input className="admin-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </div>
          <div>
            <label className="admin-label">Level</label>
            <input className="admin-input" value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })} />
          </div>
        </div>

        <div>
          <label className="admin-label">Description</label>
          <textarea className="admin-input" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label className="admin-label">Icon</label>
            <select className="admin-input" value={form.iconKey} onChange={(e) => setForm({ ...form, iconKey: e.target.value })}>
              {iconOptions.map((option) => (
                <option key={option.key} value={option.key}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="admin-label">Color</label>
            <select className="admin-input" value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })}>
              {colorOptions.map((color) => (
                <option key={color} value={color}>
                  {color}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="admin-label">Sort Order</label>
            <input type="number" className="admin-input" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })} />
          </div>
        </div>

        {message && <p className="text-sm text-[#2f80ed]">{message}</p>}

        <div className="flex gap-3">
          <button type="submit" className="notion-btn">{editingId ? "Update Skill" : "Create Skill"}</button>
          {editingId && (
            <button type="button" onClick={resetForm} className="rounded-md border border-gray-300 px-4 py-2 text-sm">
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="space-y-4">
        {skills.map((skill) => (
          <div key={skill.id} className="notion-card flex flex-col gap-4 p-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="font-semibold text-[#37352f]">{skill.name}</h3>
              <p className="text-sm text-gray-600">{skill.level}</p>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => handleEdit(skill)} className="notion-btn text-sm">Edit</button>
              <button type="button" onClick={() => handleDelete(skill.id)} className="rounded-md bg-red-600 px-4 py-2 text-sm text-white">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
