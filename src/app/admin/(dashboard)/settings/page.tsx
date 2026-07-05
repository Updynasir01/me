"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import type { Settings } from "@/lib/db/schema";

const fields: { key: keyof Settings; label: string; rows?: number }[] = [
  { key: "heroName", label: "Hero Name" },
  { key: "heroTitle", label: "Hero Title" },
  { key: "aboutTerminalLine1", label: "About Terminal Line 1" },
  { key: "aboutTerminalLine2", label: "About Terminal Line 2" },
  { key: "aboutParagraph1", label: "About Paragraph 1", rows: 3 },
  { key: "aboutParagraph2", label: "About Paragraph 2", rows: 3 },
  { key: "aboutParagraph3", label: "About Paragraph 3", rows: 3 },
  { key: "aboutImage", label: "About Image URL" },
  { key: "educationTitle", label: "Education Title" },
  { key: "educationContent", label: "Education Content", rows: 4 },
  { key: "experienceSummaryTitle", label: "Experience Summary Title" },
  { key: "experienceSummaryContent", label: "Experience Summary Content", rows: 4 },
  { key: "interestsTitle", label: "Interests Title" },
  { key: "interestsContent", label: "Interests Content", rows: 4 },
  { key: "githubUrl", label: "GitHub URL" },
  { key: "linkedinUrl", label: "LinkedIn URL" },
  { key: "twitterUrl", label: "Twitter URL" },
  { key: "footerQuote", label: "Footer Quote" },
  { key: "footerCopyright", label: "Footer Copyright" },
  { key: "siteTitle", label: "Site Title" },
  { key: "siteDescription", label: "Site Description", rows: 3 },
  { key: "contactSectionQuote", label: "Contact Section Quote" },
  { key: "projectsSectionQuote", label: "Projects Section Quote" },
  { key: "experienceSectionQuote", label: "Experience Section Quote" },
];

export default function SettingsAdminPage() {
  const pathname = usePathname();
  const router = useRouter();
  const [settings, setSettings] = useState<Settings | null>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/settings", { cache: "no-store" })
      .then((res) => res.json())
      .then(setSettings)
      .catch(() => setMessage("Failed to load settings"));
  }, [pathname]);

  const handleChange = (key: keyof Settings, value: string) => {
    if (!settings) return;
    setSettings({ ...settings, [key]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;

    setLoading(true);
    setMessage("");

    const { id, ...payload } = settings;
    const response = await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      const updated = await response.json();
      setSettings(updated);
      setMessage("Settings saved successfully.");
      router.refresh();
    } else {
      setMessage("Failed to save settings.");
    }

    setLoading(false);
  };

  if (!settings) {
    return <p className="text-gray-600">Loading settings...</p>;
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        emoji="⚙️"
        title="Site Settings"
        description="Update hero, about, social links, and section quotes."
      />

      <form onSubmit={handleSubmit} className="notion-card space-y-4 p-6">
        {fields.map((field) => (
          <div key={field.key}>
            <label className="admin-label">{field.label}</label>
            {field.rows ? (
              <textarea
                className="admin-input"
                rows={field.rows}
                value={(settings[field.key] as string | null) ?? ""}
                onChange={(e) => handleChange(field.key, e.target.value)}
              />
            ) : (
              <input
                className="admin-input"
                value={(settings[field.key] as string | null) ?? ""}
                onChange={(e) => handleChange(field.key, e.target.value)}
              />
            )}
          </div>
        ))}

        {message && <p className="text-sm text-[#2f80ed]">{message}</p>}

        <button type="submit" disabled={loading} className="notion-btn">
          {loading ? "Saving..." : "Save Settings"}
        </button>
      </form>
    </div>
  );
}
