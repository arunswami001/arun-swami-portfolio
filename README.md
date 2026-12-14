# Arun Swami — Personal Portfolio Website

A modern, responsive personal portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Lucide Icons** for **Arun Swami** (QA Automation Engineer | QA Engineer | Junior SDET).

## Overview

- **Name:** Arun Swami
- **Email:** swamiarun145@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/arunswami001/
- **GitHub:** https://github.com/arunswami001
- **RecruitFlow Repository:** https://github.com/arunswami001/recruitflow
- **Resume Asset:** `public/resume/Arun_Swami_QA_Engineer_Resume.pdf`

## Technology Stack

- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite 5
- **Styling:** Tailwind CSS 3
- **Icons:** Lucide React

## Folder Structure

```text
arun-swami-portfolio/
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── public/
│   └── resume/
│       └── Arun_Swami_QA_Engineer_Resume.pdf
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── index.css
    ├── config/
    │   └── portfolioConfig.ts
    ├── data/
    │   └── portfolioData.ts
    └── components/
        ├── About.tsx
        ├── Achievements.tsx
        ├── Contact.tsx
        ├── Education.tsx
        ├── Experience.tsx
        ├── Footer.tsx
        ├── GitHubActivity.tsx
        ├── Hero.tsx
        ├── Navbar.tsx
        ├── ProjectModal.tsx
        ├── Projects.tsx
        ├── ResumeModal.tsx
        ├── ResumeSection.tsx
        └── Skills.tsx
```

## Installation

```bash
npm install
```

## Local Development

```bash
npm run dev
```

## Production Build & TypeScript Verification

```bash
npm run lint
npm run build
npm run preview
```

## Vercel Deployment

1. Push this project to GitHub (`https://github.com/arunswami001`).
2. Import the repository in [Vercel](https://vercel.com).
3. Use the **Vite** framework preset:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**.
