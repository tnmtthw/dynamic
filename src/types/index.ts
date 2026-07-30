export interface NavItem {
  label: string;
  href: string;
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  titleTop: string;
  titleBottom: string;
  subtitle: string;
  image: string;
}

export interface Feature {
  id: string;
  icon: "camera" | "film" | "drone";
  title: string;
  description: string;
}

export interface FeaturedStory {
  id: string;
  category: string;
  title: string;
  location: string;
  image: string;
  href: string;
}

export interface Service {
  id: string;
  icon: ServiceIcon;
  title: string;
  description: string;
}

export type ServiceIcon =
  | "photo"
  | "video"
  | "photo-video"
  | "same-day"
  | "drone"
  | "photoman"
  | "content-creator";

export interface Stat {
  id: string;
  value: string;
  label: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  avatar: string;
}

export interface SocialLink {
  id: string;
  platform: "facebook" | "instagram" | "youtube" | "tiktok";
  href: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  address: string;
}

export interface SiteConfig {
  brand: string;
  tagline: string;
  nav: NavItem[];
  quickLinks: NavItem[];
  socials: SocialLink[];
  contact: ContactInfo;
}

export type AboutStatIcon =
  | "medal"
  | "camera"
  | "people"
  | "images"
  | "map-pin";

export interface AboutHero {
  label: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
}

export interface AboutStat {
  id: string;
  icon: AboutStatIcon;
  value: string;
  label: string;
}

export interface TimelineMilestone {
  id: string;
  year: string;
  title: string;
  description: string;
}

export interface AboutJourney {
  label: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  milestones: TimelineMilestone[];
}

export interface AboutPage {
  hero: AboutHero;
  stats: AboutStat[];
  journey: AboutJourney;
}

export type PackageIcon = "photo" | "video" | "photo-video" | "same-day";

export type PackagePerkIcon =
  | "calendar"
  | "images"
  | "cloud"
  | "shield"
  | "headset";

export interface PackageCategory {
  id: string;
  label: string;
}

export interface PackagePlan {
  id: string;
  categoryIds: string[];
  icon: PackageIcon;
  title: string;
  tagline: string;
  features: string[];
  price: number;
  currency: string;
  popular?: boolean;
}

export interface PackagePerk {
  id: string;
  icon: PackagePerkIcon;
  title: string;
  description: string;
}

export interface PackagesHero {
  label: string;
  title: string;
  description: string;
  image: string;
}

export interface PackagesCta {
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
}

export interface PackagesPage {
  hero: PackagesHero;
  categories: PackageCategory[];
  packages: PackagePlan[];
  perks: PackagePerk[];
  cta: PackagesCta;
}

export type ServicesPageIcon =
  | "photo"
  | "video"
  | "same-day"
  | "drone"
  | "content-creator"
  | "printer"
  | "photoman"
  | "receipt"
  | "corporate"
  | "real-estate";

export type ServicesHighlightIcon =
  | "crown"
  | "camera"
  | "people"
  | "shield"
  | "clock";

export type ServiceDetailHighlightIcon =
  | "camera"
  | "gallery"
  | "package"
  | "clock"
  | "film"
  | "drone"
  | "phone"
  | "printer"
  | "people"
  | "briefcase"
  | "home";

export interface ServicesPageHero {
  label: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
}

export interface ServicesHighlight {
  id: string;
  icon: ServicesHighlightIcon;
  title: string;
  description: string;
}

export interface ServiceGalleryImage {
  id: string;
  src: string;
  caption?: string;
  location?: string;
}

export interface ServiceDetailHighlight {
  id: string;
  icon: ServiceDetailHighlightIcon;
  title: string;
  description: string;
}

export interface ServiceDetail {
  tagline: string;
  description: string;
  included: string[];
  highlights: ServiceDetailHighlight[];
  perfectFor: string[];
  gallery: ServiceGalleryImage[];
}

export interface ServiceOffering {
  id: string;
  icon: ServicesPageIcon;
  title: string;
  summary: string;
  image: string;
  detail: ServiceDetail;
}

export interface ServicesPageCta {
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
}

export interface ServicesPage {
  hero: ServicesPageHero;
  highlights: ServicesHighlight[];
  offerings: ServiceOffering[];
  cta: ServicesPageCta;
}

export interface PortfolioCategory {
  id: string;
  label: string;
}

export interface PortfolioGalleryImage {
  id: string;
  src: string;
  alt: string;
}

export interface PortfolioProject {
  id: string;
  slug: string;
  categoryId: string;
  categoryLabel: string;
  title: string;
  location: string;
  coverImage: string;
  date?: string;
  excerpt: string;
  story: string;
  services: string[];
  gallery: PortfolioGalleryImage[];
  size?: "sm" | "lg";
}

export interface PortfolioPage {
  title: string;
  watermark: string;
  description: string;
  categories: PortfolioCategory[];
  projects: PortfolioProject[];
}
