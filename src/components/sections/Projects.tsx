"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink, ChevronDown } from "lucide-react";
import { resumeData } from "@/data/resume";

type Filter = "全部" | "工业视觉" | "AI开发";

const FILTER_OPTIONS: Filter[] = ["全部", "工业视觉", "AI开发"];

const FILTER_MAP: Record<Filter, string[]> = {
  "全部": [],
  "工业视觉": ["堆叠机", "屏幕检测"],
  "AI开发": ["AI助手", "自动驾驶", "智能分拣"],
};

const STAT_ITEMS = [
  { value: "5", label: "总项目数", color: "#2563eb" },
  { value: "3", label: "AI / CV 项目", color: "#7c3aed" },
  { value: "10+", label: "技术栈", color: "#0891b2" },
  { value: "2+", label: "年深度学习经验", color: "#d97706" },
];

interface ProjectData {
  name: string;
  duration: string;
  primaryTag?: string;
  techStack: string[];
  description: string;
  link?: string;
  highlights: string[];
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<Filter>("全部");
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const filtered = resumeData.projects.filter((p: ProjectData) => {
    if (activeFilter === "全部") return true;
    return FILTER_MAP[activeFilter].some((kw) => p.name.includes(kw));
  });

  return (
    <section id="projects" className="relative" style={{ background: "#ffffff" }}>
      <div className="section-container">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
        >
          <div className="eyebrow mb-3">作品集</div>
          <h2 className="section-heading mb-4">精选项目</h2>
          <div className="divider" />
        </motion.div>

        {/* Stats row */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10"
        >
          {STAT_ITEMS.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center gap-3 p-4 rounded-xl bg-white border border-slate-100"
              style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}
            >
              <div
                className="w-2 h-2 rounded-full shrink-0"
                style={{ background: stat.color }}
              />
              <div>
                <div
                  className="font-display font-semibold text-2xl leading-none"
                  style={{ color: "#0f172a" }}
                >
                  {stat.value}
                </div>
                <div className="text-[11px] mt-0.5" style={{ color: "#94a3b8" }}>
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Filter pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {FILTER_OPTIONS.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className="px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200"
              style={
                activeFilter === f
                  ? {
                      background: "#2563eb",
                      color: "#ffffff",
                      boxShadow: "0 4px 12px rgba(37,99,235,0.2)",
                    }
                  : {
                      background: "#ffffff",
                      color: "#64748b",
                      border: "1px solid rgba(148,163,184,0.3)",
                    }
              }
            >
              {f}
            </button>
          ))}
        </div>

        {/* Project grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((project: ProjectData, idx: number) => {
            const primaryTag = project.primaryTag || project.techStack[0];

            return (
              <motion.div
                key={project.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {/* Card */}
                <div
                  className="group relative bg-white rounded-2xl border border-slate-100 p-7 transition-all duration-300 ease-out overflow-visible cursor-pointer"
                  style={{
                    boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
                    willChange: "transform, box-shadow",
                  }}
                >
                  {/* Hover shadow / glow layer */}
                  <div
                    className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 pointer-events-none group-hover:opacity-100"
                    style={{
                      background: "linear-gradient(135deg, rgba(37,99,235,0.02), rgba(124,58,237,0.02))",
                      boxShadow: "0 12px 40px rgba(37,99,235,0.08)",
                    }}
                  />

                  <div className="relative z-10">
                    {/* Top row: tag + external link */}
                    <div className="flex items-start justify-between mb-5">
                      <span
                        className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-semibold"
                        style={{
                          background: "#eff6ff",
                          color: "#2563eb",
                          letterSpacing: "0.04em",
                        }}
                      >
                        {primaryTag}
                      </span>
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-300 hover:text-blue-600 transition-colors duration-200"
                          onClick={(e) => e.stopPropagation()}
                          aria-label="查看项目"
                        >
                          <motion.div
                            whileHover={{ x: 2, y: -2 }}
                            transition={{ duration: 0.2 }}
                          >
                            <ExternalLink size={16} />
                          </motion.div>
                        </a>
                      )}
                    </div>

                    {/* Project name */}
                    <h3
                      className="text-base font-semibold mb-1 leading-snug"
                      style={{ color: "#0f172a" }}
                    >
                      {project.name}
                    </h3>

                    {/* Year */}
                    <p className="text-[11px] mb-4" style={{ color: "#cbd5e1" }}>
                      {project.duration}
                    </p>

                    {/* Divider */}
                    <div
                      className="h-px mb-4"
                      style={{ background: "rgba(148,163,184,0.15)" }}
                    />

                    {/* Description */}
                    <p className="text-sm leading-relaxed mb-5" style={{ color: "#64748b" }}>
                      {project.description}
                    </p>

                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-1.5 mb-0">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 text-[10px] rounded-md"
                          style={{
                            background: "#f8fafc",
                            color: "#475569",
                            border: "1px solid rgba(148,163,184,0.15)",
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* ── Hover-to-expand highlights zone ─────── */}
                    <div
                      className="highlights-zone"
                      style={{
                        maxHeight: "0",
                        opacity: 0,
                        overflow: "hidden",
                        transition: "max-height 0.45s cubic-bezier(0.22,1,0.36,1), opacity 0.35s ease",
                      }}
                    >
                      {/* Separator line */}
                      <div
                        className="mt-5 mb-4"
                        style={{ borderTop: "1px solid rgba(148,163,184,0.15)" }}
                      />

                      {/* "项目亮点" label + expand hint */}
                      <div className="flex items-center justify-between mb-3">
                        <span
                          className="text-[10px] font-semibold uppercase tracking-wider"
                          style={{ color: "#2563eb" }}
                        >
                          项目亮点
                        </span>
                        <ChevronDown
                          size={12}
                          className="text-blue-300"
                          style={{ transform: "rotate(-90deg)" }}
                        />
                      </div>

                      {/* Highlights list */}
                      <div className="space-y-2">
                        {project.highlights.map((h, i) => (
                          <div key={i} className="flex items-start gap-2.5">
                            <div
                              className="shrink-0 w-1 h-1 rounded-full mt-1.5"
                              style={{ background: "#2563eb", opacity: 0.5 }}
                            />
                            <p className="text-[12px] leading-relaxed" style={{ color: "#475569" }}>
                              {h}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Global CSS for highlights expansion */}
      <style>{`
        .group:hover .highlights-zone {
          max-height: 800px !important;
          opacity: 1 !important;
        }
      `}</style>
    </section>
  );
}
