import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Phone } from 'lucide-react';
import {
  isEmailConfigured,
  isLinkedInConfigured,
  PORTFOLIO_CONFIG,
} from '../config/portfolioConfig';

interface ContactProps {
  onNotify: (message: string) => void;
}

export function Contact({ onNotify }: ContactProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    if (!isEmailConfigured) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        void navigator.clipboard.writeText(PORTFOLIO_CONFIG.email);
      } else {
        const ta = document.createElement('textarea');
        ta.value = PORTFOLIO_CONFIG.email;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopiedEmail(true);
      onNotify('Email address copied to clipboard.');
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      onNotify('Copy failed. Please use the email link directly.');
    }
  };

  return (
    <section id="contact" className="py-16 border-t border-white/10 scroll-mt-20">
      <div className="space-y-3 mb-10">
        <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
          09 / Contact Me
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Let&apos;s Connect
        </h2>
        <p className="text-sm text-zinc-400 max-w-xl">
          Open to QA Automation Engineer, QA Engineer, and Junior SDET opportunities. Reach out
          directly via verified contact channels.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="p-6 rounded-xl border border-white/10 bg-zinc-900/40 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 text-emerald-400 mb-2">
              <Mail className="w-5 h-5" />
              <span className="text-sm font-semibold text-white">Email</span>
            </div>
            {isEmailConfigured ? (
              <p className="text-xs font-mono text-zinc-300 break-all">{PORTFOLIO_CONFIG.email}</p>
            ) : (
              <p className="text-xs font-mono text-amber-300/90">
                Not yet configured — set email in portfolioConfig.ts
              </p>
            )}
          </div>
          {isEmailConfigured ? (
            <div className="flex items-center gap-2">
              <a
                href={`mailto:${PORTFOLIO_CONFIG.email}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500 text-zinc-950 hover:bg-emerald-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                Send Email
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/5 text-zinc-300 border border-white/10 hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-800/80 text-zinc-500 border border-white/10 w-fit cursor-not-allowed"
            >
              Email Action Disabled
            </button>
          )}
        </div>

        <div className="p-6 rounded-xl border border-white/10 bg-zinc-900/40 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 text-emerald-400 mb-2">
              <Phone className="w-5 h-5" />
              <span className="text-sm font-semibold text-white">Phone</span>
            </div>
            <p className="text-xs font-mono text-zinc-300">{PORTFOLIO_CONFIG.phoneDisplay}</p>
          </div>
          <a
            href={PORTFOLIO_CONFIG.phoneHref}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500 text-zinc-950 hover:bg-emerald-400 transition-colors w-fit focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            Call Now
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="p-6 rounded-xl border border-white/10 bg-zinc-900/40 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 text-zinc-200 mb-2">
              <Github className="w-5 h-5" />
              <span className="text-sm font-semibold text-white">GitHub</span>
            </div>
            <p className="text-xs font-mono text-zinc-400">
              github.com/{PORTFOLIO_CONFIG.githubUsername}
            </p>
          </div>
          <a
            href={PORTFOLIO_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/5 text-zinc-200 border border-white/10 hover:bg-white/10 w-fit transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            View Repositories
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="p-6 rounded-xl border border-white/10 bg-zinc-900/40 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 text-sky-400 mb-2">
              <Linkedin className="w-5 h-5" />
              <span className="text-sm font-semibold text-white">LinkedIn</span>
            </div>
            {isLinkedInConfigured ? (
              <p className="text-xs font-mono text-zinc-300 break-all">
                {PORTFOLIO_CONFIG.linkedinUrl}
              </p>
            ) : (
              <p className="text-xs font-mono text-amber-300/90">
                Not yet configured — set linkedinUrl in portfolioConfig.ts
              </p>
            )}
          </div>
          {isLinkedInConfigured ? (
            <a
              href={PORTFOLIO_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/5 text-zinc-200 border border-white/10 hover:bg-white/10 w-fit transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              Open LinkedIn
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-800/80 text-zinc-500 border border-white/10 w-fit cursor-not-allowed"
            >
              LinkedIn Action Disabled
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
