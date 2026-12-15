export const PORTFOLIO_CONFIG = {
  name: 'Arun Swami',
  title: 'QA Automation Engineer | QA Engineer | Junior SDET',
  roles: ['QA Automation Engineer', 'QA Engineer', 'Junior SDET'] as const,
  experienceBadge: '1.5+ Years of Experience',
  githubUrl: 'https://github.com/arunswami001',
  githubUsername: 'arunswami001',
  linkedinUrl: 'https://www.linkedin.com/in/arunswami001/',
  portfolioUrl: 'https://arun-swami-portfolio.vercel.app',
  email: 'swamiarun145@gmail.com',
  phoneDisplay: '+91 93071 25110',
  phoneHref: 'tel:+919307125110',
  profileImagePath: '/images/arun-swami-profile.png',
  resumePdfPath: '/resume/Arun_Swami_QA_Engineer_Resume.pdf',
  resumeFileName: 'Arun_Swami_QA_Engineer_Resume.pdf',
} as const;

export const isEmailConfigured = Boolean(
  PORTFOLIO_CONFIG.email &&
    PORTFOLIO_CONFIG.email.includes('@') &&
    !PORTFOLIO_CONFIG.email.includes('example.com')
);

export const isLinkedInConfigured = Boolean(
  PORTFOLIO_CONFIG.linkedinUrl && PORTFOLIO_CONFIG.linkedinUrl.startsWith('http')
);
