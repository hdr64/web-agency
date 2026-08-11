import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import RevealOnScroll from "./ui/RevealOnScroll.jsx";
import { work } from "../data/content.js";

function WorkItem({ item, index }) {
  const imageRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const reversed = index % 2 === 1;

  return (
    <RevealOnScroll
      as="article"
      className={`group flex flex-col gap-8 border-b border-line py-14 md:flex-row md:items-center md:gap-16 md:py-20 ${
        reversed ? "md:flex-row-reverse" : ""
      }`}
    >
      <a
        href="#contact"
        data-cursor="hover"
        ref={imageRef}
        className="relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-ink-800 md:w-1/2"
      >
        <motion.img
          src={item.image}
          alt={`${item.client} — ${item.category}`}
          style={{ y }}
          className="absolute -top-[15%] left-0 h-[130%] w-full object-cover grayscale-[25%] transition-all duration-700 ease-studio group-hover:scale-[1.04] group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />
        <div className="absolute bottom-5 left-5 flex h-11 w-11 items-center justify-center rounded-full bg-bone text-ink-950 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
        </div>
      </a>

      <div className="md:w-1/2">
        <span className="font-mono text-sm text-fog">{item.year}</span>
        <h3 className="mt-3 font-display text-3xl font-semibold text-balance text-bone md:text-5xl">
          {item.client}
        </h3>
        <p className="mt-3 font-mono text-[13px] uppercase tracking-widest text-fog">{item.category}</p>
        <a
          href="#contact"
          data-cursor="hover"
          className="mt-6 inline-flex items-center gap-2 font-mono text-[13px] uppercase tracking-widest text-bone underline decoration-line underline-offset-8 transition-colors duration-300 group-hover:decoration-amber"
        >
          View Case Study
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
        </a>
      </div>
    </RevealOnScroll>
  );
}

export default function Work() {
  return (
    <section id="work" className="relative bg-ink-950 px-6 py-32 md:px-10 md:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <RevealOnScroll className="flex items-center gap-3 font-mono text-[13px] uppercase tracking-widest text-fog">
            <span className="h-px w-8 bg-fog/60" />
            Selected Work
          </RevealOnScroll>
          <RevealOnScroll
            delay={0.1}
            as="h2"
            className="max-w-xl font-display text-display-3 font-medium text-bone"
          >
            A handful of the partnerships we're proudest of.
          </RevealOnScroll>
        </div>

        <div>
          {work.map((item, i) => (
            <WorkItem key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
