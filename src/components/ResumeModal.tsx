import { useEffect, useRef } from 'react';
import { AlertCircle, Download, FileText, X } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';

interface ResumeModalProps {
  resumePdfExists: boolean | null;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export default function ResumeModal({ resumePdfExists, onClose }: ResumeModalProps) {
  const modalRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusables = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
      prevFocus?.focus();
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#0d1117] p-6 sm:p-8 shadow-2xl space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
              <FileText className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h3 id="resume-modal-title" className="text-lg font-bold text-white">
                {PORTFOLIO_CONFIG.name} — Resume
              </h3>
              <p className="text-xs font-mono text-zinc-400">
                Asset Path: {PORTFOLIO_CONFIG.resumePdfPath}
              </p>
            </div>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close resume preview"
            className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {resumePdfExists ? (
          <iframe
            src={PORTFOLIO_CONFIG.resumePdfPath}
            title="Arun Swami Resume PDF"
            className="w-full h-[60vh] rounded-xl border border-white/10 bg-white"
          />
        ) : (
          <>
            <div className="p-3.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>
                No PDF file was detected at{' '}
                <code className="font-mono text-amber-100">
                  public{PORTFOLIO_CONFIG.resumePdfPath}
                </code>
                . Ensure the Vite dev/production server is serving the public directory.
              </span>
            </div>

            <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-4 text-sm">
              <div>
                <h4 className="font-bold text-white text-base">{PORTFOLIO_CONFIG.name}</h4>
                <p className="text-emerald-400 text-xs font-mono mt-0.5">
                  {PORTFOLIO_CONFIG.title} • {PORTFOLIO_CONFIG.experienceBadge}
                </p>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed">
                Quality Assurance Engineer with hands-on experience in manual testing, automation
                testing, API testing, web application testing, and end-to-end test automation using
                Playwright, TypeScript, Selenium, Java, and TestNG.
              </p>
              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-white/[0.02] border border-white/10">
                  <span className="font-semibold text-white block mb-1">Experience</span>
                  <p className="text-zinc-400">Devnagri AI Pvt. Ltd. (June 2026 – December 2026)</p>
                  <p className="text-zinc-400 mt-1">Viarsh Technologies Pvt. Ltd. (January 2025 – January 2026)</p>
                </div>
                <div className="p-3 rounded-lg bg-white/[0.02] border border-white/10">
                  <span className="font-semibold text-white block mb-1">Education</span>
                  <p className="text-zinc-400">MCA — Dr. D. Y. Patil School of MCA, Pune (7.83)</p>
                  <p className="text-zinc-400 mt-1">BBA — SRTM University</p>
                </div>
              </div>
            </div>
          </>
        )}

        <div className="flex justify-end gap-3 pt-2">
          {resumePdfExists && (
            <a
              href={PORTFOLIO_CONFIG.resumePdfPath}
              download={PORTFOLIO_CONFIG.resumeFileName}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-500 text-zinc-950 hover:bg-emerald-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <Download className="w-4 h-4" />
              Download PDF
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-xs font-medium bg-white/5 text-zinc-200 border border-white/10 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
