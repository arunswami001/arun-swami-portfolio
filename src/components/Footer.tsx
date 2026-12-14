import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 py-8 mt-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
        <p>
          © {new Date().getFullYear()} {PORTFOLIO_CONFIG.name}. Built with React, TypeScript &amp;
          Tailwind CSS.
        </p>
        <p className="font-mono">QA Automation Engineer • Junior SDET</p>
      </div>
    </footer>
  );
}
