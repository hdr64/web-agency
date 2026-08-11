import { motion, useScroll, useTransform } from 'framer-motion'

export default function TextReveal({ text, className = '' }) {
  const words = text.split(' ')
  
  return (
    <span className={`inline-block ${className}`}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden">
          <motion.span
            className="inline-block"
            initial={{ y: '100%' }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05, ease: [0.33, 1, 0.68, 1] }}
          >
            {word}{' '}
          </motion.span>
        </span>
      ))}
    </span>
  )
}