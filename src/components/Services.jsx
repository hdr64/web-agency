import { ArrowUpRight, Box, Fingerprint, PenTool, ShoppingBag } from "lucide-react";
import RevealOnScroll from "./ui/RevealOnScroll.jsx";
import { services } from "../data/content.js";

const ICONS = {
  uiux: PenTool,
  webgl: Box,
  ecommerce: ShoppingBag,
  branding: Fingerprint,
};

const SIZE_CLASSES = {
  lg: "sm:col-span-2 sm:row-span-2",
  sm: "sm:col-span-1 sm:row-span-1",
  wide: "sm:col-span-2 sm:row-span-1",
};

const GLOW_CLASSES = {
  uiux: "hover:shadow-glow",
  webgl: "hover:shadow-glow-indigo",
  ecommerce: "hover:shadow-glow-indigo",
  branding: "hover:shadow-glow",
};

export default function Services() {
  return (
    <section id="services" className="relative bg-ink-950 px-6 py-32 md:px-10 md:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <RevealOnScroll className="flex items-center gap-3 font-mono text-[13px] uppercase tracking-widest text-fog">
            <span className="h-px w-8 bg-fog/60" />
            What We Do
          </RevealOnScroll>
          <RevealOnScroll delay={0.1} as="h2" className="max-w-xl font-display text-display-3 font-medium text-bone">
            Four disciplines, one team — no handoffs between departments that don't talk.
          </RevealOnScroll>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-4 sm:auto-rows-[240px]">
          {services.map((service, i) => {
            const Icon = ICONS[service.id];
            return (
              <RevealOnScroll
                key={service.id}
                delay={i * 0.08}
                className={`group relative overflow-hidden rounded-3xl ${SIZE_CLASSES[service.size]}`}
              >
                <div
                  className={`glass relative flex h-full flex-col justify-between rounded-3xl p-8 transition-shadow duration-500 ${GLOW_CLASSES[service.id]}`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-amber/0 blur-3xl transition-colors duration-500 group-hover:bg-amber/20"
                  />

                  <div className="relative flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-white/[0.03] text-bone">
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </div>
                    <ArrowUpRight
                      className="h-5 w-5 -translate-x-1 translate-y-1 text-fog opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-bone group-hover:opacity-100"
                      strokeWidth={1.5}
                    />
                  </div>

                  <div className="relative">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-fog">
                      {service.tag}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-bone md:text-3xl">
                      {service.title}
                    </h3>
                    <p className="mt-3 max-w-sm font-body text-sm leading-relaxed text-fog">
                      {service.description}
                    </p>
                  </div>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
