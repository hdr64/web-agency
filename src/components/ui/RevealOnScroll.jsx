import { motion } from "framer-motion";

/**
 * Generic "fade in, translate up" reveal used for cards, paragraphs and
 * section chrome that doesn't need the word-level treatment of TextReveal.
 */
export default function RevealOnScroll({
  children,
  className,
  y = 28,
  duration = 0.9,
  delay = 0,
  once = true,
  as: Tag = "div",
}) {
  const MotionTag = motion(Tag);
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-10% 0px -10% 0px" }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </MotionTag>
  );
}
