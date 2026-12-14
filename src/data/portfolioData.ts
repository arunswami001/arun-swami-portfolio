export interface SkillCategoryData {
  id: string;
  title: string;
  description: string;
  iconName: 'code' | 'check' | 'globe' | 'database' | 'wrench';
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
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
  problemSolved?: string;
  highlights: string[];
  features?: string[];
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
    title: 'Automation Testing',
    description: 'End-to-end browser & framework automation',
    iconName: 'code',
    skills: ['Playwright', 'TypeScript', 'Selenium WebDriver', 'Java', 'TestNG', 'Python'],
  },
  {
    id: 'manual',
    title: 'Manual Testing',
    description: 'Structured test design & defect lifecycle',
    iconName: 'check',
    skills: [
      'Functional Testing',
      'Regression Testing',
      'Smoke Testing',
      'Sanity Testing',
      'Exploratory Testing',
      'End-to-End Testing',
      'Test Case Design',
      'Defect Lifecycle Management',
    ],
  },
  {
    id: 'api',
    title: 'API Testing',
    description: 'RESTful service & payload validation',
    iconName: 'globe',
    skills: ['Postman', 'REST Assured', 'REST API Testing', 'API Validation'],
  },
  {
    id: 'database',
    title: 'Database Testing',
    description: 'Backend data integrity & query checks',
    iconName: 'database',
    skills: ['SQL', 'MySQL', 'Database Validation'],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    description: 'CI/CD pipelines, tracking & AI-assisted QA',
    iconName: 'wrench',
    skills: ['Git & GitHub', 'Jira', 'Jenkins', 'CI/CD', 'VS Code', 'Chrome DevTools', 'GenAI Testing'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'devnagri',
    company: 'Devnagri AI Pvt. Ltd.',
    role: 'QA Engineer Intern',
    duration: 'June 2026 – December 2026',
    highlights: [
      'Worked on end-to-end testing and automation of a TMS application.',
      'Developed and maintained automated test scenarios for Customers, Vendors, Teams, Projects, Jobs, Invoices, Feedback, and Activity Logs.',
      'Automated critical workflows using Playwright and TypeScript.',
      'Improved execution efficiency by optimizing automation suites.',
      'Executed regression, functional, and integration testing.',
      'Worked on DocumentAI and VoiceBot testing.',
      'Identified, documented, and tracked software defects.',
    ],
    stack: ['Playwright', 'TypeScript', 'TMS', 'DocumentAI', 'VoiceBot', 'Regression Testing'],
  },
  {
    id: 'viarsh',
    company: 'Viarsh Technologies Pvt. Ltd.',
    role: 'QA Engineer Intern',
    duration: 'January 2025 – January 2026',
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
    category: 'Major Personal Project',
    featured: true,
    description:
      'RecruitFlow is an intelligent job search and career management platform that brings the entire job-search journey into one place.',
    problemSolved:
      'Developed to solve the problem of managing job discovery, resume customization, and application tracking across multiple platforms.',
    highlights: [
      'Unified multi-source job discovery with duplicate detection and matching.',
      'AI-assisted resume tailoring with human-in-the-loop review before saving.',
      'Full application, interview, and offer lifecycle tracking with analytics.',
      'Built-in security headers, API rate limiting, and automated database backup/restore.',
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
    tech: ['Python', 'FastAPI', 'React', 'TypeScript', 'SQLite', 'AI integration', 'REST APIs', 'Git'],
    githubUrl: 'https://github.com/arunswami001/recruitflow',
    githubProfileUrl: 'https://github.com/arunswami001',
  },
  {
    id: 'tms-automation',
    title: 'TMS End-to-End Automation',
    subtitle: 'Playwright & TypeScript Test Suite',
    category: 'Automation Engineering',
    featured: false,
    description:
      'Developed end-to-end automation coverage for major TMS application workflows using Playwright and TypeScript.',
    highlights: [
      'Customer management',
      'Vendor management',
      'Team and project workflows',
      'Job and invoice management',
      'Feedback and activity log validation',
      'Optimized selected automation suites to approximately 19 seconds',
    ],
    tech: ['Playwright', 'TypeScript', 'E2E Testing', 'Suite Optimization'],
  },
  {
    id: 'selenium-framework',
    title: 'Selenium Automation Framework',
    subtitle: 'Java & TestNG Functional Regression Suite',
    category: 'Test Framework',
    featured: false,
    description:
      'Created automated test cases using Selenium WebDriver, Java, and TestNG for structured functional and regression coverage.',
    highlights: [
      'Automated functional scenarios',
      'Reusable automation scripts',
      'Regression testing',
      'Test execution and reporting',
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
    metric: '150',
    label: 'Manual Test Cases',
    detail: 'Designed and executed covering functional, regression, and exploratory flows.',
    iconName: 'check',
  },
  {
    metric: '40',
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
    institution: 'Dr. D. Y. Patil School of MCA, Pune (Savitribai Phule Pune University) • Jun 2023 – Jun 2025',
    score: 'CGPA: 7.83',
  },
];

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Highlights' },
  { id: 'education', label: 'Education' },
  { id: 'github', label: 'GitHub' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
] as const;
