"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, GraduationCap } from "lucide-react";
import { resumeData } from "@/data/resume";

const infoItems = [
  { icon: <MapPin size={14} />, label: "期望城市", value: resumeData.personalInfo.intentCity },
  { icon: <Phone size={14} />, label: "电话", value: resumeData.personalInfo.phone },
  { icon: <Mail size={14} />, label: "邮箱", value: resumeData.personalInfo.email },
];

export default function About() {
  const { personalInfo } = resumeData;

  return (
    <section
      id="about"
      className="relative"
      style={{ background: "#ffffff" }}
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
          <div className="eyebrow mb-3">关于我</div>
          <h2 className="section-heading">
            你好，<span className="italic font-light">很高兴认识你</span>
          </h2>
          <div className="divider" />
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left: Bio + Education */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            {/* Bio card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="card p-8"
            >
              <div className="flex items-start gap-4 mb-5">
                <div
                  className="shrink-0 w-12 h-12 flex items-center justify-center rounded-full"
                  style={{
                    background: "#eff6ff",
                    border: "1px solid rgba(37,99,235,0.12)",
                  }}
                >
                  <span
                    className="font-display text-2xl font-light"
                    style={{ color: "#2563eb" }}
                  >
                    梁
                  </span>
                </div>
                <div className="pt-1">
                  <h3 className="text-lg font-semibold text-[#0f172a] mb-0.5">
                    {personalInfo.name}
                  </h3>
                  <p className="text-xs text-[#94a3b8] font-sans tracking-wide">
                    {personalInfo.title}
                  </p>
                </div>
              </div>
              <p className="text-[#475569] leading-relaxed text-[15px]">
                {personalInfo.summary}
              </p>
            </motion.div>

            {/* Education card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="card p-8"
            >
              <div className="flex items-start gap-4">
                <div
                  className="shrink-0 w-10 h-10 flex items-center justify-center rounded-full"
                  style={{ background: "#eff6ff" }}
                >
                  <GraduationCap size={18} style={{ color: "#2563eb" }} />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[#0f172a] mb-0.5">
                    {personalInfo.education.university}
                  </h3>
                  <p className="text-xs font-sans mb-1" style={{ color: "#2563eb" }}>
                    {personalInfo.education.major}
                  </p>
                  <p className="text-[11px] font-sans mb-3" style={{ color: "#94a3b8" }}>
                    {personalInfo.education.duration}
                  </p>
                  <p className="text-[12px] leading-relaxed" style={{ color: "#64748b" }}>
                    {personalInfo.education.courses}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Info cards + Stats */}
          <div className="flex flex-col gap-4">
            {/* Contact card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="card p-6"
            >
              <h4
                className="text-[10px] font-semibold uppercase tracking-[0.15em] mb-5"
                style={{ color: "#94a3b8" }}
              >
                联系方式
              </h4>
              <div className="space-y-4">
                {infoItems.map((item) => (
                  <div key={item.label} className="flex items-center gap-3">
                    <span style={{ color: "#2563eb" }}>{item.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="text-[10px] uppercase tracking-wider mb-0.5" style={{ color: "#94a3b8" }}>
                        {item.label}
                      </div>
                      <div className="text-xs truncate" style={{ color: "#475569" }}>
                        {item.value}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="grid grid-cols-2 gap-3"
            >
              {[
                { value: "2+", label: "年行业经验" },
                { value: "5+", label: "落地项目" },
                { value: "97%", label: "最高正确率" },
                { value: "3s", label: "最快检测速度" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="text-center p-4 rounded-xl"
                  style={{
                    background: "#eff6ff",
                    border: "1px solid rgba(37,99,235,0.1)",
                  }}
                >
                  <div className="font-display font-semibold text-2xl mb-0.5" style={{ color: "#2563eb" }}>
                    {stat.value}
                  </div>
                  <div className="text-[10px] uppercase tracking-wider" style={{ color: "#94a3b8" }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
