"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface CursorDotProps {
  x: number;
  y: number;
}

interface CursorRingProps {
  x: number;
  y: number;
  isHovering: boolean;
  targetRect: DOMRect | null;
}

interface RippleProps {
  x: number;
  y: number;
  id: number;
  onComplete: () => void;
}

interface MagneticTarget {
  element: Element;
  rect: DOMRect;
  centerX: number;
  centerY: number;
}

// Feature point lines
interface FeatureLine {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  opacity: number;
}

const CURSOR_DOT_SIZE = 6;
const CURSOR_RING_SIZE = 38;
const FEATURE_SEARCH_RADIUS = 100;

function CursorDot({ x, y }: CursorDotProps) {
  return (
    <motion.div
      className="fixed top-0 left-0 rounded-full pointer-events-none z-[200]"
      style={{
        width: CURSOR_DOT_SIZE,
        height: CURSOR_DOT_SIZE,
        background: "#00F3FF",
        boxShadow: "0 0 8px rgba(0,243,255,0.6), 0 0 20px rgba(0,243,255,0.3)",
        x,
        y,
        translateX: "-50%",
        translateY: "-50%",
      }}
      transition={{ type: "spring", stiffness: 1600, damping: 28 }}
    />
  );
}

function CursorRing({ x, y, isHovering, targetRect }: CursorRingProps) {
  const [ringStyle, setRingStyle] = useState({});

  useEffect(() => {
    if (isHovering && targetRect) {
      const width = targetRect.width;
      const height = targetRect.height;
      setRingStyle({
        width,
        height,
        borderRadius: Math.min(width, height) * 0.15,
        background: "rgba(0, 243, 255, 0.06)",
        border: "1px solid rgba(0, 243, 255, 0.25)",
      });
    } else {
      setRingStyle({
        width: CURSOR_RING_SIZE,
        height: CURSOR_RING_SIZE,
        borderRadius: "50%",
        background: "transparent",
        border: "1.5px solid rgba(0, 243, 255, 0.45)",
      });
    }
  }, [isHovering, targetRect]);

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[199]"
      style={{
        ...ringStyle,
        x,
        y,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        width: isHovering && targetRect ? targetRect.width : CURSOR_RING_SIZE,
        height: isHovering && targetRect ? targetRect.height : CURSOR_RING_SIZE,
        borderRadius: isHovering && targetRect
          ? Math.min(targetRect.width, targetRect.height) * 0.15
          : "50%",
        background: isHovering
          ? "rgba(0, 243, 255, 0.06)"
          : "transparent",
        border: isHovering
          ? "1px solid rgba(0, 243, 255, 0.25)"
          : "1.5px solid rgba(0, 243, 255, 0.45)",
      }}
      transition={{
        type: "spring",
        stiffness: 180,
        damping: 20,
        mass: 0.6,
      }}
    />
  );
}

function Ripple({ x, y, id, onComplete }: RippleProps) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 600);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed pointer-events-none z-[198]"
      style={{
        width: 8,
        height: 8,
        borderRadius: "50%",
        left: x,
        top: y,
        translateX: "-50%",
        translateY: "-50%",
        border: "1px solid rgba(0,243,255,0.7)",
      }}
      initial={{ opacity: 0.8, scale: 1 }}
      animate={{
        opacity: 0,
        scale: 12,
        boxShadow: [
          "0 0 0 0 rgba(0,243,255,0.3)",
          "0 0 0 20px rgba(0,243,255,0)",
        ],
      }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    />
  );
}

