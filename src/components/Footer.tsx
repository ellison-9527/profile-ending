"use client";

import { motion } from "framer-motion";
import { Mail, ArrowRight } from "lucide-react";
import { resumeData } from "@/data/resume";

export default function Footer() {
  const year = new Date().getFullYear();

  const handleContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative" style={{ background: "#ffffff" }}>
      {/* ── CTA Banner ─────────────────────────── */}
      <div className="max-w-5xl mx-auto px-6 pt-20 pb-0">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl overflow-hidden px-10 py-14 text-center"
          style={{
            background: "linear-gradient(135deg, #2563eb 0%, #4f46e5 50%, #7c3aed 100%)",
            boxShadow: "0 20px 60px rgba(37,99,235,0.25)",
          }}
        >
          {/* Decorative orb */}
          <div
            className="absolute -top-20 -right-20 w-72 h-72 rounded-full pointer-events-none"
            style={{ background: "rgba(255,255,255,0.08)", filter: "blur(40px)" }}
          />
          <div
            className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full pointer-events-none"
            style={{ background: "rgba(124,58,237,0.3)", filter: "blur(40px)" }}
          />

          <div className="relative">
            <h2
              className="font-display font-light text-white text-3xl md:text-4xl mb-4 leading-snug"
              style={{ letterSpacing: "-0.01em" }}
            >
              让我们一起创造未来
            </h2>
            <p
              className="text-white/70 text-sm mb-9 max-w-md mx-auto leading-relaxed"
            >
              如果你对视觉算法或创新项目感兴趣，欢迎与我交流，期待与你共同探索技术的更多可能性。
            </p>
            <motion.button
              onClick={handleContact}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-blue-600 bg-white transition-all duration-200 hover:bg-blue-50 hover:shadow-lg hover:-translate-y-0.5"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              立即联系
              <ArrowRight size={16} />
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* ── Footer base ────────────────────────── */}
      <div
        className="mt-0 pt-10 pb-8"
        style={{ borderTop: "1px solid rgba(148,163,184,0.12)" }}
      >
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Name */}
            <div className="text-center md:text-left">
              <div className="font-display text-lg font-light text-[#0f172a]">
                {resumeData.personalInfo.name}
              </div>
              <div className="text-[11px] mt-0.5" style={{ color: "#94a3b8" }}>
                {resumeData.personalInfo.title}
              </div>
            </div>

            {/* Social */}
            <div className="flex items-center gap-5">
              <a
                href={`mailto:${resumeData.personalInfo.email}`}
                className="flex items-center gap-1.5 text-xs transition-colors"
                style={{ color: "#94a3b8" }}
              >
                <Mail size={14} />
                <span>邮箱</span>
              </a>
              <a
                href="https://gitee.com/ellison_lzy"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs transition-colors"
                style={{ color: "#94a3b8" }}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .315.216.69.825.572C20.565 21.795 24 17.298 24 12c0-6.627-5.373-12-12-12z"/>
                </svg>
                <span>Gitee</span>
              </a>
            </div>

            {/* Copyright */}
            <p className="text-[11px]" style={{ color: "#cbd5e1" }}>
              &copy; {year} {resumeData.personalInfo.name}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
