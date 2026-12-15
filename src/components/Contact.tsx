import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Globe, Linkedin, Mail, Phone } from 'lucide-react';
import {
  isEmailConfigured,
  isLinkedInConfigured,
  PORTFOLIO_CONFIG,
} from '../config/portfolioConfig';
import { useReveal } from '../hooks/useReveal';

interface ContactProps {
  onNotify: (message: string) => void;
}

export function Contact({ onNotify }: ContactProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const { ref, visible } = useReveal();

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
    <section
      id="contact"
      ref={ref}
      className={`py-16 border-t border-white/10 scroll-mt-24 transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div className="space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
            09 / Contact Me
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-50">
            Let&apos;s Connect
          </h2>
          <p className="text-sm text-slate-400 max-w-xl">
            Open to QA Automation Engineer, QA Engineer, and Junior SDET opportunities. Reach out
            directly via verified channels.
          </p>
        </div>

        <a
          href={PORTFOLIO_CONFIG.portfolioUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-[#111827] text-cyan-300 border border-white/10 hover:border-cyan-400/40 w-fit"
        >
          <Globe className="w-3.5 h-3.5" />
          arun-swami-portfolio.vercel.app
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Email */}
        <div className="p-6 rounded-2xl border border-white/10 bg-[#111827]/70 hover:border-emerald-500/40 transition-all flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 text-emerald-400 mb-2">
              <Mail className="w-5 h-5" />
              <span className="text-sm font-semibold text-slate-50">Email</span>
            </div>
            <p className="text-xs font-mono text-slate-300 break-all">{PORTFOLIO_CONFIG.email}</p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={`mailto:${PORTFOLIO_CONFIG.email}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              Send Email
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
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
        </div>

        {/* Phone */}
        <div className="p-6 rounded-2xl border border-white/10 bg-[#111827]/70 hover:border-emerald-500/40 transition-all flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 text-emerald-400 mb-2">
              <Phone className="w-5 h-5" />
              <span className="text-sm font-semibold text-slate-50">Phone</span>
            </div>
            <p className="text-xs font-mono text-slate-300">{PORTFOLIO_CONFIG.phoneDisplay}</p>
          </div>
          <a
            href={PORTFOLIO_CONFIG.phoneHref}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors w-fit focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            Call Now
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* GitHub */}
        <div className="p-6 rounded-2xl border border-white/10 bg-[#111827]/70 hover:border-cyan-400/40 transition-all flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 text-slate-200 mb-2">
              <Github className="w-5 h-5" />
              <span className="text-sm font-semibold text-slate-50">GitHub</span>
            </div>
            <p className="text-xs font-mono text-slate-400">
              github.com/{PORTFOLIO_CONFIG.githubUsername}
            </p>
          </div>
          <a
            href={PORTFOLIO_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/5 text-slate-200 border border-white/10 hover:bg-white/10 w-fit transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            View Repositories
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* LinkedIn */}
        <div className="p-6 rounded-2xl border border-white/10 bg-[#111827]/70 hover:border-cyan-400/40 transition-all flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 text-cyan-400 mb-2">
              <Linkedin className="w-5 h-5" />
              <span className="text-sm font-semibold text-slate-50">LinkedIn</span>
            </div>
            <p className="text-xs font-mono text-slate-300 break-all">
              {isLinkedInConfigured ? PORTFOLIO_CONFIG.linkedinUrl : 'Not configured'}
            </p>
          </div>
          {isLinkedInConfigured && (
            <a
              href={PORTFOLIO_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/5 text-slate-200 border border-white/10 hover:bg-white/10 w-fit transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              Open LinkedIn
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
