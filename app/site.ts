// Public address of the deployment, for canonical links, social previews and the sitemap. Set NEXT_PUBLIC_SITE_URL on the host.
export const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");
