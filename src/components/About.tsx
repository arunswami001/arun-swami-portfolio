export function About() {
  return (
    <section id="about" className="py-16 border-t border-white/10 scroll-mt-20">
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
            01 / About Me
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Engineering Reliability Into Every Release
          </h2>
        </div>
        <div className="lg:col-span-8 space-y-4">
          <div className="p-6 sm:p-8 rounded-xl border border-white/10 bg-zinc-900/40 space-y-4">
            <p className="text-zinc-300 leading-relaxed text-base">
              Quality Assurance Engineer with{' '}
              <span className="text-emerald-400 font-semibold">1.5+ years of experience</span>{' '}
              in manual testing, automation testing, API testing, web application testing, and
              end-to-end test automation. Experienced in developing automation frameworks using{' '}
              <span className="text-white font-medium">
                Playwright, TypeScript, Selenium, Java, and TestNG
              </span>
              .
            </p>
            <p className="text-zinc-400 leading-relaxed text-sm sm:text-base">
              Skilled in validating REST APIs, database testing, regression testing, test case
              design, defect tracking, and CI/CD workflows. Interested in building reliable software
              products through effective test automation, quality engineering, and continuous
              improvement.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
