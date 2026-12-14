import { Download, Eye } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';

interface ResumeSectionProps {
  onOpenResume: () => void;
  resumePdfExists: boolean | null;
}

export function ResumeSection({ onOpenResume, resumePdfExists }: ResumeSectionProps) {
  return (
    <section id="resume" className="py-16 border-t border-white/10 scroll-mt-20">
      <div className="p-8 sm:p-10 rounded-2xl border border-white/10 bg-gradient-to-r from-zinc-900/80 via-zinc-900/50 to-emerald-950/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
            08 / Resume
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Ready for Your QA &amp; SDET Team
          </h2>
          <p className="text-sm text-zinc-400 leading-relaxed">
            {resumePdfExists
              ? 'View the embedded PDF resume or download a copy directly.'
              : `Inspect the structured resume summary below. Ensure public${PORTFOLIO_CONFIG.resumePdfPath} is present to enable direct PDF viewing and download.`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-white/5 text-zinc-100 border border-white/15 hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <Eye className="w-4 h-4 text-sky-400" />
            {resumePdfExists ? 'View PDF Resume' : 'View Resume Summary'}
          </button>
          {resumePdfExists ? (
            <a
              href={PORTFOLIO_CONFIG.resumePdfPath}
              download={PORTFOLIO_CONFIG.resumeFileName}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-emerald-500 text-zinc-950 hover:bg-emerald-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <Download className="w-4 h-4" />
              Download PDF
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              title={`Ensure public${PORTFOLIO_CONFIG.resumePdfPath} is present to enable download`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-zinc-800 text-zinc-500 border border-white/10 cursor-not-allowed"
            >
              <Download className="w-4 h-4" />
              PDF Not Yet Uploaded
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
