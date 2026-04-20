import { Hero } from '@/components/Hero'
import { ProjectCard } from '@/components/ProjectCard'
import { VerdictCard } from '@/components/VerdictCard'
import { getProjects, getVerdicts } from '@/lib/data'
import { Mail, ExternalLink, User } from 'lucide-react'

export default async function Home() {
  const [projects, verdicts] = await Promise.all([
    getProjects(),
    getVerdicts()
  ])

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <Hero />

      <section className="container mx-auto px-6 py-32 border-t border-white/10">
        <div className="flex justify-between items-end mb-16">
          <h2 className="text-4xl font-bold tracking-tight">Selected Works</h2>
          <span className="text-zinc-500 font-mono text-sm tracking-widest uppercase">Archive (24)</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={project._id} project={project} index={i} />
          ))}
        </div>
      </section>

      <section className="bg-zinc-900/40 border-y border-white/10 py-32">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mb-20">
            <h2 className="text-5xl font-bold tracking-tight mb-8">Verdicts</h2>
            <p className="text-xl text-zinc-400">Critical reviews and industry perspective on the work I deliver.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {verdicts.map((verdict, i) => (
              <VerdictCard key={verdict._id} verdict={verdict} index={i} />
            ))}
          </div>
        </div>
      </section>

      <footer className="container mx-auto px-6 py-32">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="max-w-md">
            <h2 className="text-3xl font-bold mb-6">Let&apos;s build something <br />unforgettable.</h2>
            <p className="text-zinc-500 mb-8">Currently open to selected freelance opportunities and creative partnerships.</p>
            <div className="flex gap-4">
              <a href="#" className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                <ExternalLink className="w-5 h-5" />
              </a>
              <a href="#" className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                <User className="w-5 h-5" />
              </a>
              <a href="mailto:hello@example.com" className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div className="text-right">
             <div className="text-4xl font-bold mb-4">Paris, FR</div>
             <div className="text-zinc-500 font-mono text-sm uppercase tracking-widest">GMT+1 — 10:24 AM</div>
          </div>
        </div>
        <div className="mt-32 pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 opacity-30 text-xs uppercase tracking-widest">
           <div>&copy; 2024 Portfolio Design Lab.</div>
           <div className="flex gap-8">
             <a href="#" className="hover:text-white transition-colors">Legal Notice</a>
             <a href="#" className="hover:text-white transition-colors">Cookies</a>
           </div>
        </div>
      </footer>
    </div>
  )
}
