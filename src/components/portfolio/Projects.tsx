"use client";

import Image from "next/image";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import type { Project, Settings } from "@/lib/db/schema";

export default function Projects({
  projects,
  settings,
}: {
  projects: Project[];
  settings: Settings;
}) {
  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      <svg className="pointer-events-none absolute inset-0 h-full w-full" style={{ zIndex: 0 }} aria-hidden="true">
        <defs>
          <pattern id="projects-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="40" height="40" fill="none" />
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e3e3e3" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#projects-grid)" />
      </svg>

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="mb-10 flex items-center">
          <span className="mr-2 text-2xl">📁</span>
          <h2 className="notion-heading mb-0">Featured Projects</h2>
        </div>
        <p className="mb-8 text-center text-gray-400">&quot;{settings.projectsSectionQuote}&quot;</p>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.id}
              className="notion-card flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-[0_0_24px_0_#2f80ed33]"
            >
              <div className="aspect-video overflow-hidden">
                <Image
                  src={project.image ?? "/images/p1.png"}
                  alt={project.title}
                  width={800}
                  height={450}
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="notion-accent mb-2 text-lg font-semibold">{project.title}</h3>
                <p className="mb-4 text-gray-600">{project.description}</p>
                <div className="mb-4 flex flex-wrap gap-2">
                  {(project.technologies ?? []).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-[#eaf4fe] px-3 py-1 text-xs font-medium text-[#23272e]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-auto flex gap-4">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="notion-btn px-4 py-2 text-sm"
                    >
                      <FaGithub className="mr-1 inline-block" /> Code
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="notion-btn px-4 py-2 text-sm"
                    >
                      <FaExternalLinkAlt className="mr-1 inline-block" /> Live
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
