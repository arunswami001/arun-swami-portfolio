import { useEffect, useState } from 'react';
import { CheckCircle2, Play, RotateCcw, SkipForward, Terminal, XCircle } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

type TestStatus = 'passed' | 'failed' | 'skipped';

interface SimulatedSpec {
  id: number;
  suite: string;
  name: string;
  duration: string;
  status: TestStatus;
}

const SIMULATED_SPECS: SimulatedSpec[] = [
  { id: 1, suite: 'tms-workflow.spec.ts', name: 'Customer creation & filter reset', duration: '1.8s', status: 'passed' },
  { id: 2, suite: 'tms-workflow.spec.ts', name: 'Vendor onboarding & job assignment', duration: '2.4s', status: 'passed' },
  { id: 3, suite: 'tms-workflow.spec.ts', name: 'Invoice generation & checklist state', duration: '2.1s', status: 'passed' },
  { id: 4, suite: 'api-validation.spec.ts', name: 'GET /jobs pagination & status 200', duration: '0.4s', status: 'passed' },
  { id: 5, suite: 'api-validation.spec.ts', name: 'POST /auth token expiry boundary', duration: '0.6s', status: 'failed' },
  { id: 6, suite: 'recruitflow.spec.ts', name: 'Duplicate job detection & matching', duration: '1.1s', status: 'passed' },
  { id: 7, suite: 'recruitflow.spec.ts', name: 'AI resume tailoring human-review gate', duration: '1.5s', status: 'passed' },
  { id: 8, suite: 'seo-audit.spec.ts', name: 'Staging URL robots.txt & canonical', duration: '0.9s', status: 'failed' },
  { id: 9, suite: 'voicebot.spec.ts', name: 'Multilingual fallback audio prompt', duration: '0.0s', status: 'skipped' },
];

export function QATestingDashboard() {
  const [filter, setFilter] = useState<'all' | TestStatus>('all');
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(100);
  const { ref, visible } = useReveal();

  useEffect(() => {
    if (!isRunning) return;
    setProgress(8);
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsRunning(false);
          return 100;
        }
        return prev + 23;
      });
    }, 220);
    return () => clearInterval(interval);
  }, [isRunning]);

  const filteredSpecs =
    filter === 'all' ? SIMULATED_SPECS : SIMULATED_SPECS.filter((s) => s.status === filter);

  return (
    <section
      aria-label="Simulated Playwright Test Execution Demo"
      ref={ref}
      className={`py-16 border-t border-white/10 transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <div className="space-y-3 mb-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
            Interactive QA Demo
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/25">
            SIMULATED DEMO • Illustrative UI Only
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-50">
          Simulated Playwright Test Runner
        </h2>
        <p className="text-sm text-slate-400 max-w-2xl">
          An illustrative front-end demonstration of how I structure Playwright test execution,
          status reporting, and failure triage. This is a simulated demo and is not connected to a
          live test server.
        </p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#0B1020]/90 shadow-2xl overflow-hidden">
        {/* Terminal Top Bar */}
        <div className="px-4 sm:px-6 py-3.5 border-b border-white/10 bg-[#111827]/80 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Terminal className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-mono text-slate-200">
              npx playwright test --reporter=list
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsRunning(true)}
              disabled={isRunning}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 disabled:opacity-60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <Play className="w-3.5 h-3.5" />
              {isRunning ? 'Simulating...' : 'Run Simulated Suite'}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsRunning(false);
                setProgress(100);
                setFilter('all');
              }}
              aria-label="Reset simulated demo"
              className="p-1.5 rounded-lg text-slate-400 hover:text-white bg-white/5 border border-white/10"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-1 w-full bg-white/5">
          <div
            className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-200"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>

        {/* Summary Counters */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 sm:p-6 border-b border-white/10">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`p-3.5 rounded-xl border text-left transition-all ${
              filter === 'all'
                ? 'bg-white/[0.06] border-white/25'
                : 'bg-[#080B12]/60 border-white/10 hover:border-white/20'
            }`}
          >
            <span className="text-[11px] font-mono text-slate-400 block">TOTAL TESTS</span>
            <span className="text-2xl font-bold font-mono text-slate-50">24</span>
          </button>
          <button
            type="button"
            onClick={() => setFilter('passed')}
            className={`p-3.5 rounded-xl border text-left transition-all ${
              filter === 'passed'
                ? 'bg-emerald-500/15 border-emerald-500/40'
                : 'bg-[#080B12]/60 border-white/10 hover:border-emerald-500/30'
            }`}
          >
            <span className="text-[11px] font-mono text-emerald-400 block">PASSED</span>
            <span className="text-2xl font-bold font-mono text-emerald-300">21</span>
          </button>
          <button
            type="button"
            onClick={() => setFilter('failed')}
            className={`p-3.5 rounded-xl border text-left transition-all ${
              filter === 'failed'
                ? 'bg-rose-500/15 border-rose-500/40'
                : 'bg-[#080B12]/60 border-white/10 hover:border-rose-500/30'
            }`}
          >
            <span className="text-[11px] font-mono text-rose-400 block">FAILED</span>
            <span className="text-2xl font-bold font-mono text-rose-300">2</span>
          </button>
          <button
            type="button"
            onClick={() => setFilter('skipped')}
            className={`p-3.5 rounded-xl border text-left transition-all ${
              filter === 'skipped'
                ? 'bg-amber-500/15 border-amber-500/40'
                : 'bg-[#080B12]/60 border-white/10 hover:border-amber-500/30'
            }`}
          >
            <span className="text-[11px] font-mono text-amber-400 block">SKIPPED</span>
            <span className="text-2xl font-bold font-mono text-amber-300">1</span>
          </button>
        </div>

        {/* Spec Output List */}
        <div className="p-4 sm:p-6 space-y-2 font-mono text-xs">
          {filteredSpecs.map((spec) => (
            <div
              key={spec.id}
              className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg bg-[#080B12]/70 border border-white/5"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                {spec.status === 'passed' && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                )}
                {spec.status === 'failed' && <XCircle className="w-4 h-4 text-rose-400 shrink-0" />}
                {spec.status === 'skipped' && (
                  <SkipForward className="w-4 h-4 text-amber-400 shrink-0" />
                )}
                <span className="text-slate-500 hidden sm:inline">{spec.suite}</span>
                <span className="text-slate-200 truncate">{spec.name}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-slate-500">{spec.duration}</span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] uppercase ${
                    spec.status === 'passed'
                      ? 'bg-emerald-500/15 text-emerald-300'
                      : spec.status === 'failed'
                      ? 'bg-rose-500/15 text-rose-300'
                      : 'bg-amber-500/15 text-amber-300'
                  }`}
                >
                  {spec.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
