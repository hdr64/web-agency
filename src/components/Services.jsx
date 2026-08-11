import { motion } from 'framer-motion'
import { services } from '../data/content'

export default function Services() {
  return (
    <section id="services" className="relative py-32 px-6 bg-ink-900">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 flex flex-col items-center text-center">
          <span className="font-mono text-amber text-sm uppercase tracking-[0.2em] mb-4 block">
            خدماتنا
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-bone">
            ماذا نقدم لكم
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[250px]">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative group overflow-hidden rounded-2xl border border-ink-700 bg-ink-800 p-6 flex flex-col justify-between transition-colors hover:border-amber/50 ${service.className}`}
            >
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-amber/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <h3 className="font-display text-2xl font-bold text-bone relative z-10">
                {service.title}
              </h3>
              <p className="text-fog relative z-10 mt-4">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}