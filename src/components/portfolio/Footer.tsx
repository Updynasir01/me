"use client";

import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import type { Settings } from "@/lib/db/schema";

export default function Footer({ settings }: { settings: Settings }) {
  const socialLinks = [
    { href: settings.githubUrl, icon: FaGithub },
    { href: settings.linkedinUrl, icon: FaLinkedin },
    { href: settings.twitterUrl, icon: FaTwitter },
  ];

  return (
    <footer className="relative overflow-hidden py-8">
      <svg className="pointer-events-none absolute inset-0 h-full w-full" style={{ zIndex: 0 }} aria-hidden="true">
        <defs>
          <pattern id="footer-circuit" width="100" height="100" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="100" height="100" fill="none" />
            <path d="M 0 50 L 100 50" fill="none" stroke="#2f80ed" strokeWidth="2" />
            <path d="M 50 0 L 50 100" fill="none" stroke="#2f80ed" strokeWidth="2" />
            <circle cx="50" cy="50" r="5" fill="#2f80ed" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#footer-circuit)" />
      </svg>

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="flex flex-col items-center">
          <p className="mb-4 text-center text-gray-400">&quot;{settings.footerQuote}&quot;</p>
          <div className="flex space-x-4">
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
          <p className="mt-4 text-sm text-gray-500">{settings.footerCopyright}</p>
        </div>
      </div>
    </footer>
  );
}
