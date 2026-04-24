"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Building2, CalendarDays } from "lucide-react";
import { resumeData } from "@/data/resume";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const { experience } = resumeData;

  return (
    <section
      id="experience"
      className="relative"
      style={{ background: "#f8fafc" }}
    >
      <div className="section-container">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <div className="eyebrow mb-3">工作经历</div>
          <h2 className="section-heading">
            实践经验 <span className="italic font-light">& 成长</span>
          </h2>
          <div className="divider" />
        </motion.div>

        <div ref={ref} className="max-w-2xl">
          {experience.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: idx * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative pl-10 pb-12 last:pb-0"
            >
              {/* Timeline dot */}
              <div
                className="absolute left-0 top-1 w-2.5 h-2.5 rounded-full mt-[6px]"
                style={{ background: "#2563eb" }}
              />

              {/* Timeline line */}
              {idx < experience.length - 1 && (
                <div
                  className="absolute left-[4.5px] top-5 bottom-0 w-px"
                  style={{ background: "rgba(148,163,184,0.2)" }}
                />
              )}

              {/* Content card */}
              <div className="card p-8">
                {/* Header */}
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="flex items-start gap-3">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                      style={{ background: "#eff6ff" }}
                    >
                      <Building2 size={16} style={{ color: "#2563eb" }} />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-[#0f172a]">
                        {exp.company}
                      </h3>
                      <p className="text-sm font-medium mt-0.5" style={{ color: "#2563eb" }}>
                        {exp.role}
                      </p>
                    </div>
                  </div>
                  <div
                    className="flex items-center gap-1.5 text-xs shrink-0 pt-1"
                    style={{ color: "#94a3b8" }}
                  >
                    <CalendarDays size={12} />
                    <span className="font-sans">{exp.duration}</span>
                  </div>
                </div>

                {/* Responsibilities */}
                <div className="space-y-3">
                  {exp.responsibilities.map((resp, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                      className="flex items-start gap-3"
                    >
                      <div
                        className="shrink-0 w-1 h-1 rounded-full mt-2"
                        style={{ background: "#2563eb" }}
                      />
                      <p className="text-sm leading-relaxed" style={{ color: "#475569" }}>
                        {resp}
                      </p>
                    </motion.div>
                  ))}
                </div>

                {/* Tech tags */}
                <div className="mt-6 pt-5" style={{ borderTop: "1px solid rgba(148,163,184,0.12)" }}>
                  <div className="flex flex-wrap gap-2">
                    {["Halcon", "VisionPro", "OpenCV", "PLC通讯", "YOLO"].map(
                      (tech) => (
                        <span key={tech} className="tag">
                          {tech}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Industry indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6 }}
            className="pl-10 mt-4"
          >
            <div
              className="inline-flex items-center gap-4 text-[11px] font-sans"
              style={{ color: "#94a3b8" }}
            >
              <span>行业: 工业自动化 · 新能源 · 显示面板</span>
              <span style={{ color: "#e2e8f0" }}>|</span>
              <span>客户: 中创新航 · 京东方</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
