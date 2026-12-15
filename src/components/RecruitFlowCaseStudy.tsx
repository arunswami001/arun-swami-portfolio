import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  Database,
  ExternalLink,
  FileText,
  FlaskConical,
  GitBranch,
  Github,
  Layers,
  Lock,
  Mail,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const RECRUITFLOW_REPO_URL = 'https://github.com/arunswami001/recruitflow';

const RECRUITFLOW_TECH = [
  'React',
  'TypeScript',
  'Vite',
  'Tailwind CSS',
  'Python',
  'FastAPI',
  'SQLite',
  'Playwright',
  'AI-Assisted Tailoring',
];

const KEY_FEATURES = [
  {
    title: 'Job Discovery',
    icon: Search,
    mode: 'Live Local',
    description:
      'Aggregates roles from Greenhouse, Lever, Ashby, RSS feeds, and manual job entries into a single normalized queue.',
  },
  {
    title: 'Resume Management',
    icon: FileText,
    mode: 'Live Local',
    description:
      'Supports PDF and DOCX uploads with structured parsing of experience, skills, and project metadata.',
  },
  {
    title: 'Resume Matching',
    icon: Sparkles,
    mode: 'Live Local',
    description:
      'Explainable skill-based matching that surfaces why a role aligns with your stored resume profile.',
  },
  {
    title: 'AI Resume Tailoring',
    icon: Layers,
    mode: 'Live Local',
    description:
      'Generates tailored drafts with side-by-side comparison, manual approval before saving, and PDF/DOCX export.',
  },
  {
    title: 'Application Tracking',
    icon: Activity,
    mode: 'Live Local',
    description:
      'Tracks applications across Saved, Applied, Screening, Interview, Offer, Rejected, and custom follow-up states.',
  },
  {
    title: 'Quick Apply (Dry-Run)',
    icon: Mail,
    mode: 'Dry-Run / Safe',
    description:
      'Renders recruiter email previews and runs dry-run validation checks; real email sending is strictly disabled.',
  },
  {
    title: 'Automation Center',
    icon: Bot,
    mode: 'Demo / Simulated',
    description:
      'Provides workflow status monitoring and simulated automation controls without performing autonomous submissions.',
  },
  {
    title: 'Analytics Dashboard',
    icon: BarChart3,
    mode: 'Demo / Simulated',
    description:
      'Visualizes job search funnel activity and response trends with clearly labelled demo/simulated data where applicable.',
  },
];

const ARCHITECTURE_LAYERS = [
  {
    step: '01 / PRESENTATION',
    title: 'React + TypeScript + Vite Frontend',
    icon: Layers,
    details:
      'Modular CRM views (Discovery, Resumes, Tailoring Diff, Tracker, Quick Apply Preview, Analytics) with strict TypeScript contracts and explicit Live vs. Demo indicators.',
  },
  {
    step: '02 / API & SAFETY',
    title: 'Python FastAPI Backend',
    icon: Server,
    details:
      'REST endpoints for ingestion, PDF/DOCX parsing, skill scoring, AI draft generation, schema validation, and server-side dry-run enforcement.',
  },
  {
    step: '03 / PERSISTENCE',
    title: 'SQLite Database',
    icon: Database,
    details:
      'Local relational storage for discovered jobs, parsed resume profiles, tailored revisions, application statuses, and dry-run audit logs.',
  },
];

const WORKFLOW_STEPS = [
  '1. Discover & Normalize Jobs',
  '2. Parse Resume & Score Match',
  '3. AI Tailor + Manual Approval',
  '4. Track Status & Dry-Run Preview',
];

const QA_ACHIEVEMENTS = [
  {
    title: 'End-to-End Testing (Playwright)',
    detail:
      'Automated browser tests covering core user journeys across discovery, resume upload, tailoring comparison, and application status updates.',
  },
  {
    title: 'API & Contract Validation',
    detail:
      'FastAPI endpoint tests verifying request schemas, status codes, error handling, and response payloads across backend routes.',
  },
  {
    title: 'Strict Safety & Dry-Run Controls',
    detail:
      'Server-side and UI guards ensuring Quick Apply operates strictly in preview/dry-run mode—preventing real email dispatch or automatic application submission.',
  },
  {
    title: 'Data Integrity & CI/CD Checks',
    detail:
      'Input validation for PDF/DOCX uploads, normalized job records in SQLite, and automated lint, typecheck, and test runs in CI workflows.',
  },
];

