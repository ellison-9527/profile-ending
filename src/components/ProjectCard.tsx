"use client";

import { Calendar, ExternalLink } from "lucide-react";

interface Project {
  name: string;
  duration: string;
  techStack: string[];
  description: string;
  link?: string;
  highlights: string[];
}

interface ProjectCardProps {
  project: Project;
  accent: string;
  index: number;
  colSpan: string;
}

export default function ProjectCard({
  project,
  accent,
  index,
  colSpan,
}: ProjectCardProps) {
  return (
    <div
      className={`group relative transition-all duration-300 ease-out ${colSpan}`}
      data-feature-card
    >
      {/* ── Card body ─────────────────────────────── */}
      <div
        className="relative h-full rounded-[3px] overflow-hidden cursor-pointer transition-all duration-300 ease-out"
        style={{
          background: "#111111",
          border: "1px solid rgba(255,255,255,0.06)",
          willChange: "transform, box-shadow, border-color",
          // Hover state base overrides via inline JS for Tailwind group
        }}
        // Tailwind group-hover magic — controlled via CSS custom properties on parent
        data-glass-card
      >
        {/* ── Accent top bar ─────────────────────── */}
        <div
          className="h-0.5 w-full transition-all duration-300"
          style={{ background: accent, opacity: 0.7 }}
        />

        {/* ── Content area ──────────────────────── */}
        <div className="p-7">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1 pr-2">
              <h3
                className="text-base font-semibold mb-1.5 leading-snug"
                style={{ color: "rgba(250,247,242,0.92)" }}
              >
                {project.name}
              </h3>
              <div
                className="flex items-center gap-1.5 text-[11px]"
                style={{ color: "rgba(250,247,242,0.35)" }}
              >
                <Calendar size={11} />
                <span>{project.duration}</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <p
            className="text-sm leading-relaxed mb-5"
            style={{ color: "rgba(250,247,242,0.5)" }}
          >
            {project.description}
          </p>

          {/* Tech stack tags */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.techStack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center px-2 py-0.5 text-[10px] font-medium font-sans tracking-wide rounded-[2px] transition-colors duration-200"
                style={{
                  color: accent,
                  background: `${accent}12`,
                  border: `1px solid ${accent}25`,
                }}
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > 4 && (
              <span
                className="inline-flex items-center px-2 py-0.5 text-[10px] font-medium font-sans tracking-wide rounded-[2px]"
                style={{ color: "rgba(250,247,242,0.3)", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}
              >
                +{project.techStack.length - 4}
              </span>
            )}
          </div>

          {/* Project link */}
          {project.link && (
            <div className="mb-5">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] font-sans transition-colors duration-200 hover:opacity-80"
                style={{ color: accent }}
              >
                <ExternalLink size={11} />
                <span>查看项目</span>
              </a>
            </div>
          )}

          {/* ── Highlights reveal zone ──────────── */}
          {/* Collapsed by default, expands on group hover via CSS */}
          <div
            className="highlights-zone"
            style={{
              maxHeight: "0",
              opacity: 0,
              overflow: "hidden",
              transition: "max-height 0.4s cubic-bezier(0.22,1,0.36,1), opacity 0.3s ease",
            }}
          >
            <div
              className="pt-5"
              style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
            >
              <h4
                className="text-[10px] uppercase tracking-widest mb-4 font-semibold"
                style={{ color: accent }}
              >
                项目亮点
              </h4>
              <div className="space-y-2.5">
                {project.highlights.map((highlight, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 text-sm"
                    style={{ color: "rgba(250,247,242,0.55)" }}
                  >
                    <div
                      className="shrink-0 w-1 h-1 rounded-full mt-1.5"
                      style={{ background: accent, opacity: 0.7 }}
                    />
                    <span className="leading-relaxed">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── CSS injected hover behaviour ────────── */}
      <style>{`
        [data-feature-card]:hover [data-glass-card] {
          transform: scale(1.02);
          border-color: rgba(255,255,255,0.1) !important;
          box-shadow: 0 0 40px rgba(0,243,255,0.04), 0 0 12px rgba(0,0,0,0.4);
        }
        [data-feature-card]:hover .highlights-zone {
          max-height: 600px !important;
          opacity: 1 !important;
        }
        [data-feature-card]:hover [data-accent-bar] {
          opacity: 1 !important;
          box-shadow: 0 0 12px var(--accent-color, rgba(184,92,56,0.4));
        }
        /* Subtle border shimmer on hover */
        [data-feature-card]:hover [data-glass-card]::after {
          content: '';
          position: absolute;
          inset: -1px;
          border-radius: inherit;
          background: linear-gradient(135deg, rgba(0,243,255,0.15), transparent 50%, rgba(138,43,226,0.1));
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        [data-feature-card]:hover [data-glass-card]::after {
          opacity: 1;
        }
      `}</style>
    </div>
  );
}
