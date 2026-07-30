import type { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  brand: "DYNAMIC",
  tagline: "Every moment. Beautifully preserved.",
  nav: [
    { label: "Home", href: "/" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Services", href: "/services" },
    { label: "Packages", href: "/packages" },
    { label: "About", href: "/about" },
    // Hidden for now — restore when ready:
    // { label: "Testimonials", href: "/#testimonials" },
    // { label: "Contact", href: "/#contact" },
  ],
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Services", href: "/services" },
    { label: "Packages", href: "/packages" },
    { label: "About", href: "/about" },
    // { label: "Contact", href: "/#contact" },
  ],
  socials: [
    { id: "fb", platform: "facebook", href: "https://facebook.com" },
    { id: "ig", platform: "instagram", href: "https://instagram.com" },
    { id: "yt", platform: "youtube", href: "https://youtube.com" },
    { id: "tt", platform: "tiktok", href: "https://tiktok.com" },
  ],
  contact: {
    phone: "0967 123 4567",
    email: "info@dynamicphotovideo.com",
    address: "Brgy. Sta. Cruz, Makati City, Philippines",
  },
};
