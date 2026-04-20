'use client'

import { motion } from 'framer-motion'
import { Project } from '@/lib/data'
import { ArrowUpRight } from 'lucide-react'

interface ProjectCardProps {
  project: Project
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 + index * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="group relative bg-zinc-900/20 border border-white/5 rounded-3xl p-8 hover:bg-zinc-900/40 hover:border-white/10 transition-all duration-500"
    >
      <div className="flex justify-between items-start mb-12">
        <div className="flex flex-wrap gap-2">
          {project.categories.map((cat) => (
            <span key={cat} className="text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-500">
              {cat}
            </span>
          ))}
        </div>
        <div className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
          <ArrowUpRight className="w-4 h-4" />
        </div>
      </div>

      <h3 className="text-3xl font-semibold mb-4 group-hover:translate-x-1 transition-transform duration-500">{project.title}</h3>
      <p className="text-zinc-500 text-lg leading-relaxed mb-8 line-clamp-2">
        {project.description}
      </p>

      <div className="aspect-[16/10] w-full bg-zinc-800/30 rounded-2xl overflow-hidden relative border border-white/5">
         <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 via-transparent to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
         <div className="flex items-center justify-center h-full text-zinc-700 font-mono text-xs tracking-widest uppercase">
           Preview
         </div>
      </div>
    </motion.div>
  )
}
