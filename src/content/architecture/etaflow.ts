import type { Diagram } from '../types';

/** Source: ETAFlow README §2 "Architecture" (prediction path + MLOps/deployment path). */
export const etaflowDiagram: Diagram = {
  viewBox: [1000, 360],
  summary:
    'Prediction path: a checkout request is validated for booking-time fields, preprocessed, and scored by a Random Forest that returns an ETA with an explanation. Deployment path: a git push runs GitHub Actions CI, which assumes an AWS role through OIDC and ships through ECR, S3 and SSM to an EC2 server running the app, Prometheus and Grafana.',
  zones: [
    { label: 'PREDICTION PATH', x: 10, y: 10, w: 980, h: 95 },
    { label: 'EC2 · DOCKER COMPOSE', x: 710, y: 150, w: 280, h: 205 },
  ],
  nodes: [
    { id: 'checkout', label: 'Checkout', sub: 'POST /predict', x: 20, y: 40, w: 130, h: 50 },
    { id: 'validate', label: 'Validate', sub: 'booking-time only', x: 180, y: 40, w: 150, h: 50 },
    { id: 'prep', label: 'Preprocessor', sub: '17 features', x: 360, y: 40, w: 150, h: 50 },
    { id: 'rf', label: 'Random Forest', sub: '100 trees · depth 16', x: 540, y: 40, w: 170, h: 50, accent: true },
    { id: 'eta', label: 'ETA + explanation', sub: 'minutes · per feature', x: 740, y: 40, w: 240, h: 50 },
    { id: 'push', label: 'git push', x: 20, y: 185, w: 110, h: 50 },
    { id: 'ci', label: 'GitHub Actions', sub: 'ruff · 111 tests', x: 160, y: 185, w: 170, h: 50 },
    { id: 'oidc', label: 'OIDC role', sub: 'no stored keys', x: 360, y: 185, w: 130, h: 50, accent: true },
    { id: 'ecr', label: 'Amazon ECR', sub: 'Docker image', x: 530, y: 140, w: 140, h: 44 },
    { id: 's3', label: 'Amazon S3', sub: 'compose bundle', x: 530, y: 195, w: 140, h: 44 },
    { id: 'ssm', label: 'SSM Run Command', x: 530, y: 250, w: 140, h: 44 },
    { id: 'app', label: 'etaflow :80', sub: 'API · docs · dashboard', x: 730, y: 180, w: 240, h: 44, accent: true },
    { id: 'prom', label: 'Prometheus', sub: 'scrapes /metrics', x: 730, y: 240, w: 240, h: 44 },
    { id: 'graf', label: 'Grafana :3000', sub: 'latency · errors · drift', x: 730, y: 300, w: 240, h: 44 },
  ],
  edges: [
    { from: 'checkout', to: 'validate' },
    { from: 'validate', to: 'prep' },
    { from: 'prep', to: 'rf' },
    { from: 'rf', to: 'eta' },
    { from: 'push', to: 'ci' },
    { from: 'ci', to: 'oidc' },
    { from: 'oidc', to: 'ecr' },
    { from: 'oidc', to: 's3' },
    { from: 'oidc', to: 'ssm' },
    { from: 'ssm', to: 'app' },
    { from: 'app', to: 'prom' },
    { from: 'prom', to: 'graf' },
  ],
};
