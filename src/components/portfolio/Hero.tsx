"use client";

import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import type { Settings } from "@/lib/db/schema";

export default function Hero({ settings }: { settings: Settings }) {
  const socialLinks = [
    { href: settings.githubUrl, icon: FaGithub },
    { href: settings.linkedinUrl, icon: FaLinkedin },
    { href: settings.twitterUrl, icon: FaTwitter },
  ];

  return (
    <section id="hero" className="section-padding relative flex min-h-[60vh] items-center justify-center overflow-hidden">
      <svg className="pointer-events-none absolute inset-0 h-full w-full" style={{ zIndex: 0 }} aria-hidden="true">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="40" height="40" fill="none" />
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e3e3e3" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <span className="relative mb-4 inline-block text-2xl">
            👋
            <motion.span
              className="absolute -bottom-2 left-1/2 h-2 w-2 rounded-full bg-[#2f80ed]"
              style={{ x: "-50%" }}
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </span>
          <h1 className="notion-heading mb-6">
            Hi, I&apos;m <span className="notion-accent">{settings.heroName}</span>
          </h1>
          <p className="mb-8 text-xl text-gray-600">
            {settings.heroTitle?.split("|").map((part, index, arr) => (
              <span key={part}>
                {part.trim()}
                {index < arr.length - 1 && <span className="accent-blue"> | </span>}
              </span>
            ))}
          </p>
          <div className="mt-8 flex justify-center space-x-6">
            {socialLinks.map(({ href, icon: Icon }) => (
              <a
                key={href ?? Icon.name}
                href={href ?? "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 transition-colors hover:text-[#2f80ed]"
              >
                <Icon className="text-2xl" />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
