import { Canvas } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Environment } from '@react-three/drei'
import { motion } from 'framer-motion'
import { heroContent } from '../data/content'
import MagneticButton from './ui/MagneticButton'

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      
      {/* Three.js Background */}
      <div id="canvas-container" className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1.5} color="#FF8A3D" />
          <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#5B4CFF" />
          
          <Float speed={2} rotationIntensity={1.5} floatIntensity={2.5}>
            <mesh scale={2.5}>
              <icosahedronGeometry args={[1, 4]} />
              <MeshDistortMaterial 
                color="#0E0D12" 
                roughness={0.1} 
                metalness={0.8} 
                distort={0.4} 
                speed={2} 
              />
            </mesh>
          </Float>
          
          <Environment preset="night" />
        </Canvas>
      </div>

      {/* Overlay to darken canvas slightly for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950/50 via-transparent to-ink-950 z-[1]"></div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-mono text-amber uppercase tracking-[0.2em] text-sm mb-6 block"
        >
          {heroContent.eyebrow}
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-display text-6xl md:text-8xl font-bold leading-tight text-bone"
        >
          {heroContent.title} <span className="text-liquid">{heroContent.titleAccent}</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-fog max-w-xl mx-auto mt-8 text-lg md:text-xl"
        >
          {heroContent.subtitle}
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4 mt-10"
        >
          <MagneticButton variant="primary">
            {heroContent.cta}
          </MagneticButton>
          <MagneticButton variant="ghost">
            {heroContent.secondaryCta}
          </MagneticButton>
        </motion.div>
      </div>
      
      <div className="grain absolute inset-0 pointer-events-none z-20 opacity-10"></div>
    </section>
  )
}