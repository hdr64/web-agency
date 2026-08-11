import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { aboutContent } from '../data/content'

export default function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.2"]
  })

  const words = aboutContent.title.split(" ")

  return (
    <section id="about" ref={ref} className="relative py-32 px-6 bg-ink-950">
      <div className="max-w-5xl mx-auto">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-mono text-amber text-sm uppercase tracking-[0.2em] block mb-8 text-center"
        >
          {aboutContent.eyebrow}
        </motion.span>
        
        <h2 className="font-display text-3xl md:text-5xl font-bold leading-snug text-center text-bone">
          {words.map((word, i) => {
            const start = i / words.length
            const end = start + (1 / words.length)
            const opacity = useTransform(scrollYProgress, [start, end], [0.15, 1])
            
            return (
              <span key={i} className="relative inline-block mx-2">
                <motion.span style={{ opacity }}>
                  {word}
                </motion.span>
              </span>
            )
          })}
        </h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-fog max-w-2xl mx-auto mt-12 text-lg md:text-xl text-center leading-relaxed"
        >
          {aboutContent.paragraph}
        </motion.p>
      </div>
    </section>
  )
}