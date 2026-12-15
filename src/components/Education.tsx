import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export function Education() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="education"
      ref={ref}
      className={`py-16 border-t border-white/10 scroll-mt-24 transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <div className="space-y-3 mb-10">
        <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
          06 / Education
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-50">
          Academic Background
        </h2>
      </div>

      <div className="max-w-2xl">
        {EDUCATION.map((edu) => (
          <div
            key={edu.degree}
            className="p-6 sm:p-7 rounded-2xl border border-white/10 bg-[#111827]/70 hover:border-cyan-400/40 transition-all flex items-start gap-4"
          >
            <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/25 shrink-0">
              <GraduationCap className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-50 text-base sm:text-lg">{edu.degree}</h3>
              <p className="text-sm text-slate-300 mt-1">{edu.institution}</p>
              <div className="flex flex-wrap items-center gap-2 mt-3">
                <span className="px-2.5 py-0.5 rounded-md text-xs font-mono bg-[#080B12] text-slate-300 border border-white/10">
                  {edu.duration}
                </span>
                {edu.score && (
                  <span className="px-2.5 py-0.5 rounded-md text-xs font-mono bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    {edu.score}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
