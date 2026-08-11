import { useEffect, useRef } from "react";
import Lenis from "lenis";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion.js";

/**
 * Drives buttery inertia-scroll for the whole page. Skipped entirely
 * when the visitor has asked for reduced motion — native scroll takes
 * over and every scroll-linked animation degrades gracefully.
 */
export default function SmoothScroll({ children }) {
  const lenisRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.1,
    });

    lenisRef.current = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reducedMotion]);

  return children;
}
