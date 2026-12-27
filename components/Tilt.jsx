"use client";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";

const spring = { stiffness: 160, damping: 18 };

/** Leans its child toward the pointer in real 3D. `rest` is the idle [rotateX, rotateY]. */
export function Tilt({ children, className = "", rest = [0, 0], amount = 12 }) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const hover = useMotionValue(0);
  const rotateX = useSpring(useTransform([y, hover], ([v, h]) => (h ? -v * amount : rest[0])), spring);
  const rotateY = useSpring(useTransform([x, hover], ([v, h]) => (h ? v * amount : rest[1])), spring);

  const onPointerMove = (e) => {
    if (reduced || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    hover.set(1);
    x.set(((e.clientX - box.left) / box.width) * 2 - 1);
    y.set(((e.clientY - box.top) / box.height) * 2 - 1);
  };

  return (
    <div
      className={className}
      style={{ perspective: 1100 }}
      onPointerMove={onPointerMove}
      onPointerLeave={() => hover.set(0)}
    >
      <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>{children}</motion.div>
    </div>
  );
}
