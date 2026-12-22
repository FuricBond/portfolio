import type { CountStat } from './types';

/** What Vidal is looking for. Shown in the hero, the contact section, case studies and link previews. */
export const availability = 'Open to ML & MLOps internships · Summer 2027';

/** Home-page copy. Source: spec §8 (approved drafts) and the résumé. */

export const hero = {
  label: "> hello_world, i'm",
  name: 'Vidal Deo',
  roles: ['ML ENGINEER', 'MLOPS BUILDER', 'FULL-STACK DEV'],
  rolesSpoken: 'ML engineer, MLOps builder, full-stack developer',
  pitch:
    'AI & Data Science student at VIT Pune. I train models and ship them, from PyTorch to production on AWS.',
  primaryCta: { label: 'See my projects', href: '#work' },
  secondaryCta: { label: 'Download résumé', href: '/resume.pdf' },
  badge: availability,
};

export const proofStats: CountStat[] = [
  { end: 58, decimals: 0, suffix: 'K+', label: 'research papers indexed' },
  { end: 115, decimals: 0, suffix: 'K+', label: 'leaf images trained on' },
  { end: 94.59, decimals: 2, suffix: '%', label: 'disease detection accuracy' },
  { end: 111, decimals: 0, suffix: '', label: 'tests on every push' },
  { end: 1, decimals: 0, suffix: '', label: 'patent application published' },
];

export type SectionCopy = { label: string; title?: string; accent?: string };

export const sections = {
  work: { label: '02 / selected_work', title: "Things I've built" },
  patent: { label: '03 / patent', title: 'Not just a project.' },
  about: { label: '04 / what_i_do' },
  techStack: { label: '05 / tech_stack' },
  experiments: { label: '06 / more_experiments' },
  journey: { label: '07 / journey' },
  contact: { label: '08 / contact', title: "Let's build something", accent: 'real.' },
} satisfies Record<string, SectionCopy>;

export const patent = {
  status: 'PUBLISHED',
  title: 'Automated Image-Based System for Identifying Lost and Found Items',
  number: '202621012931',
  details: 'Indian Patent Application No. 202621012931 · Co-inventor · Mar 2026 · Awaiting examination',
};

export type WhatIDoTab = { id: 'ml' | 'mlops' | 'fullstack'; label: string; heading: string; body: string };

export const whatIDo: WhatIDoTab[] = [
  {
    id: 'ml',
    label: 'ML',
    heading: 'Models that learn.',
    body: 'Training and fine-tuning: EfficientNet on 115K+ images, ensembles across 22 crops, Grad-CAM to explain each call.',
  },
  {
    id: 'mlops',
    label: 'MLOps',
    heading: 'Pipelines that ship.',
    body: 'Docker, GitHub Actions, AWS and CloudFormation, with Prometheus and Grafana watching latency and drift.',
  },
  {
    id: 'fullstack',
    label: 'Full-stack',
    heading: 'Products people use.',
    body: 'FastAPI backends with React and Next.js fronts, from hybrid search to dashboards.',
  },
];

export const techStack: string[] = [
  'Python',
  'PyTorch',
  'TensorFlow',
  'scikit-learn',
  'XGBoost',
  'OpenCV',
  'Hugging Face',
  'FastAPI',
  'React',
  'Next.js',
  'TypeScript',
  'PostgreSQL',
  'Docker',
  'AWS',
  'GitHub Actions',
  'Grafana',
  'C++',
];

const repo = (name: string) => `https://github.com/FuricBond/${name}`;

export const experiments = [
  { tag: 'AWS · SageMaker · Lambda', title: 'Breast cancer prediction on SageMaker', repoUrl: repo('assignment-9-aws-sagemaker') },
  { tag: 'MLflow', title: 'Experiment tracking: hotel cancellations', repoUrl: repo('MLflow_Hotel_Booking_Cancellation') },
  { tag: 'Airflow', title: 'Five-stage data pipeline automation', repoUrl: repo('Airflow_Workflow_Automation_MLAO') },
  { tag: 'Prometheus · Grafana', title: 'ML model monitoring', repoUrl: repo('mlops-monitoring') },
  { tag: 'GitHub Actions', title: 'MLOps CI/CD pipeline', repoUrl: repo('mlops-cicd') },
  { tag: 'DVC', title: 'Dataset versioning', repoUrl: repo('MLAO-Assignment1-DVC') },
];

export const allReposUrl = 'https://github.com/FuricBond';

export const journey = [
  { year: '2024', title: 'Started B.Tech in AI & Data Science, VIT Pune', sub: 'CGPA 8.37' },
  {
    year: '2026',
    title: 'IBM DevOps & Software Engineering certificate · NVIDIA DLI courses',
    sub: 'Deep learning, transformer NLP, LLaMA prompting, time-series anomaly detection',
  },
  { year: 'MAR 2026', title: 'Patent application published', sub: 'Lost & Found image matching' },
  { year: 'SUMMER 2027', title: 'An internship where I ship ML to production', sub: "That's where you come in." },
];

/** Closes every case study. */
export const caseCta = {
  title: 'Hiring for summer 2027?',
  body: "I'm looking for an internship where I can ship ML to production. Happy to walk you through this project.",
};

export const contact = {
  email: 'vidaldeo2006@gmail.com',
  githubUrl: 'https://github.com/FuricBond',
  linkedinUrl: 'https://www.linkedin.com/in/vidaldeo/',
};
