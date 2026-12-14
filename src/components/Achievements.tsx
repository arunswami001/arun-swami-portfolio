import { Award, CheckCircle2, Code2, ShieldCheck, Zap } from 'lucide-react';
import { TESTING_HIGHLIGHTS, type TestingHighlight } from '../data/portfolioData';

function renderHighlightIcon(iconName: TestingHighlight['iconName']) {
  switch (iconName) {
    case 'shield':
      return <ShieldCheck className="w-5 h-5 text-emerald-400" />;
    case 'check':
      return <CheckCircle2 className="w-5 h-5 text-sky-400" />;
    case 'code':
      return <Code2 className="w-5 h-5 text-violet-400" />;
    case 'zap':
      return <Zap className="w-5 h-5 text-amber-400" />;
  }
}

export function Achievements() {
  return (
    <section id="achievements" className="py-16 border-t border-white/10 scroll-mt-20">
      <div className="space-y-3 mb-10">
        <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
          05 / Achievements &amp; Testing Highlights
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Measured Quality Impact
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {TESTING_HIGHLIGHTS.map((item) => (
          <div
            key={item.label}
            className="p-6 rounded-xl border border-white/10 bg-zinc-900/40 hover:border-emerald-500/30 transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 rounded-lg bg-white/5 border border-white/10">
                {renderHighlightIcon(item.iconName)}
              </div>
              <Award className="w-4 h-4 text-zinc-600" />
            </div>
            <div className="text-3xl font-bold font-mono text-white tracking-tight">
              {item.metric}
            </div>
            <div className="text-sm font-semibold text-emerald-400 mt-1">{item.label}</div>
            <p className="text-xs text-zinc-400 mt-2 leading-relaxed">{item.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