function FeatureLines({
  lines,
  mouseX,
  mouseY,
}: {
  lines: FeatureLine[];
  mouseX: number;
  mouseY: number;
}) {
  if (lines.length === 0) return null;
  return (
    <svg
      className="fixed inset-0 pointer-events-none z-[197]"
      style={{ overflow: "visible" }}
    >
      <defs>
        <linearGradient id="feature-line-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00F3FF" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#8A2BE2" stopOpacity="0.3" />
        </linearGradient>
      </defs>
      {lines.map((line, i) => (
        <motion.line
          key={i}
          x1={line.x1}
          y1={line.y1}
          x2={line.x2}
          y2={line.y2}
          stroke="url(#feature-line-grad)"
          strokeWidth="0.6"
          initial={{ opacity: 0 }}
          animate={{ opacity: line.opacity }}
          exit={{ opacity: 0 }}
        />
      ))}
      {lines.map((line, i) => (
        <motion.circle
          key={`dot-${i}`}
          cx={line.x1}
          cy={line.y1}
          r="2"
          fill="#00F3FF"
          initial={{ opacity: 0 }}
          animate={{ opacity: line.opacity * 0.8 }}
        />
      ))}
    </svg>
  );
}

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [targetRect, setTargetRect] = useState<DOMRect | null>(null);
  const [ripples, setRipples] = useState<RippleProps[]>([]);
  const [featureLines, setFeatureLines] = useState<FeatureLine[]>([]);
  const [isVisible, setIsVisible] = useState(false);
  const rippleIdRef = useRef(0);
  const magneticTargets = useRef<MagneticTarget[]>([]);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const dotX = useSpring(rawX, { stiffness: 1600, damping: 28 });
  const dotY = useSpring(rawY, { stiffness: 1600, damping: 28 });
  const ringX = useSpring(rawX, { stiffness: 150, damping: 18, mass: 0.6 });
  const ringY = useSpring(rawY, { stiffness: 150, damping: 18, mass: 0.6 });

  const getFeaturePoints = useCallback((): { x: number; y: number }[] => {
    const cards = document.querySelectorAll("[data-feature-card]");
    const points: { x: number; y: number }[] = [];
    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      points.push(
        { x: rect.left, y: rect.top },
        { x: rect.right, y: rect.top },
        { x: rect.left, y: rect.bottom },
        { x: rect.right, y: rect.bottom },
        { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
      );
    });
    return points;
  }, []);

  const updateFeatureLines = useCallback(
    (mouseX: number, mouseY: number) => {
      const points = getFeaturePoints();
      if (points.length === 0) {
        setFeatureLines([]);
        return;
      }
      const newLines: FeatureLine[] = [];
      const maxLines = 4;

      for (const point of points) {
        if (newLines.length >= maxLines) break;
        const dist = Math.hypot(point.x - mouseX, point.y - mouseY);
        if (dist < FEATURE_SEARCH_RADIUS && dist > 20) {
          const opacity = Math.max(0.05, 0.35 - dist / FEATURE_SEARCH_RADIUS);
          newLines.push({
            x1: mouseX,
            y1: mouseY,
            x2: point.x,
            y2: point.y,
            opacity,
          });
        }
      }
      setFeatureLines(newLines);
    },
    [getFeaturePoints]
  );

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
      updateFeatureLines(e.clientX, e.clientY);
    };

    const handleMouseDown = (e: MouseEvent) => {
      const id = rippleIdRef.current++;
      setRipples((prev) => [
        ...prev,
        { x: e.clientX, y: e.clientY, id, onComplete: () => removeRipple(id) },
      ]);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as Element;
      const interactive = target.closest(
        "a, button, [data-cursor-hover], .nav-link, .card, [role='button']"
      );
      if (interactive) {
        const rect = interactive.getBoundingClientRect();
        setIsHovering(true);
        setTargetRect(rect);
      } else {
        setIsHovering(false);
        setTargetRect(null);
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseover", handleMouseOver);
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);
    document.documentElement.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseover", handleMouseOver);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
      document.documentElement.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [isVisible, updateFeatureLines]);

  const removeRipple = useCallback((id: number) => {
    setRipples((prev) => prev.filter((r) => r.id !== id));
  }, []);

  if (typeof window === "undefined") return null;

  return (
    <>
      {isVisible && (
        <>
          <CursorDot x={dotX as unknown as number} y={dotY as unknown as number} />
          <CursorRing
            x={ringX as unknown as number}
            y={ringY as unknown as number}
            isHovering={isHovering}
            targetRect={targetRect}
          />
          {ripples.map((r) => (
            <Ripple key={r.id} {...r} onComplete={() => removeRipple(r.id)} />
          ))}
          <FeatureLines
            lines={featureLines}
            mouseX={rawX.get()}
            mouseY={rawY.get()}
          />
        </>
      )}
    </>
  );
}
