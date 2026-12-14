import { CheckCircle2, ExternalLink, FolderGit2, Github, Layers } from 'lucide-react';
import { PROJECTS, type GitHubRepo, type ProjectItem } from '../data/portfolioData';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
  verifiedRecruitFlowRepo?: GitHubRepo;
}

export function Projects({ onSelectProject, verifiedRecruitFlowRepo }: ProjectsProps) {
  return (
    <section id="projects" className="py-16 border-t border-white/10 scroll-mt-20">
      <div className="space-y-3 mb-10">
        <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
          04 / Featured Projects
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Engineering &amp; Automation Projects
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
              className={`p-6 sm:p-7 rounded-xl border transition-all flex flex-col justify-between ${
                project.featured
                  ? 'lg:col-span-2 border-emerald-500/30 bg-gradient-to-br from-emerald-500/[0.06] via-zinc-900/60 to-zinc-900/80 hover:border-emerald-500/50'
                  : 'border-white/10 bg-zinc-900/40 hover:border-white/20'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="p-2 rounded-lg bg-white/5 border border-white/10 shrink-0">
                      <FolderGit2 className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 block">
                        {project.category}
                      </span>
                      <h3 className="text-xl font-bold text-white">{project.title}</h3>
                    </div>
                  </div>

                  {linkUrl && (
                    <a
                      href={linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-white/5 text-zinc-200 border border-white/10 hover:bg-white/10 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                    >
                      <Github className="w-3.5 h-3.5" />
                      {linkLabel}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>

                <p className="text-sm font-medium text-zinc-200 mb-2">{project.subtitle}</p>
                <p className="text-sm text-zinc-400 leading-relaxed mb-4">{project.description}</p>

                {project.problemSolved && (
                  <div className="p-3.5 rounded-lg bg-white/[0.03] border border-white/10 mb-4 text-xs sm:text-sm text-zinc-300">
                    <span className="text-emerald-400 font-semibold">Problem Solved: </span>
                    {project.problemSolved}
                  </div>
                )}

                <ul className="space-y-2 mb-5">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-zinc-300">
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
                      className="px-2.5 py-1 rounded text-[11px] font-mono bg-white/[0.04] text-zinc-300 border border-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {project.features && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/25 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    Inspect Full Project Details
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
