"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Star } from "lucide-react";

const RING_ICONS = [
  { angle: 45, icon: "🤖", label: "AI" },
  { angle: 165, icon: "🔧", label: "视觉" },
  { angle: 285, icon: "🧠", label: "算法" },
];

const FLOAT_CONFIGS = [
  { angle: 45, delay: 0, duration: 3.2 },
  { angle: 165, delay: 0.6, duration: 3.8 },
  { angle: 285, delay: 1.2, duration: 3.5 },
];

function PolarIcon({
  icon,
  delay,
  duration,
  ringRadius,
}: {
  icon: string;
  delay: number;
  duration: number;
  ringRadius: number;
}) {
  const rad = ((45 + 90) * Math.PI) / 180;
  const x = Math.cos(rad) * ringRadius;
  const y = -Math.sin(rad) * ringRadius;

  return (
    <motion.div
      className="absolute flex items-center justify-center w-10 h-10 rounded-xl bg-white shadow-md text-xl"
      style={{
        x,
        y,
        marginLeft: -20,
        marginTop: -20,
      }}
      animate={{ y: [y, y - 8, y] }}
      transition={{ repeat: Infinity, duration, delay, ease: "easeInOut" }}
    >
      <span aria-hidden="true">{icon}</span>
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const handleScrollDown = () => {
    const el = document.getElementById("about");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "#ffffff" }}
    >
      {/* ── Section container ─────────────────── */}
      <div
        className="relative w-full max-w-6xl mx-auto px-6 lg:px-12"
        style={{ paddingTop: "6rem", paddingBottom: "6rem" }}
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* ── Left: Text content ─────────────── */}
          <motion.div style={{ y, opacity }} className="order-2 lg:order-1">
            {/* Pill badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
              style={{
                background: "#eff6ff",
                border: "1px solid rgba(37,99,235,0.15)",
              }}
            >
              <motion.span
                animate={{ rotate: [0, 15, -10, 10, 0], scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              >
                <Star size={13} fill="#2563eb" color="#2563eb" />
              </motion.span>
              <span
                className="text-xs font-semibold"
                style={{ color: "#2563eb", letterSpacing: "0.02em" }}
              >
                欢迎来到我的数字空间
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="font-display font-light leading-tight mb-6"
              style={{ fontSize: "clamp(2.8rem, 6vw, 5rem)", color: "#0f172a" }}
            >
              你好，我是
              <br />
              <span
                className="font-semibold"
                style={{ color: "#2563eb" }}
              >
                梁中园
              </span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-base mb-10 leading-relaxed"
              style={{ color: "#64748b", maxWidth: "420px" }}
            >
              视觉开发算法工程师，专注于工业视觉与人工智能算法落地。
              从工业产线到 AI 大模型，持续探索技术的边界。
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex flex-wrap items-center gap-3"
            >
              <button onClick={handleContact} className="btn-primary">
                联系我
              </button>
              <button onClick={handleScrollDown} className="btn-outline">
                了解更多
              </button>
            </motion.div>

            {/* Micro stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.0 }}
              className="flex items-center gap-8 mt-12 pt-8"
              style={{ borderTop: "1px solid rgba(148,163,184,0.15)" }}
            >
              {[
                { value: "2+", label: "年行业经验" },
                { value: "5", label: "完整项目" },
                { value: "97%", label: "最高准确率" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div
                    className="font-display font-semibold text-2xl"
                    style={{ color: "#0f172a" }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-xs mt-0.5" style={{ color: "#94a3b8" }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Right: Avatar + rings ───────────── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2 flex items-center justify-center relative"
            style={{ height: "380px" }}
          >
            {/* Outer slow-spinning ring */}
            <motion.div
              className="absolute rounded-full border border-slate-200"
              style={{
                width: "340px",
                height: "340px",
                borderColor: "rgba(226,232,240,0.6)",
              }}
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
            />

            {/* Middle ring */}
            <motion.div
              className="absolute rounded-full border border-slate-200"
              style={{
                width: "280px",
                height: "280px",
                borderColor: "rgba(226,232,240,0.4)",
              }}
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 45, ease: "linear" }}
            />

            {/* Inner ring */}
            <motion.div
              className="absolute rounded-full border border-blue-100"
              style={{
                width: "220px",
                height: "220px",
                borderColor: "rgba(37,99,235,0.1)",
              }}
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
            />

            {/* Floating icons on outer ring */}
            {FLOAT_CONFIGS.map((cfg, i) => (
              <PolarIcon
                key={i}
                icon={RING_ICONS[i].icon}
                delay={cfg.delay}
                duration={cfg.duration}
                ringRadius={170}
              />
            ))}

            {/* Avatar circle */}
            <div
              className="relative rounded-full flex items-center justify-center overflow-hidden shadow-xl"
              style={{
                width: "160px",
                height: "160px",
                background: "linear-gradient(135deg, #2563eb, #7c3aed)",
                boxShadow: "0 20px 60px rgba(37,99,235,0.2)",
              }}
            >
              <span
                className="font-display text-6xl font-light text-white/90 select-none"
                aria-hidden="true"
              >
                梁
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Scroll indicator ────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span
          className="text-[10px] tracking-[0.2em] uppercase"
          style={{ color: "#94a3b8" }}
        >
          向下滚动
        </span>
        <motion.button
          onClick={handleScrollDown}
          className="animate-float cursor-pointer"
          style={{ color: "#94a3b8" }}
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          aria-label="Scroll down"
        >
          <ArrowDown size={18} />
        </motion.button>
      </motion.div>
    </section>
  );
}
