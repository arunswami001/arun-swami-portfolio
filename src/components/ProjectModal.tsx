import { useEffect, useRef } from 'react';
import { CheckCircle2, Github, X } from 'lucide-react';
import type { GitHubRepo, ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem;
  verifiedRecruitFlowRepo?: GitHubRepo;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export default function ProjectModal({
  project,
  verifiedRecruitFlowRepo,
  onClose,
}: ProjectModalProps) {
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

  const directRepoUrl =
    project.githubUrl ||
    (project.id === 'recruitflow' ? verifiedRecruitFlowRepo?.html_url : undefined);
  const linkUrl = directRepoUrl || project.githubProfileUrl;
  const linkLabel = directRepoUrl ? 'Open Repository' : 'Open GitHub Profile';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#0d1117] p-6 sm:p-8 shadow-2xl space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-emerald-400">
              {project.category}
            </span>
            <h3 id="project-modal-title" className="text-2xl font-bold text-white mt-1">
              {project.title}
            </h3>
            <p className="text-sm text-zinc-400 mt-0.5">{project.subtitle}</p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <p className="text-sm text-zinc-300 leading-relaxed">{project.description}</p>

          {project.problemSolved && (
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-sm text-zinc-200">
              <span className="font-semibold text-emerald-400 block mb-1">Problem Statement</span>
              {project.problemSolved}
            </div>
          )}

          {project.features && (
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3">
                Implemented Capabilities ({project.features.length})
              </h4>
              <div className="grid sm:grid-cols-2 gap-2">
                {project.features.map((feat) => (
                  <div
                    key={feat}
                    className="flex items-center gap-2 p-2.5 rounded-lg bg-white/[0.03] border border-white/10 text-xs text-zinc-200"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2.5">
              Technology Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded text-xs font-mono bg-white/5 text-zinc-200 border border-white/10"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-white/10 flex items-center justify-end gap-3">
          {linkUrl && (
            <a
              href={linkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-500 text-zinc-950 hover:bg-emerald-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <Github className="w-4 h-4" />
              {linkLabel}
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-xs font-medium bg-white/5 text-zinc-200 border border-white/10 hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
