import { ArrowUpRight, CheckCircle2, ChevronRight, Download, Eye, Github, Linkedin } from 'lucide-react';
import { isLinkedInConfigured, PORTFOLIO_CONFIG } from '../config/portfolioConfig';

interface HeroProps {
  onNavigate: (id: string) => void;
  onResumeAction: () => void;
  resumePdfExists: boolean | null;
}

export function Hero({ onNavigate, onResumeAction, resumePdfExists }: HeroProps) {
  return (
    <section id="hero" className="pt-14 pb-16 sm:pt-24 sm:pb-24">
      <div className="grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-6 min-w-0">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{PORTFOLIO_CONFIG.experienceBadge}</span>
          </div>

          <div className="space-y-3">
            <p className="text-xs sm:text-sm font-mono uppercase tracking-wider text-zinc-400">
              {PORTFOLIO_CONFIG.title}
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.12]">
              Building Quality Software Through{' '}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400 bg-clip-text text-transparent">
                Intelligent Test Automation.
              </span>
            </h1>
          </div>

          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl">
            QA Automation Engineer specializing in Playwright, TypeScript, Selenium, API Testing,
            and Quality Engineering.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-emerald-500 text-zinc-950 hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              View My Projects
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onResumeAction}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium bg-white/5 text-zinc-100 border border-white/15 hover:bg-white/10 hover:border-white/25 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              {resumePdfExists ? (
                <>
                  <Download className="w-4 h-4 text-emerald-400" />
                  Download Resume
                </>
              ) : (
                <>
                  <Eye className="w-4 h-4 text-sky-400" />
                  View Resume
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              Contact Me
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-mono text-zinc-400">
            <a
              href={PORTFOLIO_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-emerald-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded"
            >
              <Github className="w-4 h-4" />
              github.com/{PORTFOLIO_CONFIG.githubUsername}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            {isLinkedInConfigured && (
              <>
                <span className="text-zinc-700">|</span>
                <a
                  href={PORTFOLIO_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-sky-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn Profile
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 min-w-0">
          <div className="rounded-xl border border-white/10 bg-[#0d1117]/90 shadow-2xl overflow-hidden backdrop-blur-md">
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/[0.02]">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
              </div>
              <span className="text-[11px] font-mono text-zinc-400">qa-profile.spec.ts</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
                PASS
              </span>
            </div>
            <div className="p-5 font-mono text-xs space-y-3 text-zinc-300">
              <div className="text-zinc-500">// Recruiter 30-second verification</div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>
                    <span className="text-zinc-400">role:</span>{' '}
                    <span className="text-white">QA Automation / Junior SDET</span>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>
                    <span className="text-zinc-400">frameworks:</span>{' '}
                    <span className="text-emerald-300">Playwright, Selenium, TestNG</span>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>
                    <span className="text-zinc-400">languages:</span>{' '}
                    <span className="text-sky-300">TypeScript, Java, Python, SQL</span>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>
                    <span className="text-zinc-400">api_&_db:</span>{' '}
                    <span className="text-violet-300">Postman, REST Assured, MySQL</span>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>
                    <span className="text-zinc-400">flagship_build:</span>{' '}
                    <span className="text-amber-300">RecruitFlow (FastAPI + React)</span>
                  </span>
                </div>
              </div>
              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-zinc-400">
                <span>TMS Suite Optimization</span>
                <span className="text-emerald-400 font-semibold">~19s runtime</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
