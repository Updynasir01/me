"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import type { Settings } from "@/lib/db/schema";

const TechIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="20" height="20" rx="4" fill="#2f80ed" fillOpacity="0.15" />
    <rect x="10" y="10" width="12" height="12" rx="2" fill="#2f80ed" />
    <rect x="15" y="15" width="2" height="2" rx="1" fill="#fff" />
  </svg>
);

function Toast({
  type,
  message,
  onClose,
}: {
  type: string;
  message: string;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.4 }}
          className="fixed bottom-8 right-8 z-50 flex min-w-[320px] max-w-xs items-center rounded-xl border border-[#2f80ed]/30 bg-white/60 px-5 py-4 shadow-2xl backdrop-blur-lg"
          style={{ boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.18)" }}
          role="alert"
        >
          <span
            className={`absolute left-0 top-0 h-full w-1 rounded-l-xl ${
              type === "success"
                ? "bg-gradient-to-b from-green-400 to-blue-500"
                : "bg-gradient-to-b from-red-400 to-pink-500"
            }`}
          />
          <span className="mr-4 flex-shrink-0">
            <TechIcon />
          </span>
          <div className="flex flex-1 items-center">
            {type === "success" ? (
              <FaCheckCircle className="mr-2 text-xl text-green-500" />
            ) : (
              <FaTimesCircle className="mr-2 text-xl text-red-500" />
            )}
            <span className="text-base font-medium text-gray-900 drop-shadow-sm">{message}</span>
          </div>
          <button type="button" onClick={onClose} className="ml-4 text-lg font-bold text-gray-500 hover:text-gray-800">
            &times;
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Contact({ settings }: { settings: Settings }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ type: "", message: "" });

  useEffect(() => {
    if (!toast.message) return;
    const timer = setTimeout(() => setToast({ type: "", message: "" }), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      setToast({ type: "success", message: "Thank you for reaching out! Your message has been sent." });
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      setToast({
        type: "error",
        message: error instanceof Error ? error.message : "Something went wrong",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <svg className="pointer-events-none absolute inset-0 h-full w-full" style={{ zIndex: 0 }} aria-hidden="true">
        <defs>
          <pattern id="contact-circuit" width="100" height="100" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="100" height="100" fill="none" />
            <path d="M 0 50 L 100 50" fill="none" stroke="#2f80ed" strokeWidth="2" />
            <path d="M 50 0 L 50 100" fill="none" stroke="#2f80ed" strokeWidth="2" />
            <circle cx="50" cy="50" r="5" fill="#2f80ed" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#contact-circuit)" />
      </svg>

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="mb-10 flex items-center">
          <span className="mr-2 text-2xl">📬</span>
          <h2 className="notion-heading mb-0">Get in Touch</h2>
        </div>
        <p className="mb-8 text-center text-gray-400">&quot;{settings.contactSectionQuote}&quot;</p>

        <div className="notion-card p-6 transition-shadow duration-300 hover:shadow-[0_0_24px_0_#2f80ed33]">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="admin-label">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                required
                className="admin-input"
              />
            </div>
            <div>
              <label htmlFor="email" className="admin-label">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
                required
                className="admin-input"
              />
            </div>
            <div>
              <label htmlFor="subject" className="admin-label">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Subject"
                required
                className="admin-input"
              />
            </div>
            <div>
              <label htmlFor="message" className="admin-label">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message"
                required
                rows={4}
                className="admin-input"
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              disabled={loading}
              className="notion-btn px-4 py-2 text-sm"
            >
              {loading ? "Sending..." : "Send Message"}
            </motion.button>
          </form>
        </div>
      </div>

      <Toast type={toast.type} message={toast.message} onClose={() => setToast({ type: "", message: "" })} />
    </section>
  );
}
