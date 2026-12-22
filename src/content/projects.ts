import type { Art, Project, ProjectImage, Slug } from './types';

/** Sources: résumé, each project's README, and Vidal's answers (spec §9, §17). */

/** Artwork until a real screenshot is imported; then swap it for `{ src, alt, urlBar }` (see README). */
const artwork = (alt: string, urlBar: string, art: Art): ProjectImage => ({ src: null, alt, urlBar, art });

const projects: Project[] = [
  {
    slug: 'research-connect-ai',
    index: 1,
    title: 'ResearchConnect AI',
    pitch: 'Find where to publish, what to read and which venues to trust, in one place.',
    cardDescription: 'Find calls for papers and research openings with hybrid semantic search.',
    metricChip: '58K+ papers',
    stackChips: ['Next.js', 'FastAPI', 'pgvector', 'Docker'],
    liveUrl: 'https://research-connect-ai.vercel.app',
    codeUrl: 'https://github.com/FuricBond/Research-Connect-AI',
    role: 'Solo, end to end',
    timeline: 'Aug–Dec 2026',
    stackLine: 'Next.js · FastAPI · PostgreSQL + pgvector · Docker',
    hostedOrTeam: 'Vercel + Railway',
    myPart: null,
    numbers: [
      { value: '58K+', label: 'papers indexed from OpenAlex & Crossref' },
      { value: '2 → 1', label: 'search channels fused with Reciprocal Rank Fusion' },
      { value: '7', label: 'deadline types normalised to UTC (incl. AoE)' },
      { value: '13', label: 'safety rules against false "predatory" flags' },
    ],
    heroImage: {
      src: '/work/research-connect-ai/search.webp',
      alt: 'ResearchConnect AI literature search results with filters and ranked papers',
      urlBar: 'research-connect-ai.vercel.app',
    },
    highlightImages: [
      {
        src: '/work/research-connect-ai/dashboard.webp',
        alt: 'Student dashboard with postings that fit, reading progress and notifications',
        urlBar: '/dashboard',
      },
      {
        src: '/work/research-connect-ai/workspace.webp',
        alt: 'A saved call in the workspace with its status, dates and venue details',
        urlBar: '/workspace',
      },
      {
        src: '/work/research-connect-ai/applicants.webp',
        alt: 'Faculty applicant inbox grouped by posting',
        urlBar: '/faculty/applicants',
      },
    ],
  },
  {
    slug: 'etaflow',
    index: 2,
    title: 'ETAFlow',
    pitch: 'Delivery-time prediction at checkout, with a full MLOps pipeline on AWS.',
    cardDescription: 'Delivery-time prediction with a full MLOps pipeline on AWS.',
    metricChip: 'MAE 6.14 min',
    stackChips: ['AWS', 'Docker', 'GitHub Actions', 'Grafana'],
    liveUrl: null,
    codeUrl: 'https://github.com/chinmayeechoudhari/ETAFlow-Food-Delivery-Intelligence',
    role: 'Deployment & MLOps',
    timeline: 'Oct–Nov 2026',
    stackLine: 'FastAPI · Docker · AWS (CloudFormation, EC2, ECR, S3) · GitHub Actions · Prometheus · Grafana',
    hostedOrTeam: 'Team of 3',
    myPart:
      'I owned deployment: the FastAPI service and dashboard serving, Docker, the AWS setup (CloudFormation, EC2, ECR, S3, OIDC), the CD pipeline, and Prometheus + Grafana monitoring. Teammates owned model training and pipeline automation.',
    numbers: [
      { value: '6.14 min', label: 'MAE on 7,793 held-out orders (baseline 7.43)' },
      { value: '111', label: 'tests on every push' },
      { value: '1', label: 'CloudFormation template for the whole AWS setup' },
      { value: '0', label: 'stored AWS keys, thanks to OIDC' },
    ],
    heroImage: artwork('Dot artwork of a delivery route between two map pins', 'etaflow', { kind: 'glyph', glyph: 'route' }),
    highlightImages: [
      artwork('One CloudFormation template creates EC2, ECR, S3 and the OIDC role that run the app', 'etaflow · aws', {
        kind: 'flow',
        steps: [['CloudFormation template'], ['EC2', 'ECR', 'S3', 'OIDC role'], ['App + Prometheus + Grafana']],
      }),
      artwork('A push runs 111 tests, then deploys through an OIDC role to ECR, S3 and EC2', 'etaflow · ci/cd', {
        kind: 'flow',
        steps: [['git push'], ['111 tests pass'], ['OIDC role, no stored keys'], ['ECR + S3', 'EC2 via SSM']],
      }),
      artwork('FastAPI metrics flow through Prometheus to Grafana, which tracks latency, errors, predicted ETA and drift', 'etaflow · monitoring', {
        kind: 'flow',
        steps: [['FastAPI service'], ['Prometheus'], ['Grafana'], ['latency', 'errors', 'predicted ETA', 'drift']],
      }),
    ],
  },
  {
    slug: 'smart-agriculture',
    index: 3,
    title: 'Smart Agriculture AI',
    pitch: 'Crop disease detection, crop advice, yield forecasts and an AI farming assistant.',
    cardDescription: 'Crop disease detection, crop advice and an AI farming assistant.',
    metricChip: '94.59% accuracy',
    stackChips: ['PyTorch', 'XGBoost', 'React', 'Gemini'],
    liveUrl: null,
    codeUrl: 'https://github.com/FuricBond/smart-agriculture-ai-system',
    role: 'Solo, end to end',
    timeline: 'Mar–Jun 2026',
    stackLine: 'PyTorch · scikit-learn · XGBoost · LightGBM · FastAPI · React · Gemini',
    hostedOrTeam: 'Runs locally (demo)',
    myPart: null,
    numbers: [
      { value: '94.59%', label: 'validation accuracy across 52 crop diseases' },
      { value: '115K+', label: 'leaf images used for fine-tuning' },
      { value: '99.55%', label: 'crop recommendation accuracy, 22 crops' },
      { value: '0.88', label: 'R² for yield prediction' },
    ],
    heroImage: artwork('Dot artwork of a leaf with one highlighted spot, like a Grad-CAM heatmap', 'smart-agriculture', { kind: 'glyph', glyph: 'leaf' }),
    highlightImages: [
      artwork('A leaf photo goes through EfficientNet-B0 and comes back as a disease, a heatmap and a confidence', 'smart-agriculture · diagnose', {
        kind: 'flow',
        steps: [['Leaf photo'], ['EfficientNet-B0'], ['Disease', 'Grad-CAM heatmap', 'Confidence']],
      }),
      artwork('Soil and climate values go to three models, which vote on the top 3 crops', 'smart-agriculture · recommend', {
        kind: 'flow',
        steps: [['Soil', 'Climate'], ['Random Forest', 'XGBoost', 'LightGBM'], ['Soft vote'], ['Top 3 crops']],
      }),
      artwork('Gemini turns model predictions into fertiliser, prevention and irrigation advice', 'smart-agriculture · assistant', {
        kind: 'flow',
        steps: [['Model predictions'], ['Gemini'], ['Fertiliser', 'Prevention', 'Irrigation']],
      }),
    ],
  },
  {
    slug: 'lost-and-found',
    index: 4,
    title: 'Lost & Found AI',
    pitch: 'Matches lost and found items by photo; the idea behind a published patent application.',
    cardDescription: 'Matches lost and found items by photo. Patent application published.',
    metricChip: 'Patent pending',
    stackChips: ['YOLOv8', 'CLIP', 'FastAPI', 'OpenCV'],
    liveUrl: null,
    codeUrl: 'https://github.com/FuricBond/Lost-And-Found',
    role: 'Solo, end to end',
    timeline: '2025–26',
    stackLine: 'FastAPI · PyTorch · YOLOv8 · OpenCLIP · OpenCV · SQLite',
    hostedOrTeam: 'Runs locally (demo)',
    myPart: null,
    numbers: [
      { value: '4', label: 'matching signals: CLIP, pHash, ORB and GPS' },
      { value: '50', label: 'CLIP candidates re-ranked per query' },
      { value: '17', label: 'automated tests passing' },
      { value: '1', label: 'published patent application' },
    ],
    heroImage: artwork('Dot artwork of the same backpack in two photos, joined by matching points', 'lost-and-found', { kind: 'glyph', glyph: 'match' }),
    highlightImages: [
      artwork('Score weights: CLIP 40%, perceptual hash 25%, ORB keypoints 20%, location 15%', 'lost-and-found · score', {
        kind: 'bars',
        rows: [
          { label: 'CLIP similarity', percent: 40 },
          { label: 'Perceptual hash', percent: 25 },
          { label: 'ORB keypoints', percent: 20 },
          { label: 'Location', percent: 15 },
        ],
      }),
      artwork('Contact details are shared only after both people confirm the match', 'lost-and-found · confirm', {
        kind: 'flow',
        steps: [['You confirm', 'They confirm'], ['Contact details shared']],
      }),
      artwork('Indian Patent Application No. 202621012931, published March 2026 and awaiting examination', 'lost-and-found · patent', {
        kind: 'figure',
        value: '202621012931',
        label: 'Indian patent application · published Mar 2026 · awaiting examination',
      }),
    ],
  },
];

export function getProjects(): Project[] {
  return projects;
}

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: Slug): Project {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
