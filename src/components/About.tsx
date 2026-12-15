import { Cpu, ShieldCheck, Target, TrendingUp } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

export function About() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="about"
      ref={ref}
      className={`py-16 border-t border-white/10 scroll-mt-24 transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <div className="space-y-3 mb-10">
        <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
          01 / About Me
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-50">
          Engineering Reliability Into Every Release
        </h2>
      </div>

      {/* Asymmetric Bento Grid */}
      <div className="grid lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border border-white/10 bg-[#111827]/70 backdrop-blur-md hover:border-emerald-500/40 transition-all space-y-4">
          <div className="flex items-center gap-2.5 text-emerald-400">
            <ShieldCheck className="w-5 h-5" />
            <span className="text-xs font-mono uppercase tracking-wider">QA Automation Focus</span>
          </div>
          <p className="text-slate-200 leading-relaxed text-base">
            Quality Assurance Engineer with{' '}
            <span className="text-emerald-400 font-semibold">1.5+ years of experience</span> in
            manual testing, automation testing, API testing, web application testing, and
            end-to-end test automation. Experienced in developing automation frameworks using{' '}
            <span className="text-white font-medium">
              Playwright, TypeScript, Selenium, Java, and TestNG
            </span>
            .
          </p>
          <p className="text-slate-400 leading-relaxed text-sm">
            Skilled in validating REST APIs, database testing, regression testing, test case design,
            defect tracking, and CI/CD workflows.
          </p>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl border border-white/10 bg-gradient-to-br from-[#111827]/80 to-[#0B1020]/90 hover:border-cyan-400/40 transition-all flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 text-cyan-400">
              <Target className="w-5 h-5" />
              <span className="text-xs font-mono uppercase tracking-wider">Career Objective</span>
            </div>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Interested in building reliable software products through effective test automation,
              quality engineering, and continuous improvement across fast-moving engineering teams.
            </p>
          </div>
          <div className="pt-4 border-t border-white/10 flex flex-wrap gap-2">
            <span className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/25">
              QA Automation Engineer
            </span>
            <span className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/25">
              Junior SDET
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 rounded-2xl border border-white/10 bg-[#111827]/70 hover:border-emerald-500/35 transition-all space-y-3">
          <div className="flex items-center gap-2.5 text-emerald-400">
            <Cpu className="w-5 h-5" />
            <span className="text-xs font-mono uppercase tracking-wider">Technical Interests</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              'E2E Test Architecture',
              'API & DB Validation',
              'AI / GenAI & DocumentAI QA',
              'VoiceBot Testing',
              'CI/CD Quality Gates',
              'Full-Stack Tooling',
            ].map((item) => (
              <span
                key={item}
                className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/[0.04] text-slate-200 border border-white/10"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 p-6 rounded-2xl border border-white/10 bg-[#111827]/70 hover:border-cyan-400/35 transition-all space-y-4">
          <div className="flex items-center gap-2.5 text-cyan-400">
            <TrendingUp className="w-5 h-5" />
            <span className="text-xs font-mono uppercase tracking-wider">
              Verified Engineering Highlights
            </span>
          </div>
          <div className="grid sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl bg-[#080B12]/70 border border-white/10">
              <span className="text-xl font-bold font-mono text-emerald-400 block">~98%</span>
              <span className="text-xs text-slate-300">Scope Coverage (Viarsh)</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#080B12]/70 border border-white/10">
              <span className="text-xl font-bold font-mono text-cyan-400 block">~19s</span>
              <span className="text-xs text-slate-300">TMS Suite Execution</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#080B12]/70 border border-white/10">
              <span className="text-xl font-bold font-mono text-emerald-300 block">95.88%</span>
              <span className="text-xs text-slate-300">SEO Audit Pass (97 URLs)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
