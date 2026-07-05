"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaBars, FaMicrochip, FaTimes } from "react-icons/fa";

const navLinks = [
  { name: "Home", to: "hero" },
  { name: "About", to: "about" },
  { name: "Skills", to: "skills" },
  { name: "Projects", to: "projects" },
  { name: "Experience", to: "experience" },
  { name: "Contact", to: "contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setIsOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed z-50 w-full transition-all duration-300 ${
        scrolled ? "bg-black/40 shadow-lg backdrop-blur-sm" : "bg-transparent"
      }`}
      style={{ fontFamily: "JetBrains Mono, monospace" }}
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => scrollTo("hero")}
            className="flex items-center gap-2 text-2xl font-bold text-[#2f80ed]"
          >
            <FaMicrochip className="animate-pulse text-[#2f80ed]" size={28} />
            <span style={{ fontFamily: "JetBrains Mono, monospace" }}>AI</span>
          </motion.button>

          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  type="button"
                  onClick={() => scrollTo(link.to)}
                  className="group relative cursor-pointer font-mono text-[#37352f] transition-colors hover:text-[#2f80ed]"
                >
                  <span>{link.name}</span>
                  <span className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 rounded-full bg-[#2f80ed] blur-sm transition-transform duration-300 group-hover:scale-x-100" />
                </button>
              ))}
            </div>
          </div>

          <div className="md:hidden">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-[#2f80ed] focus:outline-none"
            >
              {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#18181b]/95 backdrop-blur-sm md:hidden"
        >
          <div className="space-y-1 px-2 pb-3 pt-2">
            {navLinks.map((link) => (
              <button
                key={link.name}
                type="button"
                onClick={() => scrollTo(link.to)}
                className="block w-full cursor-pointer px-3 py-2 text-left font-mono text-gray-100 transition-colors hover:text-[#2f80ed]"
              >
                {link.name}
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
