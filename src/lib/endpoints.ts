export const ENDPOINTS = {
  site: "/api/site",
  hero: "/api/hero",
  features: "/api/features",
  stories: "/api/stories",
  services: "/api/services",
  servicesPage: "/api/services-page",
  stats: "/api/stats",
  testimonials: "/api/testimonials",
  about: "/api/about",
  packages: "/api/packages",
  portfolio: "/api/portfolio",
  contact: "/api/contact",
} as const;

export function portfolioProjectEndpoint(slug: string) {
  return `/api/portfolio/${slug}`;
}
