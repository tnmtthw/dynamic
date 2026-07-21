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
