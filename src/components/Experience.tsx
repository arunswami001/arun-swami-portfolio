import { useState } from 'react';
import { Briefcase, ChevronDown, ChevronRight, Clock } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export function Experience() {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    devnagri: true,
    viarsh: true,
  });
  const { ref, visible } = useReveal();

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="experience"
      ref={ref}
      className={`py-16 border-t border-white/10 scroll-mt-24 transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <div className="space-y-3 mb-10">
        <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
          03 / Professional Experience
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-50">
          Career Timeline
        </h2>
      </div>

      {/* Vertical Animated Timeline */}
      <div className="relative pl-6 sm:pl-8 space-y-8 before:content-[''] before:absolute before:left-[11px] sm:before:left-[15px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-emerald-400/70 before:via-cyan-400/40 before:to-transparent">
        {EXPERIENCES.map((exp) => {
          const isOpen = Boolean(expandedIds[exp.id]);
          return (
            <div key={exp.id} className="relative">
              {/* Timeline Node */}
              <span
                aria-hidden="true"
                className="absolute -left-6 sm:-left-8 top-6 w-6 h-6 rounded-full bg-[#080B12] border-2 border-emerald-400 flex items-center justify-center shadow-md shadow-emerald-500/30"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
              </span>

              <div className="p-6 sm:p-7 rounded-2xl border border-white/10 bg-[#111827]/70 hover:border-emerald-500/35 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-4 border-b border-white/10">
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 shrink-0">
                      <Briefcase className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-50">{exp.role}</h3>
                      <p className="text-sm text-emerald-400 font-medium">{exp.company}</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-300 bg-[#080B12]/80 px-3 py-1 rounded-lg border border-white/10 w-fit">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" />
                    {exp.duration}
                  </span>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed mb-4">{exp.summary}</p>

                <button
                  type="button"
                  onClick={() => toggleExpand(exp.id)}
                  aria-expanded={isOpen}
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-300 hover:text-cyan-200 mb-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                  {isOpen ? 'Hide detailed contributions' : 'Show detailed contributions'}
                </button>

                {isOpen && (
                  <ul className="space-y-2 mb-5">
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <ChevronRight className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="flex flex-wrap gap-2">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#080B12]/80 text-slate-300 border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
