import { motion } from "framer-motion";
import { services } from "../data/content";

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
              className={`relative group overflow-hidden rounded-2xl border border-ink-700 ${service.className}`}
            >
              {/* صورة الخلفية */}
              <div className="absolute inset-0 w-full h-full">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110" 
                />
              </div>

              {/* التدرج اللوني لإظهار النص */}
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/70 to-transparent transition-opacity duration-500 group-hover:from-ink-950 group-hover:via-ink-950/80"></div>

              {/* المحتوى النصي */}
              <div className="relative z-10 h-full p-6 md:p-8 flex flex-col justify-end">
                <h3 className="font-display text-2xl md:text-3xl font-bold text-bone mb-2 transition-transform duration-300 group-hover:-translate-y-1">
                  {service.title}
                </h3>
                <p className="text-fog text-sm md:text-base opacity-80 group-hover:opacity-100 transition-opacity duration-300 max-w-md">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}