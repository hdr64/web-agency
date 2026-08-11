import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import TextReveal from "./ui/TextReveal.jsx";
import MagneticButton from "./ui/MagneticButton.jsx";

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ink-950">
      {/* ---------------------------------------------------------------
          Reserved for the WebGL/3D scene (e.g. React Three Fiber <Canvas>).
          Everything inside is a static placeholder so the hero still
          reads as finished before the 3D layer is wired in — replace the
          contents of this div, keep the id and absolute-inset positioning.
      ---------------------------------------------------------------- */}
      <div id="canvas-container" className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-ink-950" />
        <motion.div
          aria-hidden="true"
          className="absolute -left-24 top-1/4 h-[32rem] w-[32rem] rounded-full bg-amber/25 blur-[140px] animate-drift"
        />
        <motion.div
          aria-hidden="true"
          className="absolute -right-32 bottom-0 h-[36rem] w-[36rem] rounded-full bg-indigo/25 blur-[150px] animate-drift-slow"
        />
        <div className="absolute inset-0 grain-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/40" />
      </div>

      <div className="relative z-10 flex flex-1 flex-col justify-between px-6 pb-10 pt-32 md:px-10 md:pb-12 md:pt-40">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8 flex items-center gap-2.5 font-mono text-[13px] uppercase tracking-widest text-fog"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-amber" />
            </span>
            Onboarding new clients — Q1 2027
          </motion.div>

          <h1 className="max-w-5xl font-display text-display-1 font-semibold text-balance text-bone">
            <TextReveal as="span" className="block" text="We Build" />
            <TextReveal as="span" className="text-liquid block" text="Digital Realities" delay={0.3} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 max-w-md font-body text-lg leading-relaxed text-fog md:text-xl"
          >
            A design and engineering studio for brands who'd rather stand out than fit in — interfaces,
            identities and 3D web experiences, built to last past the trend that inspired them.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 flex flex-wrap items-center gap-8"
          >
            <MagneticButton
              as="a"
              href="#work"
              className="group gap-3 rounded-full bg-bone px-7 py-4 font-mono text-[13px] uppercase tracking-widest text-ink-950"
            >
              View Our Work
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.75}
              />
            </MagneticButton>

            <a
              href="#contact"
              data-cursor="hover"
              className="font-mono text-[13px] uppercase tracking-widest text-fog underline decoration-line underline-offset-8 transition-colors hover:text-bone"
            >
              Start a project
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="mt-16 flex items-center justify-between border-t border-line pt-6"
        >
          <span className="font-mono text-[11px] uppercase tracking-widest text-fog">Scroll to explore</span>
          <div className="relative h-10 w-px overflow-hidden bg-line">
            <motion.div
              className="absolute inset-x-0 h-1/2 bg-bone"
              animate={{ y: ["-100%", "200%"] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
