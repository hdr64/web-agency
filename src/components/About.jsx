import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import RevealOnScroll from "./ui/RevealOnScroll.jsx";

const MANIFESTO =
  "We don't believe in decoration for its own sake. Every pixel, transition and line of copy on this page was considered, discarded, and considered again — because the way a product feels to use is the product. We're a small team of designers and engineers who'd rather spend three weeks getting one interaction right than three days shipping ten mediocre ones. That's the whole philosophy. Everything else is execution."

const STATS = [
  { value: "9", label: "Years running" },
  { value: "120+", label: "Projects shipped" },
  { value: "14", label: "Specialists on the team" },
];

function ManifestoWord({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <span className="relative mr-[0.28em] inline-block">
      <span className="absolute inset-0 text-line" aria-hidden="true">
        {children}
      </span>
      <motion.span style={{ opacity }}>{children}</motion.span>
    </span>
  );
}

function ManifestoText({ text }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.82", "end 0.5"],
  });
  const words = text.split(" ");

  return (
    <p
      ref={ref}
      className="font-display text-display-3 font-medium leading-[1.3] text-balance text-bone"
    >
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        return (
          <ManifestoWord key={i} progress={scrollYProgress} range={[start, end]}>
            {word}
          </ManifestoWord>
        );
      })}
    </p>
  );
}

export default function About() {
  return (
    <section id="about" className="relative bg-ink-950 px-6 py-32 md:px-10 md:py-44">
      <div className="mx-auto max-w-5xl">
        <RevealOnScroll className="mb-14 flex items-center gap-3 font-mono text-[13px] uppercase tracking-widest text-fog">
          <span className="h-px w-8 bg-fog/60" />
          Studio Manifesto
        </RevealOnScroll>

        <ManifestoText text={MANIFESTO} />

        <div className="mt-20 grid grid-cols-1 gap-10 border-t border-line pt-10 sm:grid-cols-3">
          {STATS.map((stat, i) => (
            <RevealOnScroll key={stat.label} delay={i * 0.1}>
              <div className="font-display text-4xl font-semibold text-bone">{stat.value}</div>
              <div className="mt-2 font-mono text-[13px] uppercase tracking-widest text-fog">
                {stat.label}
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
