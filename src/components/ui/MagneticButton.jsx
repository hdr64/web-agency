import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import usePrefersReducedMotion from "../../hooks/usePrefersReducedMotion.js";
import clsx from "clsx";

/**
 * Wraps any button/link content and nudges it toward the pointer while
 * the cursor is inside its bounds, snapping back on leave. Strength is
 * tunable per-instance via the `pull` prop (px of max travel).
 */
export default function MagneticButton({
  as: Tag = "button",
  children,
  className,
  pull = 18,
  ...props
}) {
  const ref = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 15, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 200, damping: 15, mass: 0.4 });

  function handleMouseMove(e) {
    if (reducedMotion || !ref.current) return;
    const bounds = ref.current.getBoundingClientRect();
    const relX = e.clientX - (bounds.left + bounds.width / 2);
    const relY = e.clientY - (bounds.top + bounds.height / 2);
    x.set((relX / (bounds.width / 2)) * pull);
    y.set((relY / (bounds.height / 2)) * pull);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const MotionTag = motion(Tag);

  return (
    <MotionTag
      ref={ref}
      data-cursor="hover"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={clsx("relative inline-flex items-center justify-center", className)}
      {...props}
    >
      {children}
    </MotionTag>
  );
}
