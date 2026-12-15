import { lazy, Suspense, useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_CONFIG } from './config/portfolioConfig';
import { NAV_ITEMS, type GitHubRepo, type ProjectItem } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { QATestingDashboard } from './components/QATestingDashboard';
import { Projects } from './components/Projects';
import { RecruitFlowCaseStudy } from './components/RecruitFlowCaseStudy';
import { Achievements } from './components/Achievements';
import { Education } from './components/Education';
import { GitHubActivity } from './components/GitHubActivity';
import { ResumeSection } from './components/ResumeSection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const ProjectModal = lazy(() => import('./components/ProjectModal'));
const ResumeModal = lazy(() => import('./components/ResumeModal'));

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [resumePdfExists, setResumePdfExists] = useState<boolean | null>(null);
  const [githubRepos, setGithubRepos] = useState<GitHubRepo[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      const sections = [...NAV_ITEMS.map((item) => item.id)];
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    let active = true;
    const checkResumePdf = async () => {
      try {
        const res = await fetch(PORTFOLIO_CONFIG.resumePdfPath, { method: 'HEAD' });
        const contentType = res.headers.get('content-type')?.toLowerCase() || '';
        const isPdf = res.ok && contentType.includes('application/pdf');
        if (active) setResumePdfExists(isPdf);
      } catch {
        if (active) setResumePdfExists(false);
      }
    };
    void checkResumePdf();
    return () => {
      active = false;
    };
  }, []);

  const verifiedRecruitFlowRepo = githubRepos.find((r) =>
    r.name.toLowerCase().includes('recruitflow')
  );

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleResumeAction = () => {
    if (resumePdfExists) {
      const link = document.createElement('a');
      link.href = PORTFOLIO_CONFIG.resumePdfPath;
      link.download = PORTFOLIO_CONFIG.resumeFileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      setResumeModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#080B12] text-slate-50 font-sans antialiased selection:bg-emerald-500/30 selection:text-emerald-200 overflow-x-hidden">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-emerald-500 focus:text-slate-950 focus:font-semibold focus:text-sm"
      >
        Skip to main content
      </a>

      {/* Futuristic Ambient Grid & Lighting */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 animate-ambient"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 75% 45% at 50% -10%, rgba(16, 185, 129, 0.14), transparent), radial-gradient(ellipse 50% 35% at 85% 20%, rgba(34, 211, 238, 0.08), transparent), linear-gradient(to right, rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.025) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 100% 100%, 52px 52px, 52px 52px',
        }}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 bg-[#0B1020]/95 border border-emerald-500/40 text-slate-100 px-4 py-3 rounded-xl shadow-2xl backdrop-blur-md text-sm max-w-sm"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      <main id="main-content" className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <Hero
          onNavigate={scrollToSection}
          onResumeAction={handleResumeAction}
          resumePdfExists={resumePdfExists}
        />
        <About />
        <Skills />
        <Experience />
        <Projects
          onSelectProject={setSelectedProject}
          verifiedRecruitFlowRepo={verifiedRecruitFlowRepo}
        />
        <RecruitFlowCaseStudy />
        <QATestingDashboard />
        <Achievements />
        <Education />
        <GitHubActivity onReposLoaded={setGithubRepos} />
        <ResumeSection
          onOpenResume={() => setResumeModalOpen(true)}
          resumePdfExists={resumePdfExists}
        />
        <Contact onNotify={showToast} />
      </main>

      <Footer />

      <Suspense fallback={null}>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            verifiedRecruitFlowRepo={verifiedRecruitFlowRepo}
            onClose={() => setSelectedProject(null)}
          />
        )}
        {resumeModalOpen && (
          <ResumeModal
            resumePdfExists={resumePdfExists}
            onClose={() => setResumeModalOpen(false)}
          />
        )}
      </Suspense>
    </div>
  );
}
