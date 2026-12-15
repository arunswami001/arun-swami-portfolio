import { CheckCircle2, ExternalLink, FolderGit2, Github, Layers } from 'lucide-react';
import { PROJECTS, type GitHubRepo, type ProjectItem } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
  verifiedRecruitFlowRepo?: GitHubRepo;
}

export function Projects({ onSelectProject, verifiedRecruitFlowRepo }: ProjectsProps) {
  const { ref, visible } = useReveal();

  return (
    <section
      id="projects"
      ref={ref}
      className={`py-16 border-t border-white/10 scroll-mt-24 transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <div className="space-y-3 mb-10">
        <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
          04 / Featured Projects
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-50">
          Engineering &amp; Automation Case Studies
        </h2>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {PROJECTS.map((project) => {
          const directRepoUrl =
            project.githubUrl ||
            (project.id === 'recruitflow' ? verifiedRecruitFlowRepo?.html_url : undefined);
          const linkUrl = directRepoUrl || project.githubProfileUrl;
          const linkLabel = directRepoUrl ? 'View Repository' : 'GitHub Profile';

          return (
            <div
              key={project.id}
              className={`p-6 sm:p-8 rounded-2xl border transition-all flex flex-col justify-between ${
                project.featured
                  ? 'lg:col-span-2 border-emerald-500/35 bg-gradient-to-br from-[#111827]/95 via-[#0B1020] to-emerald-950/20 hover:border-emerald-400/60 shadow-2xl'
                  : 'border-white/10 bg-[#111827]/70 hover:border-cyan-400/40'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2.5 rounded-xl bg-[#080B12] border border-white/10 shrink-0">
                      <FolderGit2 className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 block">
                        {project.category}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-50">
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  {linkUrl && (
                    <a
                      href={linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono bg-[#080B12] text-slate-200 border border-white/15 hover:border-emerald-400/50 hover:text-emerald-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                    >
                      <Github className="w-3.5 h-3.5" />
                      {linkLabel}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>

                <p className="text-sm font-medium text-cyan-300 mb-2">{project.subtitle}</p>
                <p className="text-sm text-slate-300 leading-relaxed mb-5">{project.description}</p>

                {/* Flagship RecruitFlow Architecture Preview */}
                {project.featured && project.architecture && (
                  <div className="mb-5 p-4 rounded-xl bg-[#080B12]/80 border border-white/10">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block mb-3">
                      System Architecture &amp; Workflow Pipeline
                    </span>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                      {project.architecture.map((layer, idx) => (
                        <div
                          key={layer}
                          className="p-3 rounded-lg bg-[#111827]/80 border border-emerald-500/20 text-xs text-slate-200 font-mono"
                        >
                          <span className="text-emerald-400 block text-[10px] mb-1">
                            0{idx + 1} / LAYER
                          </span>
                          {layer}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-3 mb-5">
                  <div className="p-3.5 rounded-xl bg-[#080B12]/70 border border-white/10 text-xs">
                    <span className="text-emerald-400 font-mono uppercase block mb-1">
                      Problem Solved
                    </span>
                    <p className="text-slate-300 leading-relaxed">{project.problemSolved}</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#080B12]/70 border border-white/10 text-xs">
                    <span className="text-cyan-400 font-mono uppercase block mb-1">
                      Contribution &amp; Impact
                    </span>
                    <p className="text-slate-300 leading-relaxed">{project.measurableResult}</p>
                  </div>
                </div>

                <ul className="space-y-2 mb-5">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#080B12]/80 text-slate-300 border border-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {project.features && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/35 hover:bg-emerald-500/25 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    Inspect Full Case Study
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
