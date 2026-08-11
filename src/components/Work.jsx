import { motion } from 'framer-motion'
import { works } from '../data/content'
import { ArrowUpLeft } from 'lucide-react'

export default function Work() {
  return (
    <section id="work" className="relative py-32 px-6 bg-ink-950">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6"
        >
          <div>
            <span className="font-mono text-amber text-sm uppercase tracking-[0.2em]">
              أعمالنا
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-bold mt-4 text-bone">
              مشارع مختارة
            </h2>
          </div>
          <p className="text-fog max-w-md text-lg">
            نحن فخورون بالشراكات التي بنيناها والمشاريع التي ساهمت في نجاح عملائنا.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 gap-y-16">
          {works.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`group relative overflow-hidden rounded-2xl border border-ink-700 bg-ink-900 ${
                index % 3 === 0 ? "md:col-span-2" : ""
              }`}
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  whileHover={{ scale: 1.05 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>
              </div>

              <div className="absolute bottom-0 right-0 left-0 p-6 md:p-8 flex items-end justify-between">
                <div>
                  <span className="font-mono text-fog text-xs md:text-sm uppercase tracking-wider mb-2 block">
                    {project.category}
                  </span>
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-bone">
                    {project.title}
                  </h3>
                </div>
                
                <div className="w-12 h-12 rounded-full bg-amber flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
                  <ArrowUpLeft className="w-5 h-5 text-ink-950" strokeWidth={2.5} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}