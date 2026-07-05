"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Settings } from "@/lib/db/schema";

function MultilineText({ text }: { text: string | null }) {
  if (!text) return null;

  return (
    <>
      {text.split("\n").map((line, index) => (
        <span key={`${line}-${index}`}>
          {line}
          {index < text.split("\n").length - 1 && <br />}
        </span>
      ))}
    </>
  );
}

export default function About({ settings }: { settings: Settings }) {
  return (
    <section id="about" className="section-padding">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 flex items-center">
          <span className="mr-2 text-2xl">👨‍💻</span>
          <h2 className="notion-heading mb-0">About Me</h2>
        </div>

        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="mb-4 rounded-lg border border-[#37352f] bg-[#23272e] p-5 font-mono text-[#e3e3e3] shadow-sm">
              <span className="text-[#2f80ed]">$</span> whoami
              <br />
              <span className="pl-4">{settings.aboutTerminalLine1}</span>
              <br />
              <span className="pl-4">{settings.aboutTerminalLine2}</span>
            </div>
            <p className="text-gray-600">{settings.aboutParagraph1}</p>
            <p className="text-gray-600">{settings.aboutParagraph2}</p>
            <p className="text-gray-600">{settings.aboutParagraph3}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative flex items-center justify-center"
          >
            <div className="relative">
              <svg width="180" height="180" viewBox="0 0 180 180" className="absolute -left-4 -top-4 z-0">
                <rect x="4" y="4" width="172" height="172" rx="32" fill="none" stroke="#2f80ed" strokeWidth="2.5" strokeDasharray="8 6" />
              </svg>
              <div className="notion-card relative z-10 p-4">
                <Image
                  src={settings.aboutImage ?? "/images/ai.png"}
                  alt={settings.heroName ?? "Profile"}
                  width={160}
                  height={160}
                  className="mx-auto h-40 w-40 rounded-lg object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3"
        >
          <div className="notion-card p-6">
            <h3 className="notion-accent mb-2 text-lg font-semibold">{settings.educationTitle}</h3>
            <p className="text-gray-600">
              <MultilineText text={settings.educationContent} />
            </p>
          </div>
          <div className="notion-card p-6">
            <h3 className="notion-accent mb-2 text-lg font-semibold">{settings.experienceSummaryTitle}</h3>
            <p className="text-gray-600">
              <MultilineText text={settings.experienceSummaryContent} />
            </p>
          </div>
          <div className="notion-card p-6">
            <h3 className="notion-accent mb-2 text-lg font-semibold">{settings.interestsTitle}</h3>
            <p className="text-gray-600">
              <MultilineText text={settings.interestsContent} />
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
