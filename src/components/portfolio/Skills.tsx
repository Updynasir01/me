"use client";

import { motion } from "framer-motion";
import { SkillIcon } from "@/lib/icons";
import type { Skill } from "@/lib/db/schema";

const floatVariants = {
  initial: { y: 0 },
  animate: {
    y: [0, -8, 0],
    transition: { duration: 2, repeat: Infinity, ease: "easeInOut" as const },
  },
};

export default function Skills({ skills }: { skills: Skill[] }) {
  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      <svg className="pointer-events-none absolute inset-0 h-full w-full" style={{ zIndex: 0 }} aria-hidden="true">
        <defs>
          <pattern id="skills-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="40" height="40" fill="none" />
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e3e3e3" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#skills-grid)" />
      </svg>

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="mb-10 flex items-center">
          <span className="mr-2 text-2xl">🛠️</span>
          <h2 className="notion-heading mb-0">Skills & Expertise</h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => (
            <motion.div
              key={skill.id}
              initial="initial"
              animate="animate"
              variants={floatVariants}
              className="notion-card p-6"
            >
              <div className={`${skill.color} mb-4 inline-block rounded-lg p-3`}>
                <SkillIcon iconKey={skill.iconKey} />
              </div>
              <h3 className="mb-1 text-lg font-semibold">{skill.name}</h3>
              <span className="notion-accent mb-2 inline-block">{skill.level}</span>
              <p className="mt-1 text-sm text-gray-600">{skill.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
