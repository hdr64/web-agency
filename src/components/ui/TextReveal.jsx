import { motion } from "framer-motion";

/**
 * Splits `text` into words, each masked inside an overflow-hidden span,
 * and animates them up into view with a stagger as the element enters
 * the viewport. Real text is kept intact for screen readers; the
 * word-split version is presentational only.
 */
export default function TextReveal({
  text,
  as: Tag = "p",
  className,
  stagger = 0.045,
  delay = 0,
  once = true,
}) {
  const words = text.split(" ");

  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <span key={i} className="inline-block overflow-hidden align-top pb-[0.08em]">
            <motion.span
              className="inline-block"
              initial={{ y: "110%" }}
              whileInView={{ y: "0%" }}
              viewport={{ once, margin: "-10% 0px -10% 0px" }}
              transition={{
                duration: 0.85,
                delay: delay + i * stagger,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {word}&nbsp;
            </motion.span>
          </span>
        ))}
      </span>
    </Tag>
  );
}
