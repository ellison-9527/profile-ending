"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "#hero", label: "首页" },
  { href: "#about", label: "关于" },
  { href: "#skills", label: "领域" },
  { href: "#experience", label: "经历" },
  { href: "#projects", label: "作品" },
  { href: "#contact", label: "联系" },
];

export default function Navigation() {
  const [activeSection, setActiveSection] = useState("hero");
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map((link) => link.href.slice(1));
      for (const section of [...sections].reverse()) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileOpen(false);
    const el = document.getElementById(href.slice(1));
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Desktop top bar nav */}
      <header
        className="fixed top-0 left-0 right-0 z-50 hidden md:block"
        style={{
          background: "rgba(255,255,255,0.88)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(148,163,184,0.1)",
        }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="font-display text-xl font-light text-[#0f172a]">
                梁中园
              </div>
            </motion.div>

            {/* Nav links */}
            <nav className="flex items-center gap-1">
              {navLinks.map((link, i) => {
                const sectionId = link.href.slice(1);
                const isActive = activeSection === sectionId;
                return (
                  <motion.button
                    key={link.href}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.05 * i + 0.1 }}
                    onClick={() => handleNavClick(link.href)}
                    className={`nav-link text-[13px] ${isActive ? "active" : ""}`}
                  >
                    {link.label}
                  </motion.button>
                );
              })}
            </nav>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <button
                onClick={() => handleNavClick("#contact")}
                className="btn-primary text-xs px-5 py-2.5"
              >
                联系我
              </button>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Mobile top bar */}
      <div
        className="fixed top-0 left-0 right-0 z-50 md:hidden"
        style={{
          background: "rgba(255,255,255,0.92)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(148,163,184,0.1)",
        }}
      >
        <div className="flex items-center justify-between px-5 py-4">
          <div className="font-display text-xl font-light text-[#0f172a]">
            梁中园
          </div>
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="p-1 text-[#475569] hover:text-[#0f172a] transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] md:hidden flex flex-col items-center justify-center gap-1"
            style={{ background: "rgba(255,255,255,0.98)", backdropFilter: "blur(16px)" }}
          >
            <button
              className="absolute top-5 right-5 text-[#64748b] hover:text-[#0f172a] transition-colors"
              onClick={() => setIsMobileOpen(false)}
              aria-label="Close menu"
            >
              <X size={24} />
            </button>

            {navLinks.map((link, i) => (
              <motion.button
                key={link.href}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => handleNavClick(link.href)}
                className="py-3 px-8 text-3xl font-display font-light text-[#0f172a] hover:text-[#2563eb] transition-colors tracking-wide"
              >
                {link.label}
              </motion.button>
            ))}

            <motion.button
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.06 + 0.1 }}
              onClick={() => handleNavClick("#contact")}
              className="btn-primary mt-8 text-sm"
            >
              联系我
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