const CHALLENGES = [
  {
    challenge: 'Preventing accidental email sends or auto-submissions',
    solution:
      'Enforced dry-run validation at both the UI preview layer and FastAPI backend, disabling real outbound email dispatch inside RecruitFlow.',
  },
  {
    challenge: 'Normalizing inconsistent job board formats',
    solution:
      'Built source-specific adapters for Greenhouse, Lever, Ashby, RSS, and manual entries that map external fields into a unified SQLite schema.',
  },
  {
    challenge: 'Keeping AI-tailored resumes accurate and trustworthy',
    solution:
      'Added a side-by-side comparison view requiring explicit manual approval before any tailored draft can be exported to PDF or DOCX.',
  },
  {
    challenge: 'Separating live local state from demo visualizations',
    solution:
      'Clearly labelled Live Local CRM modules versus Demo/Simulated controls and analytics datasets so recruiters and users never confuse simulated metrics with live data.',
  },
];

const OUTCOMES = [
  'Consolidated fragmented job discovery, resume tailoring, and application tracking into one structured local-first CRM.',
  'Practiced full-stack QA engineering: designing testable FastAPI boundaries, Playwright E2E flows, and safety-first dry-run validation.',
  'Gained hands-on experience connecting React/TypeScript UIs with Python document parsing, explainable matching logic, and SQLite persistence.',
];

