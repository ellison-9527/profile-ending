"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const BLOB_CONFIGS = [
  {
    color: "#DBEAFE",
    x: "-5%",
    y: "-10%",
    size: "70vmax",
    duration: 22,
  },
  {
    color: "#EDE9FE",
    x: "55%",
    y: "60%",
    size: "55vmax",
    duration: 28,
  },
  {
    color: "#FEF3C7",
    x: "70%",
    y: "-5%",
    size: "45vmax",
    duration: 19,
  },
];

const blobKeyframes = [
  {
    x: ["-5%", "12%", "3%", "-8%", "-5%"],
    y: ["-10%", "-3%", "10%", "5%", "-10%"],
    scale: [1, 1.12, 0.95, 1.08, 1],
  },
  {
    x: ["55%", "48%", "60%", "52%", "55%"],
    y: ["60%", "68%", "55%", "63%", "60%"],
    scale: [1, 0.9, 1.08, 0.96, 1],
  },
  {
    x: ["70%", "65%", "75%", "68%", "70%"],
    y: ["-5%", "5%", "-8%", "2%", "-5%"],
    scale: [1, 1.1, 0.92, 1.05, 1],
  },
];

export default function BackgroundSystem() {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ willChange: "transform" }}
    >
      {/* Ambient color blobs */}
      {BLOB_CONFIGS.map((blob, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            background: `radial-gradient(circle at center, ${blob.color} 0%, transparent 70%)`,
            width: blob.size,
            height: blob.size,
            left: blob.x,
            top: blob.y,
            x: "-50%",
            y: "-50%",
            filter: "blur(100px)",
          }}
          animate={blobKeyframes[i].x ? {
            x: blobKeyframes[i].x,
            y: blobKeyframes[i].y,
            scale: blobKeyframes[i].scale,
          } : {}}
          transition={{
            duration: blob.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Mouse-following subtle glow */}
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(37,99,235,0.06) 0%, transparent 70%)",
          width: "50vmax",
          height: "50vmax",
          filter: "blur(80px)",
          x: "-50%",
          y: "-50%",
        }}
        animate={{
          left: `${mousePos.x * 100}%`,
          top: `${mousePos.y * 100}%`,
        }}
        transition={{ type: "spring", stiffness: 40, damping: 25 }}
      />
    </div>
  );
}
