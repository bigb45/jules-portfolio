'use client'

import { motion } from 'framer-motion'
import { Verdict } from '@/lib/data'
import { Quote, Star } from 'lucide-react'

interface VerdictCardProps {
  verdict: Verdict
  index: number
}

export function VerdictCard({ verdict, index }: VerdictCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.3 + index * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex flex-col justify-between h-full bg-zinc-950 border border-white/5 rounded-3xl p-12 hover:border-white/20 transition-all duration-700 group"
    >
      <div className="absolute top-0 right-0 p-12 opacity-[0.03] group-hover:opacity-10 transition-opacity duration-700">
        <Quote className="w-24 h-24" />
      </div>
      
      <div className="relative z-10">
        <div className="flex gap-1 mb-8">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(verdict.rating) ? 'text-white fill-current' : 'text-white/10'}`} />
          ))}
        </div>
        <p className="text-2xl md:text-3xl font-light italic text-zinc-200 leading-[1.4] mb-12">
          &quot;{verdict.content}&quot;
        </p>
      </div>

      <div className="flex items-center gap-6 relative z-10">
        <div className="w-14 h-14 rounded-2xl bg-zinc-900 flex items-center justify-center font-bold text-xl text-zinc-500 border border-white/5 group-hover:border-white/10 transition-colors">
          {verdict.critic.charAt(0)}
        </div>
        <div>
          <h4 className="font-bold text-lg text-white mb-1">{verdict.critic}</h4>
          <span className="text-sm font-mono uppercase tracking-[0.2em] text-zinc-600">{verdict.role}</span>
        </div>
      </div>
    </motion.div>
  )
}
