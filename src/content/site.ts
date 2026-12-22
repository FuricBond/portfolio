import type { Area, CountStat, Slug } from './types';

/** What Vidal is looking for. Shown in the hero, the contact section, case studies and link previews. */
export const availability = 'Open to ML and MLOps internships, summer 2027';

/** The kinds of work, and the project that shows each one best. Roles, tabs and tools wear that project's colour. */
export const areas: Record<Area, { label: string; project: Slug }> = {
  ml: { label: 'ML', project: 'smart-agriculture' },
  mlops: { label: 'MLOps', project: 'etaflow' },
  fullstack: { label: 'Full-stack', project: 'research-connect-ai' },
};

/** Home-page copy. Source: spec §8 (approved drafts) and the résumé. */

export const hero = {
  name: 'Vidal Deo',
  roles: [
    { text: 'ML engineer', area: 'ml' },
    { text: 'MLOps builder', area: 'mlops' },
    { text: 'Full-stack dev', area: 'fullstack' },
  ] satisfies { text: string; area: Area }[],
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

export const sectionTitles = {
  work: "Things I've built",
  patent: 'One of them is patent pending.',
  about: 'What I do',
  techStack: 'Tools I work with',
  experiments: 'Smaller experiments',
  journey: 'How I got here',
  contact: "Let's build something real.",
};

export const patent = {
  title: 'Automated Image-Based System for Identifying Lost and Found Items',
  facts: [
    { k: 'Indian patent application', v: '202621012931' },
    { k: 'My role', v: 'Co-inventor' },
    { k: 'Published', v: 'March 2026' },
    { k: 'Status', v: 'Awaiting examination' },
  ],
};

export type WhatIDoTab = { id: Area; label: string; heading: string; body: string };

export const whatIDo: WhatIDoTab[] = [
  {
    id: 'ml',
    label: areas.ml.label,
    heading: 'Models that learn.',
    body: 'Training and fine-tuning: EfficientNet on 115K+ images, ensembles across 22 crops, Grad-CAM to explain each call.',
  },
  {
    id: 'mlops',
    label: areas.mlops.label,
    heading: 'Pipelines that ship.',
    body: 'Docker, GitHub Actions, AWS and CloudFormation, with Prometheus and Grafana watching latency and drift.',
  },
  {
    id: 'fullstack',
    label: areas.fullstack.label,
    heading: 'Products people use.',
    body: 'FastAPI backends with React and Next.js fronts, from hybrid search to dashboards.',
  },
];

/** Languages belong to every area, so they have none. */
export const techStack: { name: string; area: Area | null }[] = [
  { name: 'Python', area: null },
  { name: 'PyTorch', area: 'ml' },
  { name: 'TensorFlow', area: 'ml' },
  { name: 'scikit-learn', area: 'ml' },
  { name: 'XGBoost', area: 'ml' },
  { name: 'OpenCV', area: 'ml' },
  { name: 'Hugging Face', area: 'ml' },
  { name: 'FastAPI', area: 'fullstack' },
  { name: 'React', area: 'fullstack' },
  { name: 'Next.js', area: 'fullstack' },
  { name: 'TypeScript', area: 'fullstack' },
  { name: 'PostgreSQL', area: 'fullstack' },
  { name: 'Docker', area: 'mlops' },
  { name: 'AWS', area: 'mlops' },
  { name: 'GitHub Actions', area: 'mlops' },
  { name: 'Grafana', area: 'mlops' },
  { name: 'C++', area: null },
];

const repo = (name: string) => `https://github.com/FuricBond/${name}`;

export const experiments = [
  { tag: 'AWS, SageMaker, Lambda', title: 'Breast cancer prediction on SageMaker', repoUrl: repo('assignment-9-aws-sagemaker') },
  { tag: 'MLflow', title: 'Experiment tracking: hotel cancellations', repoUrl: repo('MLflow_Hotel_Booking_Cancellation') },
  { tag: 'Airflow', title: 'Five-stage data pipeline automation', repoUrl: repo('Airflow_Workflow_Automation_MLAO') },
  { tag: 'Prometheus, Grafana', title: 'ML model monitoring', repoUrl: repo('mlops-monitoring') },
  { tag: 'GitHub Actions', title: 'MLOps CI/CD pipeline', repoUrl: repo('mlops-cicd') },
  { tag: 'DVC', title: 'Dataset versioning', repoUrl: repo('MLAO-Assignment1-DVC') },
];

export const allReposUrl = 'https://github.com/FuricBond';

export const journey = [
  { year: '2024', title: 'Started B.Tech in AI & Data Science, VIT Pune', sub: 'CGPA 8.37' },
  {
    year: '2026',
    title: 'IBM DevOps and Software Engineering certificate, plus NVIDIA DLI courses',
    sub: 'Deep learning, transformer NLP, LLaMA prompting, time-series anomaly detection',
  },
  { year: 'March 2026', title: 'Patent application published', sub: 'Lost & Found image matching' },
  { year: 'Summer 2027', title: 'An internship where I ship ML to production', sub: "That's where you come in." },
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
