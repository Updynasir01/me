"use client";

import type { Experience, Settings } from "@/lib/db/schema";

export default function ExperienceSection({
  experience,
  settings,
}: {
  experience: Experience[];
  settings: Settings;
}) {
  return (
    <section id="experience" className="section-padding relative overflow-hidden">
      <svg className="pointer-events-none absolute inset-0 h-full w-full" style={{ zIndex: 0 }} aria-hidden="true">
        <defs>
          <pattern id="experience-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="40" height="40" fill="none" />
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e3e3e3" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#experience-grid)" />
      </svg>

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="mb-10 flex items-center">
          <span className="mr-2 text-2xl">💼</span>
          <h2 className="notion-heading mb-0">Experience</h2>
        </div>
        <p className="mb-8 text-center text-gray-400">&quot;{settings.experienceSectionQuote}&quot;</p>

        <div className="space-y-8">
          {experience.map((item, index) => (
            <div key={item.id} className="flex items-start">
              <div className="relative flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-[#eaf4fe] text-lg font-bold text-[#23272e]">
                <span className="absolute inset-0 animate-ping rounded-full bg-[#eaf4fe] opacity-50" />
                {index + 1}
              </div>
              <div className="ml-4 flex-1">
                <h3 className="notion-accent text-lg font-semibold">{item.title}</h3>
                {(item.company || item.period) && (
                  <p className="text-sm text-gray-500">
                    {item.company}
                    {item.company && item.period ? " · " : ""}
                    {item.period}
                  </p>
                )}
                <ul className="mt-2 list-disc space-y-1 pl-5 text-gray-600">
                  {(item.description ?? []).map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
