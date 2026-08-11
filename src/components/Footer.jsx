import { ArrowUp, ArrowUpRight } from "lucide-react";
import MagneticButton from "./ui/MagneticButton.jsx";
import RevealOnScroll from "./ui/RevealOnScroll.jsx";

const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "X / Twitter", href: "https://x.com" },
  { label: "Dribbble", href: "https://dribbble.com" },
];

export default function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden bg-ink-950 px-6 pt-32 md:px-10 md:pt-44">
      {/* Faint reprise of the hero's ambient glow — bookends the page */}
      <div aria-hidden="true" className="absolute left-1/2 top-0 h-96 w-[60rem] -translate-x-1/2 rounded-full bg-indigo/10 blur-[160px]" />

      <div className="relative mx-auto max-w-7xl">
        <RevealOnScroll className="flex items-center gap-3 font-mono text-[13px] uppercase tracking-widest text-fog">
          <span className="h-px w-8 bg-fog/60" />
          Let's Work Together
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <MagneticButton as="a" href="mailto:hello@novaform.studio" pull={26} className="mt-6 block">
            <h2 className="font-display text-display-1 font-semibold text-balance text-liquid">
              Let's Talk.
            </h2>
          </MagneticButton>
        </RevealOnScroll>

        <RevealOnScroll
          delay={0.2}
          className="mt-4 flex flex-col justify-between gap-10 border-t border-line pt-10 md:flex-row"
        >
          <div>
            <p className="max-w-xs font-body text-fog">
              Tell us about the project, the timeline, and the budget — we reply within one business day.
            </p>
            <a
              href="mailto:hello@novaform.studio"
              data-cursor="hover"
              className="mt-6 inline-flex items-center gap-2 font-mono text-sm text-bone underline decoration-line underline-offset-8 hover:decoration-amber"
            >
              hello@novaform.studio
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
            </a>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-mono text-[11px] uppercase tracking-widest text-fog">Follow</span>
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                data-cursor="hover"
                className="font-mono text-sm uppercase tracking-widest text-fog transition-colors hover:text-bone"
              >
                {social.label}
              </a>
            ))}
          </div>
        </RevealOnScroll>

        <div className="mt-16 flex flex-col-reverse items-center justify-between gap-6 border-t border-line py-8 md:flex-row">
          <p className="font-mono text-[12px] text-fog">© 2026 Novaform Studio. All rights reserved.</p>

          <MagneticButton
            as="a"
            href="#top"
            pull={12}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-bone"
            aria-label="Back to top"
          >
            <ArrowUp className="h-4 w-4" strokeWidth={1.75} />
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
}
