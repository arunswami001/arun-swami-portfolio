import { useEffect, useState } from 'react';
import { AlertCircle, ArrowUpRight, ExternalLink, Github, RefreshCw } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import type { GitHubRepo } from '../data/portfolioData';

interface GitHubActivityProps {
  onReposLoaded?: (repos: GitHubRepo[]) => void;
}

export function GitHubActivity({ onReposLoaded }: GitHubActivityProps) {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRepos = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `https://api.github.com/users/${PORTFOLIO_CONFIG.githubUsername}/repos?sort=updated&per_page=6`
      );
      if (!res.ok) {
        throw new Error(`GitHub API returned status ${res.status}`);
      }
      const data: unknown = await res.json();
      const parsed = Array.isArray(data) ? (data as GitHubRepo[]) : [];
      setRepos(parsed);
      onReposLoaded?.(parsed);
    } catch {
      setError(
        'Live repository feed is currently unavailable. Visit GitHub directly to inspect repositories and commit history.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchRepos();
  }, []);

  return (
    <section id="github" className="py-16 border-t border-white/10 scroll-mt-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div className="space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
            07 / GitHub Activity
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Code &amp; Repositories
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void fetchRepos()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-mono bg-white/5 text-zinc-300 border border-white/10 hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <a
            href={PORTFOLIO_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-white text-zinc-950 hover:bg-zinc-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <Github className="w-4 h-4" />
            Open GitHub Profile
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="p-5 rounded-xl border border-white/10 bg-zinc-900/40 animate-pulse space-y-3"
            >
              <div className="h-4 bg-white/10 rounded w-1/2" />
              <div className="h-3 bg-white/5 rounded w-full" />
              <div className="h-3 bg-white/5 rounded w-2/3" />
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="p-6 rounded-xl border border-white/10 bg-zinc-900/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-zinc-200">GitHub Live Feed Unavailable</p>
              <p className="text-xs text-zinc-400 mt-1">{error}</p>
            </div>
          </div>
          <a
            href={PORTFOLIO_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-mono bg-white/5 text-zinc-200 border border-white/10 hover:bg-white/10 shrink-0"
          >
            github.com/{PORTFOLIO_CONFIG.githubUsername}
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      ) : repos.length === 0 ? (
        <div className="p-6 rounded-xl border border-white/10 bg-zinc-900/40 text-sm text-zinc-400">
          No public repositories returned. Visit{' '}
          <a
            href={PORTFOLIO_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-400 underline"
          >
            github.com/{PORTFOLIO_CONFIG.githubUsername}
          </a>{' '}
          directly.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {repos.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-xl border border-white/10 bg-zinc-900/40 hover:border-emerald-500/40 hover:bg-zinc-900/70 transition-all flex flex-col justify-between group focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-sm font-semibold text-white group-hover:text-emerald-400 transition-colors truncate">
                    {repo.name}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-zinc-500 group-hover:text-emerald-400 shrink-0" />
                </div>
                <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                  {repo.description || 'Repository hosted on GitHub.'}
                </p>
              </div>
              <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/5 text-[11px] font-mono text-zinc-500">
                <span>{repo.language || 'Code'}</span>
                <span>Updated {new Date(repo.updated_at).toLocaleDateString()}</span>
              </div>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
