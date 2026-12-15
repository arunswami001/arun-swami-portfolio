export interface SkillCategoryData {
  id: string;
  title: string;
  description: string;
  iconName: 'code' | 'globe' | 'database' | 'wrench';
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  featured: boolean;
  description: string;
  problemSolved: string;
  contribution: string;
  measurableResult: string;
  highlights: string[];
  features?: string[];
  architecture?: string[];
  tech: string[];
  githubUrl?: string;
  githubProfileUrl?: string;
}

export interface TestingHighlight {
  metric: string;
  label: string;
  detail: string;
  iconName: 'shield' | 'check' | 'code' | 'zap';
}

export interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  score: string | null;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  updated_at: string;
}

export const SKILL_CATEGORIES: SkillCategoryData[] = [
  {
    id: 'automation',
    title: 'Automation',
    description: 'End-to-end UI frameworks, Page Object Model & cross-browser execution',
    iconName: 'code',
    skills: ['Playwright', 'TypeScript', 'Selenium', 'Java', 'TestNG'],
  },
  {
    id: 'api',
    title: 'API Testing',
    description: 'RESTful endpoint validation, payload verification & status assertions',
    iconName: 'globe',
    skills: ['Postman', 'REST Assured'],
  },
  {
    id: 'programming-data',
    title: 'Programming and Data',
    description: 'Automation scripting, backend data integrity & SQL query verification',
    iconName: 'database',
    skills: ['Python', 'SQL', 'MySQL'],
  },
  {
    id: 'tools',
    title: 'Tools and Workflow',
    description: 'CI/CD pipelines, defect lifecycle, version control & AI-assisted QA',
    iconName: 'wrench',
    skills: [
      'Git',
      'GitHub',
      'Jenkins',
      'Jira',
      'VS Code',
      'Chrome DevTools',
      'CI/CD',
      'GenAI Testing',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'devnagri',
    company: 'Devnagri AI Pvt. Ltd.',
    role: 'QA Engineer Intern',
    duration: 'June 2026 – December 2026',
    summary:
      'Led ~90% of the TMS E2E Playwright/TypeScript automation implementation and tested DocumentAI, VoiceBot, and technical SEO workflows.',
    highlights: [
      'Worked on end-to-end testing and automation of a TMS application.',
      'Developed and maintained automated test scenarios for Customers, Vendors, Teams, Projects, Jobs, Invoices, Feedback, and Activity Logs.',
      'Automated critical workflows using Playwright and TypeScript.',
      'Improved execution efficiency by optimizing selected automation suites to approximately 19 seconds.',
      'Executed regression, functional, and integration testing.',
      'Worked on DocumentAI and VoiceBot testing.',
      'Identified, documented, and tracked software defects.',
    ],
    stack: ['Playwright', 'TypeScript', 'TMS', 'DocumentAI', 'VoiceBot', 'Regression Testing'],
  },
  {
    id: 'viarsh',
    company: 'Viarsh Technologies Pvt. Ltd.',
    role: 'QA Intern',
    duration: 'January 2025 – January 2026',
    summary:
      'Designed 150+ manual test cases achieving 98% scope coverage and built 40+ Selenium/Java/TestNG automated tests.',
    highlights: [
      'Designed and executed 150 manual test cases.',
      'Achieved approximately 98% test coverage across assigned testing scope.',
      'Developed 40 Selenium automation test cases using Java and TestNG.',
      'Performed functional, regression, and exploratory testing.',
      'Reported and tracked defects and collaborated with developers.',
    ],
    stack: ['Selenium WebDriver', 'Java', 'TestNG', 'Manual Testing', 'Defect Tracking'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'recruitflow',
    title: 'RecruitFlow',
    subtitle: 'AI-Powered Job Search & Career Management Platform',
    category: 'Flagship Full-Stack Case Study',
    featured: true,
    description:
      'RecruitFlow is an intelligent job search and career management platform that brings multi-source job discovery, AI-assisted resume tailoring with human review, and application lifecycle tracking into one unified workspace.',
    problemSolved:
      'Job seekers struggle to manage fragmented job boards, tailor resumes safely without hallucinated edits, and track applications, interviews, and follow-ups across spreadsheets.',
    contribution:
      'Architected and built the full-stack platform end-to-end—FastAPI REST backend, SQLite persistence with backup/restore, React + TypeScript dashboard, duplicate detection, and security middleware.',
    measurableResult:
      '12 integrated workflow modules with automated job deduplication, CSV/JSON exports, and API rate limiting.',
    highlights: [
      'Multi-source job discovery with job matching and duplicate detection.',
      'AI-assisted resume tailoring paired with mandatory human-reviewed modifications.',
      'End-to-end application, interview, and offer lifecycle tracking with analytics dashboard.',
      'Automated follow-up reminders, AI database backup/restore, CSV/JSON exports, security headers, and API rate limiting.',
    ],
    features: [
      'Multi-source job discovery',
      'Job matching and duplicate detection',
      'Resume management',
      'AI-assisted resume tailoring',
      'Human-reviewed resume modifications',
      'Application tracking',
      'Interview and offer management',
      'Analytics dashboard',
      'Follow-up reminders',
      'AI database backup and restore',
      'CSV/JSON data exports',
      'Security headers and API rate limiting',
    ],
    architecture: [
      'React + TypeScript SPA Dashboard',
      'FastAPI RESTful Service Layer',
      'SQLite Storage + Backup/Restore',
      'AI Resume Tailoring with Human Review Gate',
    ],
    tech: ['Python', 'FastAPI', 'React', 'TypeScript', 'SQLite', 'AI Integration', 'REST APIs', 'Git'],
    githubUrl: 'https://github.com/arunswami001/recruitflow',
    githubProfileUrl: 'https://github.com/arunswami001',
  },
  {
    id: 'tms-automation',
    title: 'TMS End-to-End Automation',
    subtitle: 'Playwright & TypeScript Enterprise Test Suite',
    category: 'Automation Engineering',
    featured: false,
    description:
      'Developed end-to-end automation coverage for major TMS application workflows using Playwright, TypeScript, and Page Object Model.',
    problemSolved:
      'Manual regression across interconnected TMS modules (Customers, Vendors, Teams, Projects, Jobs, Invoices) was slow and error-prone after UI updates.',
    contribution:
      'Built reusable Page Objects, centralized locators, Playwright fixtures, and environment-based test data configurations.',
    measurableResult: 'Optimized selected module-level automation suites to ~19 seconds.',
    highlights: [
      'Customer and Vendor management workflows',
      'Team and Project workflow validations',
      'Job, Invoice, Feedback, and Activity Log verification',
      'Optimized selected automation suites to approximately 19 seconds',
    ],
    tech: ['Playwright', 'TypeScript', 'POM', 'Suite Optimization'],
  },
  {
    id: 'selenium-framework',
    title: 'Selenium Automation Framework',
    subtitle: 'Java & TestNG Functional Regression Suite',
    category: 'Test Framework',
    featured: false,
    description:
      'Created automated test cases using Selenium WebDriver, Java, and TestNG for structured functional and regression coverage.',
    problemSolved:
      'Repetitive manual regression checks slowed down release verification across CRM modules.',
    contribution:
      'Implemented 40+ reusable automated test scripts with TestNG execution suites and structured reporting.',
    measurableResult: 'Reduced regression cycle time by approximately 35%.',
    highlights: [
      'Automated 40+ functional and regression scenarios',
      'Reusable Page Object automation scripts',
      'TestNG suite execution and reporting',
      'Cross-browser validation support',
    ],
    tech: ['Selenium WebDriver', 'Java', 'TestNG', 'Regression Testing'],
  },
];

export const TESTING_HIGHLIGHTS: TestingHighlight[] = [
  {
    metric: '~98%',
    label: 'Test Coverage',
    detail: 'Achieved across assigned testing scope during QA internship at Viarsh.',
    iconName: 'shield',
  },
  {
    metric: '150+',
    label: 'Manual Test Cases',
    detail: 'Designed and executed covering functional, regression, and exploratory flows.',
    iconName: 'check',
  },
  {
    metric: '40+',
    label: 'Selenium Test Cases',
    detail: 'Automated using Java and TestNG with reusable script architecture.',
    iconName: 'code',
  },
  {
    metric: '~19s',
    label: 'Optimized Suite Runtime',
    detail: 'Reduced execution time for selected Playwright & TypeScript TMS suites.',
    iconName: 'zap',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Dr. D. Y. Patil School of MCA, Pune • Savitribai Phule Pune University',
    duration: 'June 2023 – June 2025',
    score: 'CGPA: 7.83',
  },
];

export const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;
