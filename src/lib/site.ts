type SiteEnv = {
  NEXT_PUBLIC_SITE_URL?: string;
  VERCEL_PROJECT_PRODUCTION_URL?: string;
  VERCEL_URL?: string;
};

/**
 * The public base URL for canonical links, OG images, the sitemap and JSON-LD.
 * NEXT_PUBLIC_SITE_URL wins; on Vercel the project's production address (set automatically) is the
 * fallback, then the deployment's own URL; locally, the test server.
 */
export function resolveSiteUrl(env: SiteEnv): string {
  if (env.NEXT_PUBLIC_SITE_URL) return env.NEXT_PUBLIC_SITE_URL.replace(/\/+$/, '');
  if (env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`;
  if (env.VERCEL_URL) return `https://${env.VERCEL_URL}`;
  return 'http://localhost:3100';
}

export const SITE_URL = resolveSiteUrl({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  VERCEL_PROJECT_PRODUCTION_URL: process.env.VERCEL_PROJECT_PRODUCTION_URL,
  VERCEL_URL: process.env.VERCEL_URL,
});

export const HOME_TITLE = 'Vidal Deo · AI & Data Science · ML, MLOps & Full-stack';
export const HOME_DESCRIPTION =
  'AI & Data Science student at VIT Pune. I train models and ship them, from PyTorch to production on AWS.';
