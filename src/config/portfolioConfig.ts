export const PORTFOLIO_CONFIG = {
  name: 'Arun Swami',
  title: 'QA Automation Engineer | QA Engineer | Junior SDET',
  experienceBadge: '1.5 Years in Manual & Automation Testing',
  githubUrl: 'https://github.com/arunswami001',
  githubUsername: 'arunswami001',
  linkedinUrl: 'https://www.linkedin.com/in/arunswami001/',
  email: 'swamiarun145@gmail.com',
  phoneDisplay: '+91 93071 25110',
  phoneHref: 'tel:+919307125110',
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
