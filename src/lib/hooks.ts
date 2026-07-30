"use client";

import useSWR, { type SWRConfiguration } from "swr";
import { fetcher, postJson } from "./fetcher";
import { ENDPOINTS, portfolioProjectEndpoint } from "./endpoints";
import {
  aboutPage as aboutData,
  features as featuresData,
  featuredStories as storiesData,
  heroSlides as heroData,
  packagesPage as packagesData,
  portfolioPage as portfolioData,
  services as servicesData,
  servicesPage as servicesPageData,
  siteConfig as siteData,
  stats as statsData,
  testimonials as testimonialsData,
} from "@/data";
import type {
  AboutPage,
  Feature,
  FeaturedStory,
  HeroSlide,
  PackagesPage,
  PortfolioPage,
  PortfolioProject,
  Service,
  ServicesPage,
  SiteConfig,
  Stat,
  Testimonial,
} from "@/types";

/**
 * SWR hooks for the site content.
 *
 * Each hook ships with `fallbackData` from the local static data so the UI
 * renders instantly (and during SSR), while SWR revalidates against the API
 * route in the background. To connect a real backend, set
 * NEXT_PUBLIC_API_BASE_URL and/or replace the route handlers in src/app/api.
 */

const defaultConfig: SWRConfiguration = {
  revalidateOnFocus: false,
};

export function useSite() {
  return useSWR<SiteConfig>(ENDPOINTS.site, fetcher, {
    ...defaultConfig,
    fallbackData: siteData,
  });
}

export function useHeroSlides() {
  return useSWR<HeroSlide[]>(ENDPOINTS.hero, fetcher, {
    ...defaultConfig,
    fallbackData: heroData,
  });
}

export function useFeatures() {
  return useSWR<Feature[]>(ENDPOINTS.features, fetcher, {
    ...defaultConfig,
    fallbackData: featuresData,
  });
}

export function useFeaturedStories() {
  return useSWR<FeaturedStory[]>(ENDPOINTS.stories, fetcher, {
    ...defaultConfig,
    fallbackData: storiesData,
  });
}

export function useServices() {
  return useSWR<Service[]>(ENDPOINTS.services, fetcher, {
    ...defaultConfig,
    fallbackData: servicesData,
  });
}

export function useStats() {
  return useSWR<Stat[]>(ENDPOINTS.stats, fetcher, {
    ...defaultConfig,
    fallbackData: statsData,
  });
}

export function useTestimonials() {
  return useSWR<Testimonial[]>(ENDPOINTS.testimonials, fetcher, {
    ...defaultConfig,
    fallbackData: testimonialsData,
  });
}

export function useAbout() {
  return useSWR<AboutPage>(ENDPOINTS.about, fetcher, {
    ...defaultConfig,
    fallbackData: aboutData,
  });
}

export function usePackages() {
  return useSWR<PackagesPage>(ENDPOINTS.packages, fetcher, {
    ...defaultConfig,
    fallbackData: packagesData,
  });
}

export function useServicesPage() {
  return useSWR<ServicesPage>(ENDPOINTS.servicesPage, fetcher, {
    ...defaultConfig,
    fallbackData: servicesPageData,
  });
}

export function usePortfolio() {
  return useSWR<PortfolioPage>(ENDPOINTS.portfolio, fetcher, {
    ...defaultConfig,
    fallbackData: portfolioData,
  });
}

export interface PortfolioProjectResponse {
  project: PortfolioProject;
  related: PortfolioProject[];
}

export function usePortfolioProject(slug: string) {
  const fallbackProject = portfolioData.projects.find((p) => p.slug === slug);
  const fallbackRelated = portfolioData.projects
    .filter(
      (p) =>
        fallbackProject &&
        p.slug !== slug &&
        p.categoryId === fallbackProject.categoryId
    )
    .slice(0, 3);

  return useSWR<PortfolioProjectResponse>(
    slug ? portfolioProjectEndpoint(slug) : null,
    fetcher,
    {
      ...defaultConfig,
      fallbackData: fallbackProject
        ? { project: fallbackProject, related: fallbackRelated }
        : undefined,
    }
  );
}

export interface BookingPayload {
  name: string;
  eventType: string;
  eventDate: string;
  location: string;
  message: string;
}

export interface BookingResponse {
  ok: boolean;
  message: string;
}

export function submitBooking(payload: BookingPayload) {
  return postJson<BookingResponse, BookingPayload>(ENDPOINTS.contact, payload);
}
