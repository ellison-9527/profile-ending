"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { resumeData } from "@/data/resume";

const FOCUS_AREAS = [
  {
    emoji: "🤖",
    title: "AI 大模型与智能应用",
    description:
      "基于主流大模型 API 构建端到端 AI 应用，覆盖文档问答、任务调度、代码生成等场景，实现复杂需求到功能落地的完整闭环。",
    tech: ["FastAPI", "PyQt5", "Gradio", "RAG", "Agent"],
  },
  {
    emoji: "👁️",
    title: "工业视觉检测",
    description:
      "面向工业产线的机器视觉解决方案，完成从需求对接到设备调试、算法落地的全流程交付，保障稼动率≥98%。",
    tech: ["Halcon", "OpenCV", "VisionPro", "PLC通讯", "深度学习"],
  },
  {
    emoji: "🎯",
    title: "计算机视觉算法",
    description:
      "基于 YOLO 系列模型的目标检测、图像分割与视觉算法开发，结合 PID 控制与 MQTT 通信实现端云协同的智能系统。",
    tech: ["YOLOv8/v11", "OpenCV", "PID", "MQTT", "PyTorch"],
  },
];

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="skills"
      className="relative"
      style={{ background: "#f8fafc" }}
    >
      <div className="section-container">
        {/* Section header — centred */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <div className="eyebrow mb-3">专业领域</div>
          <h2 className="section-heading mb-4">我的专注领域</h2>
          <p className="text-sm mx-auto" style={{ color: "#64748b", maxWidth: "480px" }}>
            致力于将人工智能与视觉交互完美融合，在工业视觉与 AI 应用两个方向持续深耕。
          </p>
          <div className="divider mx-auto mt-5" />
        </motion.div>

        {/* Focus area cards — 3 column */}
        <div
          ref={ref}
          className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto"
        >
          {FOCUS_AREAS.map((area, idx) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 32 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.65,
                delay: idx * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex flex-col items-center text-center p-8 rounded-2xl bg-white border border-slate-100 cursor-pointer transition-all duration-300 ease-out"
              style={{
                boxShadow: "0 4px 24px rgba(0,0,0,0.04)",
              }}
            >
              {/* Emoji icon */}
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-5 transition-transform duration-300 ease-out group-hover:-translate-y-2"
                style={{
                  background: "#eff6ff",
                  boxShadow: "0 4px 14px rgba(37,99,235,0.12)",
                }}
              >
                {area.emoji}
              </div>

              <h3
                className="text-base font-semibold mb-3 leading-snug"
                style={{ color: "#0f172a" }}
              >
                {area.title}
              </h3>
              <p
                className="text-sm leading-relaxed mb-6"
                style={{ color: "#64748b" }}
              >
                {area.description}
              </p>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-2 justify-center mt-auto">
                {area.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 text-[10px] font-medium rounded-full"
                    style={{
                      background: "#f8fafc",
                      color: "#475569",
                      border: "1px solid rgba(148,163,184,0.2)",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech stack overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 text-center"
        >
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-5"
            style={{ color: "#94a3b8" }}
          >
            技术栈总览
          </p>
          <div className="flex flex-wrap gap-2 justify-center max-w-2xl mx-auto">
            {[
              "Python", "C#", "OpenCV", "Halcon", "VisionPro",
              "YOLOv8", "YOLOv11", "PyTorch", "FastAPI",
              "PyQt5", "Gradio", "NumPy", "MQTT", "Docker", "Git",
            ].map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.025 }}
                className="tag"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
