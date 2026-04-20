'use client'

import { motion } from 'framer-motion'

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-block text-sm font-medium tracking-widest uppercase mb-4 opacity-50">
            Portfolio 2024
          </span>
          <h1 className="text-6xl md:text-[10rem] font-bold tracking-tight leading-[0.9] mb-12">
            Visual <br />
            Harmony
          </h1>
          <div className="flex flex-col md:flex-row items-end justify-between gap-12">
            <p className="max-w-xl text-lg md:text-2xl text-zinc-400 leading-relaxed">
              Specializing in the intersection of thoughtful design and high-performance engineering.
            </p>
            <div className="hidden md:block w-32 h-[1px] bg-white/20 mb-4" />
          </div>
        </motion.div>
      </div>

      {/* Decorative gradient blur */}
      <div className="absolute top-1/2 -right-20 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-[140px] pointer-events-none animate-pulse" />
      <div className="absolute top-1/4 -left-20 w-[400px] h-[400px] bg-purple-500/20 rounded-full blur-[120px] pointer-events-none animate-pulse" style={{ animationDelay: '2s' }} />
    </section>
  )
}
