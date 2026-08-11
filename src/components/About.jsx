import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { aboutContent } from '../data/content'

// مكون فرعي لعرض كل كلمة لتجنب مشاكل الـ Hooks داخل الحلقات
const Word = ({ children, range, output, progress }) => {
  const opacity = useTransform(progress, range, output)
  return (
    <span className="relative inline-block mx-2">
      <motion.span style={{ opacity }}>
        {children}
      </motion.span>
    </span>
  )
}

export default function About() {
  const ref = useRef(null)
  
  // ضبط نطاق التمرير:
  // 0 = العنصر يدخل من أسفل الشاشة
  // 0.5 = منتصف الشاشة تماماً (center center)
  // 1 = العنصر يخرج من أعلى الشاشة
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "center center", "end 0.1"]
  })

  const words = aboutContent.title.split(" ")
  const n = words.length

  return (
    <section id="about" ref={ref} className="relative py-32 px-6 bg-ink-950">
      <div className="max-w-5xl mx-auto">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="font-mono text-amber text-sm uppercase tracking-[0.2em] block mb-8 text-center"
        >
          {aboutContent.eyebrow}
        </motion.span>
        
        <h2 className="font-display text-3xl md:text-5xl font-bold leading-snug text-center text-bone">
          {words.map((word, i) => {
            // حساب النطاق الزمني لإضاءة كل كلمة (من 0 إلى 0.4)
            const in_start = (i / n) * 0.4
            const in_end = ((i + 1) / n) * 0.4
            
            // حساب النطاق الزمني لإطفاء كل كلمة عكسياً (من 0.6 إلى 1)
            const out_start = 0.6 + (i / n) * 0.4
            const out_end = 0.6 + ((i + 1) / n) * 0.4
            
            // مصفوفة النطاقات: [البداية، بداية الإضاءة، نهاية الإضاءة، بداية الإطفاء، نهاية الإطفاء، النهاية]
            const range = [0, in_start, in_end, out_start, out_end, 1]
            // مصفوفة الشفافية المقابلة: [خافت، خافت، مضيء، مضيء، خافت، خافت]
            const output = [0.15, 0.15, 1, 1, 0.15, 0.15]
            
            return (
              <Word key={i} range={range} output={output} progress={scrollYProgress}>
                {word}
              </Word>
            )
          })}
        </h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-fog max-w-2xl mx-auto mt-12 text-lg md:text-xl text-center leading-relaxed"
        >
          {aboutContent.paragraph}
        </motion.p>
      </div>
    </section>
  )
}