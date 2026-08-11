import { motion } from 'framer-motion'
import { footerContent } from '../data/content'

export default function Footer() {
  return (
    <footer id="contact" className="relative min-h-screen flex flex-col justify-center items-center px-6 py-32 bg-ink-950 overflow-hidden">
      <div className="max-w-6xl mx-auto text-center w-full">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-mono text-amber text-sm uppercase tracking-[0.2em] block mb-6"
        >
          تواصل معنا
        </motion.span>
        
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-display text-5xl md:text-8xl font-bold leading-none text-bone"
        >
          {footerContent.title} <span className="text-liquid">{footerContent.titleAccent}</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12"
        >
          <a 
            href={`mailto:${footerContent.email}`} 
            className="text-2xl md:text-3xl text-fog hover:text-amber transition-colors border-b border-ink-700 hover:border-amber pb-2"
          >
            {footerContent.email}
          </a>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-6 mt-16"
        >
          {footerContent.socials.map((social) => (
            <a 
              key={social.label} 
              href={social.href}
              className="text-bone hover:text-amber transition-colors font-mono text-sm tracking-wider"
            >
              {social.label}
            </a>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-0 right-0 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-fog text-xs font-mono opacity-50">
          <p>© {new Date().getFullYear()} نوفافورم. جميع الحقوق محفوظة.</p>
          <p>صُنع بشغف في الشرق الأوسط</p>
        </div>
      </div>
    </footer>
  )
}