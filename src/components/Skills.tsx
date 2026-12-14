import { CheckCircle2, Code2, Database, Globe, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategoryData } from '../data/portfolioData';

function renderSkillIcon(iconName: SkillCategoryData['iconName']) {
  switch (iconName) {
    case 'code':
      return <Code2 className="w-5 h-5 text-emerald-400" />;
    case 'check':
      return <CheckCircle2 className="w-5 h-5 text-sky-400" />;
    case 'globe':
      return <Globe className="w-5 h-5 text-violet-400" />;
    case 'database':
      return <Database className="w-5 h-5 text-amber-400" />;
    case 'wrench':
      return <Wrench className="w-5 h-5 text-rose-400" />;
  }
}

export function Skills() {
  return (
    <section id="skills" className="py-16 border-t border-white/10 scroll-mt-20">
      <div className="space-y-3 mb-10">
        <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
          02 / Technical Skills
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Core Testing &amp; Automation Stack
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {SKILL_CATEGORIES.map((category) => (
          <div
            key={category.id}
            className="p-6 rounded-xl border border-white/10 bg-zinc-900/40 hover:border-emerald-500/30 hover:bg-zinc-900/60 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-white/5 border border-white/10">
                  {renderSkillIcon(category.iconName)}
                </div>
                <div>
                  <h3 className="font-semibold text-white text-base">{category.title}</h3>
                  <p className="text-xs text-zinc-400">{category.description}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-4">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/[0.04] text-zinc-200 border border-white/10 hover:border-emerald-500/40 hover:text-emerald-300 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
