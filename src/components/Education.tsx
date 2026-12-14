import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export function Education() {
  return (
    <section id="education" className="py-16 border-t border-white/10 scroll-mt-20">
      <div className="space-y-3 mb-10">
        <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
          06 / Education
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Academic Background
        </h2>
      </div>

      <div className="max-w-2xl">
        {EDUCATION.map((edu) => (
          <div
            key={edu.degree}
            className="p-6 rounded-xl border border-white/10 bg-zinc-900/40 flex items-start gap-4"
          >
            <div className="p-2.5 rounded-lg bg-sky-500/10 border border-sky-500/20 shrink-0">
              <GraduationCap className="w-5 h-5 text-sky-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white text-base">{edu.degree}</h3>
              <p className="text-sm text-zinc-400 mt-1">{edu.institution}</p>
              {edu.score && (
                <span className="inline-block mt-3 px-2.5 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                  {edu.score}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
