import { useState } from 'react';
import { Code2, Database, Globe, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategoryData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

function renderSkillIcon(iconName: SkillCategoryData['iconName']) {
  switch (iconName) {
    case 'code':
      return <Code2 className="w-5 h-5 text-emerald-400" />;
    case 'globe':
      return <Globe className="w-5 h-5 text-cyan-400" />;
    case 'database':
      return <Database className="w-5 h-5 text-emerald-300" />;
    case 'wrench':
      return <Wrench className="w-5 h-5 text-cyan-300" />;
  }
}

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const { ref, visible } = useReveal();

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selectedCategory);

  return (
    <section
      id="skills"
      ref={ref}
      className={`py-16 border-t border-white/10 scroll-mt-24 transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div className="space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
            02 / Technical Skills
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-50">
            Core Testing &amp; Automation Stack
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Skill Categories">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
              selectedCategory === 'all'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : 'bg-[#111827]/70 text-slate-400 border border-white/10 hover:text-white'
            }`}
          >
            All
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                selectedCategory === cat.id
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'bg-[#111827]/70 text-slate-400 border border-white/10 hover:text-white'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {visibleCategories.map((category) => (
          <div
            key={category.id}
            className="p-6 rounded-2xl border border-white/10 bg-[#111827]/70 hover:border-emerald-500/40 hover:bg-[#111827] transition-all"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 rounded-xl bg-[#080B12] border border-white/10 shrink-0">
                {renderSkillIcon(category.iconName)}
              </div>
              <div>
                <h3 className="font-semibold text-slate-50 text-base">{category.title}</h3>
                <p className="text-xs text-slate-400">{category.description}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 rounded-lg text-xs font-mono bg-[#080B12]/80 text-slate-200 border border-white/10 hover:border-cyan-400/40 hover:text-cyan-300 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
