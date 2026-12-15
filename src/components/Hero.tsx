import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  Download,
  Eye,
  Github,
  Linkedin,
  Sparkles,
} from 'lucide-react';
import { isLinkedInConfigured, PORTFOLIO_CONFIG } from '../config/portfolioConfig';

interface HeroProps {
  onNavigate: (id: string) => void;
  onResumeAction: () => void;
  resumePdfExists: boolean | null;
}

const HERO_PILLS = ['Playwright', 'TypeScript', 'Selenium', 'API Testing'];

export function Hero({ onNavigate, onResumeAction, resumePdfExists }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PORTFOLIO_CONFIG.roles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative overflow-visible pt-6 pb-8 sm:pt-8 sm:pb-10 lg:pt-10 lg:pb-10"
    >
      {/* Very Slow Ambient Emerald Background Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-[8%] w-[420px] h-[420px] rounded-full bg-emerald-500/10 blur-[120px] animate-ambient-emerald"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 left-[10%] w-[320px] h-[320px] rounded-full bg-cyan-500/[0.06] blur-[110px] animate-ambient-emerald"
      />

      <div className="relative grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* LEFT COLUMN: Bold Headline, Intro & Actions */}
        <div className="md:col-span-7 order-2 md:order-1 relative z-20 md:pr-2 lg:pr-8 xl:pr-12 space-y-4 sm:space-y-5 min-w-0">
          <div className="flex flex-wrap items-center gap-2.5 animate-hero-text">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {PORTFOLIO_CONFIG.experienceBadge}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-xs font-mono">
              <Sparkles className="w-3 h-3" />
              {PORTFOLIO_CONFIG.roles[roleIndex]}
            </span>
          </div>

          <div className="space-y-2 animate-hero-text">
            <p className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.22em] text-emerald-400/90">
              QA AUTOMATION ENGINEER / JUNIOR SDET
            </p>
            <h1 className="text-[1.75rem] sm:text-3xl md:text-[2rem] lg:text-[2.65rem] xl:text-[3.25rem] font-bold tracking-tight text-slate-50 leading-[1.08]">
              <span className="block sm:whitespace-nowrap">Engineering Quality.</span>
              <span className="block mt-1 sm:whitespace-nowrap bg-gradient-to-r from-emerald-400 via-emerald-300 to-cyan-400 bg-clip-text text-transparent">
                Automating Confidence.
              </span>
            </h1>
          </div>

          <p className="text-sm sm:text-base lg:text-[1.05rem] text-slate-300 leading-relaxed max-w-xl animate-hero-text-delay">
            QA Automation Engineer focused on building reliable software through intelligent
            automation, modern testing practices and quality engineering.
          </p>

          <div className="flex flex-wrap gap-2 animate-hero-text-delay">
            {HERO_PILLS.map((pill) => (
              <span
                key={pill}
                className="px-3 py-1 rounded-md text-xs font-mono bg-[#111827]/90 text-slate-200 border border-white/10 hover:border-emerald-500/40 transition-colors"
              >
                {pill}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2 animate-hero-text-delay">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-emerald-500 to-emerald-400 text-slate-950 hover:brightness-110 transition-all shadow-lg shadow-emerald-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              Explore Projects
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onResumeAction}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium bg-[#111827]/85 text-slate-100 border border-white/15 hover:border-cyan-400/45 hover:bg-[#111827] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              {resumePdfExists ? (
                <>
                  <Download className="w-4 h-4 text-emerald-400" />
                  Download Resume
                </>
              ) : (
                <>
                  <Eye className="w-4 h-4 text-cyan-400" />
                  View Resume
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-mono text-slate-400 animate-hero-text-delay">
            <a
              href={PORTFOLIO_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-emerald-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded"
            >
              <Github className="w-4 h-4" />
              GitHub
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            {isLinkedInConfigured && (
              <>
                <span className="text-slate-700">|</span>
                <a
                  href={PORTFOLIO_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-cyan-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Asymmetric Overlapping Portrait Composition */}
        <div className="md:col-span-5 order-1 md:order-2 relative z-10 flex justify-center md:justify-end min-w-0 px-3 sm:px-4 md:px-0 animate-portrait">
          <div className="relative w-[290px] h-[345px] sm:w-[320px] sm:h-[385px] md:w-[320px] md:h-[395px] lg:w-[375px] lg:h-[450px] xl:w-[410px] xl:h-[490px] lg:-ml-6 xl:-ml-8">
            {/* Softened Outer Ambient Emerald & Cyan Aura */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-[2.8rem] bg-gradient-to-tr from-emerald-500/14 via-cyan-500/10 to-transparent blur-3xl opacity-65 pointer-events-none"
            />

            {/* Offset Layer 1: Subtle Diagonal Architectural Emerald Geometric Outline */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -top-3.5 -right-3.5 w-full h-full rounded-tl-[2.6rem] rounded-tr-[1.35rem] rounded-br-[2.6rem] rounded-bl-[1.35rem] border border-emerald-400/18 rotate-2 pointer-events-none"
            >
              <span className="absolute -top-[1px] -right-[1px] w-4 h-4 border-t-2 border-r-2 border-emerald-300/40 rounded-tr-lg" />
              <span className="absolute -bottom-[1px] -left-[1px] w-4 h-4 border-b-2 border-l-2 border-emerald-300/30 rounded-bl-lg" />
            </div>

            {/* Offset Layer 2: Subtle Counter-Rotated Dashed Electric Cyan Geometric Outline */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute top-3.5 -left-3.5 w-full h-full rounded-tl-[1.35rem] rounded-tr-[2.6rem] rounded-br-[1.35rem] rounded-bl-[2.6rem] border border-dashed border-cyan-400/16 -rotate-2 pointer-events-none"
            />

            {/* Offset Layer 3: Subtle Angled Dark Backdrop Plate for 3D Depth */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute inset-0 translate-x-2 translate-y-2 rounded-tl-[2.5rem] rounded-tr-[1.25rem] rounded-br-[2.5rem] rounded-bl-[1.25rem] bg-[#111827]/60 border border-white/[0.07] pointer-events-none"
            />

            {/* Main Asymmetric Portrait Frame */}
            <div className="relative w-full h-full rounded-tl-[2.5rem] rounded-tr-[1.25rem] rounded-br-[2.5rem] rounded-bl-[1.25rem] p-[1.5px] bg-gradient-to-br from-emerald-400/30 via-white/[0.08] to-cyan-400/22 shadow-2xl shadow-black/70">
              <div className="relative w-full h-full rounded-tl-[2.4rem] rounded-tr-[1.15rem] rounded-br-[2.4rem] rounded-bl-[1.15rem] overflow-hidden bg-gradient-to-b from-[#0D1528] via-[#0B1020] to-[#080B12]">
                {/* Subtle Studio Grid Texture Behind Subject */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-20 pointer-events-none"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(148, 163, 184, 0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.12) 1px, transparent 1px)',
                    backgroundSize: '28px 28px',
                  }}
                />

                {/* Softened Dual Emerald & Cyan Rim Lighting Behind Transparent Cutout */}
                <div
                  aria-hidden="true"
                  className="absolute -top-6 -left-10 w-64 h-64 rounded-full bg-emerald-500/14 blur-3xl pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute top-10 -right-10 w-64 h-64 rounded-full bg-cyan-500/12 blur-3xl pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 38%, rgba(16, 185, 129, 0.09) 0%, rgba(6, 182, 212, 0.05) 42%, transparent 72%)',
                  }}
                />

                {/* Real Cutout Portrait (Face, Hair & Clothing Preserved) */}
                <img
                  src={PORTFOLIO_CONFIG.profileImagePath}
                  alt="Arun Swami — QA Automation Engineer and Junior SDET"
                  className="relative z-10 w-full h-full object-cover object-top"
                  loading="eager"
                />

                {/* Soft Lower Fade to Blend Shirt Base into Dark UI */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 z-20 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(8, 11, 18, 0.94) 0%, rgba(8, 11, 18, 0.52) 48%, transparent 100%)',
                  }}
                />

                {/* Bottom Glassmorphic Identity Strip */}
                <div className="absolute inset-x-3.5 bottom-3.5 z-30 rounded-xl border border-white/15 bg-[#080B12]/80 backdrop-blur-md px-3.5 py-2.5 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-white leading-none">
                      {PORTFOLIO_CONFIG.name}
                    </p>
                    <p className="text-[10px] font-mono text-emerald-300 mt-1">
                      QA AUTOMATION ENGINEER
                    </p>
                  </div>
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    SDET
                  </span>
                </div>
              </div>
            </div>

            {/* Floating Technical Labels (edges only — never over face) */}
            <div className="hidden sm:flex items-center gap-1.5 absolute -top-3.5 -left-3 lg:-left-4 z-30 px-3 py-1.5 rounded-lg border border-emerald-500/25 bg-[#0B1020]/90 backdrop-blur-md text-[10px] font-mono text-emerald-300 shadow-lg animate-float-slow pointer-events-none">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              QUALITY ENGINEERING
            </div>

            <div className="hidden lg:flex items-center gap-1.5 absolute top-12 -right-3 xl:-right-5 z-30 px-3 py-1.5 rounded-lg border border-cyan-500/25 bg-[#0B1020]/90 backdrop-blur-md text-[10px] font-mono text-cyan-300 shadow-lg animate-float-delayed pointer-events-none">
              PLAYWRIGHT • SELENIUM
            </div>

            <div className="hidden md:flex items-center gap-1.5 absolute bottom-24 -left-3 lg:-left-4 z-30 px-3 py-1.5 rounded-lg border border-white/12 bg-[#0B1020]/90 backdrop-blur-md text-[10px] font-mono text-slate-200 shadow-lg animate-float-slow pointer-events-none">
              AUTOMATION MINDSET
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator (Fully Visible Within Hero Viewport) */}
      <div className="mt-6 sm:mt-8 flex justify-center">
        <button
          type="button"
          onClick={() => onNavigate('about')}
          aria-label="Scroll to About section"
          className="group inline-flex flex-col items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-mono text-slate-400 hover:text-emerald-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          <span>Scroll to explore</span>
          <span className="w-6 h-6 rounded-full border border-white/15 group-hover:border-emerald-400/50 flex items-center justify-center transition-colors">
            <ChevronDown className="w-3.5 h-3.5 animate-float-slow" />
          </span>
        </button>
      </div>
    </section>
  );
}