export function RecruitFlowCaseStudy() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="recruitflow-case-study"
      ref={ref}
      className={`py-16 border-t border-white/10 scroll-mt-24 transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      {/* 1. PROJECT HERO */}
      <div className="p-6 sm:p-8 lg:p-10 rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-[#111827]/95 via-[#0B1020] to-emerald-950/20 shadow-2xl mb-10">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
                Flagship Case Study
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                Full-Stack + QA Automation
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/25">
                <Lock className="w-3 h-3" />
                Dry-Run Safe (No Auto-Send)
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-50">
              RecruitFlow — Intelligent Job Search CRM
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              An end-to-end local-first Job Search CRM unifying multi-source job discovery,
              structured resume parsing, explainable skill matching, AI-assisted tailoring with
              manual approval, and dry-run validated outreach—tested with Playwright and FastAPI
              automated checks.
            </p>
          </div>

          <a
            href={RECRUITFLOW_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold bg-[#080B12] text-emerald-300 border border-emerald-500/35 hover:border-emerald-400 hover:bg-emerald-500/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 shrink-0"
          >
            <Github className="w-4 h-4" />
            GitHub Repository
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
          {RECRUITFLOW_TECH.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-md text-xs font-mono bg-[#080B12]/80 text-slate-200 border border-white/10"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* 2. THE PROBLEM & 3. THE SOLUTION */}
      <div className="grid md:grid-cols-2 gap-6 mb-10">
        <div className="p-6 rounded-2xl border border-white/10 bg-[#111827]/70 space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/25">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-50">The Problem</h3>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            Managing a technical job search across disconnected tools creates constant friction:
            roles are scattered across Greenhouse, Lever, Ashby, and RSS feeds, tailored resume
            versions drift across folders, spreadsheets go stale, and manual follow-ups are easy
            to miss or duplicate.
          </p>
        </div>

        <div className="p-6 rounded-2xl border border-emerald-500/25 bg-[#111827]/70 space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/25">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-50">The Solution</h3>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            RecruitFlow consolidates discovery, resume parsing, explainable matching, AI-assisted
            tailoring, and status tracking into one local-first platform. Live local workflows
            run against SQLite, while Quick Apply enforces dry-run validation (real email sending
            disabled) and simulated automation/analytics views are clearly labelled.
          </p>
        </div>
      </div>

      {/* 4. KEY FEATURES */}
      <div className="mb-10">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 block">
              Platform Capabilities
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-50">Key Features</h3>
          </div>
          <span className="text-xs font-mono text-slate-400">
            Live local features &amp; clearly labelled demo/dry-run modules
          </span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {KEY_FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="p-5 rounded-xl border border-white/10 bg-[#111827]/75 hover:border-emerald-500/35 transition-colors space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="p-2 rounded-lg bg-[#080B12] border border-white/10">
                    <Icon className="w-4 h-4 text-emerald-400" />
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-mono border ${
                      feat.mode === 'Live Local'
                        ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
                        : feat.mode === 'Dry-Run / Safe'
                          ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/25'
                          : 'bg-slate-800/80 text-slate-300 border-white/10'
                    }`}
                  >
                    {feat.mode}
                  </span>
                </div>
                <h4 className="text-sm font-semibold text-slate-50">{feat.title}</h4>
                <p className="text-xs text-slate-300 leading-relaxed">{feat.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. ARCHITECTURE */}
      <div className="p-6 sm:p-8 rounded-2xl border border-white/10 bg-[#111827]/70 mb-10">
        <div className="mb-6">
          <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 block">
            System Design
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-slate-50">
            Architecture &amp; End-to-End Workflow
          </h3>
        </div>

        <div className="grid lg:grid-cols-3 gap-4 mb-6">
          {ARCHITECTURE_LAYERS.map((layer, index) => {
            const Icon = layer.icon;
            return (
              <div
                key={layer.step}
                className="relative p-5 rounded-xl bg-[#080B12]/85 border border-emerald-500/20 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono text-emerald-400">{layer.step}</span>
                  <Icon className="w-4 h-4 text-cyan-400" />
                </div>
                <h4 className="text-sm font-semibold text-slate-100">{layer.title}</h4>
                <p className="text-xs text-slate-300 leading-relaxed">{layer.details}</p>
                {index < ARCHITECTURE_LAYERS.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="hidden lg:block w-4 h-4 text-emerald-400/70 absolute -right-3 top-1/2 -translate-y-1/2 z-10 bg-[#0B1020] rounded-full"
                  />
                )}
              </div>
            );
          })}
        </div>

        <div className="p-4 rounded-xl bg-[#080B12]/70 border border-white/10">
          <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block mb-3">
            Primary Workflow
          </span>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {WORKFLOW_STEPS.map((step) => (
              <div
                key={step}
                className="px-3 py-2.5 rounded-lg bg-[#111827]/80 border border-white/10 text-xs font-mono text-slate-200"
              >
                {step}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 6. QA & ENGINEERING ACHIEVEMENTS + 7. CHALLENGES & SOLUTIONS */}
      <div className="grid lg:grid-cols-2 gap-6 mb-10">
        <div className="p-6 rounded-2xl border border-emerald-500/25 bg-[#111827]/70 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/25">
              <FlaskConical className="w-4 h-4 text-emerald-400" />
            </div>
            <h3 className="text-lg font-bold text-slate-50">
              QA &amp; Engineering Achievements
            </h3>
          </div>
          <div className="space-y-3">
            {QA_ACHIEVEMENTS.map((item) => (
              <div
                key={item.title}
                className="p-3.5 rounded-xl bg-[#080B12]/75 border border-white/10 space-y-1"
              >
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <h4 className="text-sm font-semibold text-slate-100">{item.title}</h4>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed pl-6">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-2xl border border-white/10 bg-[#111827]/70 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/25">
              <Wrench className="w-4 h-4 text-cyan-400" />
            </div>
            <h3 className="text-lg font-bold text-slate-50">Challenges &amp; Solutions</h3>
          </div>
          <div className="space-y-3">
            {CHALLENGES.map((item) => (
              <div
                key={item.challenge}
                className="p-3.5 rounded-xl bg-[#080B12]/75 border border-white/10 space-y-1"
              >
                <p className="text-xs font-mono text-cyan-300">{item.challenge}</p>
                <p className="text-xs text-slate-300 leading-relaxed">{item.solution}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 8. TECHNOLOGY STACK & 9. PROJECT OUTCOMES */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 p-6 rounded-2xl border border-white/10 bg-[#111827]/70 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-[#080B12] border border-white/10">
              <GitBranch className="w-4 h-4 text-emerald-400" />
            </div>
            <h3 className="text-lg font-bold text-slate-50">Technology Stack</h3>
          </div>
          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="p-3 rounded-xl bg-[#080B12]/75 border border-white/10">
              <span className="text-emerald-400 font-mono block mb-1">Frontend</span>
              <span className="text-slate-200">React, TypeScript, Vite, Tailwind CSS</span>
            </div>
            <div className="p-3 rounded-xl bg-[#080B12]/75 border border-white/10">
              <span className="text-cyan-400 font-mono block mb-1">Backend</span>
              <span className="text-slate-200">Python, FastAPI</span>
            </div>
            <div className="p-3 rounded-xl bg-[#080B12]/75 border border-white/10">
              <span className="text-emerald-400 font-mono block mb-1">Database</span>
              <span className="text-slate-200">SQLite</span>
            </div>
            <div className="p-3 rounded-xl bg-[#080B12]/75 border border-white/10">
              <span className="text-cyan-400 font-mono block mb-1">QA &amp; AI</span>
              <span className="text-slate-200">Playwright, Automated API Tests, AI Tailoring</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 p-6 rounded-2xl border border-emerald-500/25 bg-[#111827]/70 space-y-4">
          <h3 className="text-lg font-bold text-slate-50">Project Outcomes &amp; Learnings</h3>
          <ul className="space-y-2.5">
            {OUTCOMES.map((outcome) => (
              <li key={outcome} className="flex items-start gap-2.5 text-sm text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
