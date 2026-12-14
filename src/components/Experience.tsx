import { Briefcase, ChevronRight, Clock } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export function Experience() {
  return (
    <section id="experience" className="py-16 border-t border-white/10 scroll-mt-20">
      <div className="space-y-3 mb-10">
        <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
          03 / Professional Experience
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Hands-On Industry Experience
        </h2>
      </div>

      <div className="space-y-6">
        {EXPERIENCES.map((exp) => (
          <div
            key={exp.id}
            className="p-6 sm:p-8 rounded-xl border border-white/10 bg-zinc-900/40 hover:border-white/20 transition-all"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-4 border-b border-white/10">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 mt-0.5 shrink-0">
                  <Briefcase className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{exp.role}</h3>
                  <p className="text-sm text-emerald-400 font-medium">{exp.company}</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-300 bg-white/5 px-3 py-1 rounded-md border border-white/10 w-fit">
                <Clock className="w-3.5 h-3.5 text-zinc-400" />
                {exp.duration}
              </span>
            </div>

            <ul className="space-y-2.5 mb-5">
              {exp.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-300">
                  <ChevronRight className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2">
              {exp.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-zinc-800/80 text-zinc-300 border border-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
