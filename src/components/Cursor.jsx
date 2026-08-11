import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion.js";

/**
 * Replaces the system cursor on fine-pointer devices with a small dot
 * and a trailing ring. Any element with data-cursor="hover" expands the
 * ring — used on links, buttons and work-list rows to signal intent.
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { damping: 30, stiffness: 350, mass: 0.5 });
  const ringY = useSpring(y, { damping: 30, stiffness: 350, mass: 0.5 });

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer || reducedMotion) return;
    setEnabled(true);
    document.body.classList.add("cursor-none-fine");

    function handleMove(e) {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = e.target.closest?.('[data-cursor="hover"]');
      setHovering(Boolean(target));
    }

    window.addEventListener("mousemove", handleMove);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.body.classList.remove("cursor-none-fine");
    };
  }, [reducedMotion, x, y]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] mix-blend-difference">
      <motion.div
        className="absolute rounded-full bg-bone"
        style={{ x, y, width: 6, height: 6, translateX: "-50%", translateY: "-50%" }}
      />
      <motion.div
        className="absolute rounded-full border border-bone"
        animate={{ width: hovering ? 64 : 32, height: hovering ? 64 : 32, opacity: hovering ? 1 : 0.6 }}
        transition={{ type: "spring", damping: 22, stiffness: 260 }}
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
      />
    </div>
  );
}
