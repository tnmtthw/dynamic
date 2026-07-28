import type { PackagesPage, PackagePlan } from "@/types";

const ALL_CATEGORIES = [
  "weddings",
  "debuts",
  "birthdays",
  "christenings",
  "corporate",
  "real-estate",
];

const basePackages: Omit<PackagePlan, "categoryIds">[] = [
  {
    id: "photo-coverage",
    icon: "photo",
    title: "Photo Coverage",
    tagline: "Capture every moment.",
    features: [
      "Unlimited high-resolution photos",
      "Online gallery",
      "Photo enhancement",
      "Free AVP Slideshow",
      "1 Photographer",
    ],
    price: 8000,
    currency: "PHP",
  },
  {
    id: "video-coverage",
    icon: "video",
    title: "Video Coverage",
    tagline: "Tell your story in film.",
    features: [
      "Cinematic event coverage",
      "3–5 minutes Highlight Video",
      "Full video coverage",
      "Licensed music",
      "1 Videographer",
    ],
    price: 15000,
    currency: "PHP",
  },
  {
    id: "photo-video",
    icon: "photo-video",
    title: "Photo + Video",
    tagline: "The complete experience.",
    features: [
      "Unlimited high-resolution photos",
      "Cinematic event coverage",
      "3–5 minutes Highlight Video",
      "Free AVP Slideshow",
      "1 Photographer + 1 Videographer",
    ],
    price: 20000,
    currency: "PHP",
    popular: true,
  },
  {
    id: "same-day-edit",
    icon: "same-day",
    title: "Same Day Edit",
    tagline: "Relive it the same night.",
    features: [
      "Same Day Edit Highlights",
      "3–5 minutes SDE Video",
      "On-site editing",
      "Licensed music",
      "1 Videographer + 1 Editor",
    ],
    price: 25000,
    currency: "PHP",
  },
];

export const packagesPage: PackagesPage = {
  hero: {
    label: "Our Packages",
    title: "Packages Made For Every Story",
    description:
      "No matter the size of your event, we have the perfect package to capture every moment beautifully.",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1920&q=80",
  },
  categories: [
    { id: "weddings", label: "Weddings" },
    { id: "debuts", label: "Debuts" },
    { id: "birthdays", label: "Birthdays" },
    { id: "christenings", label: "Christenings" },
    { id: "corporate", label: "Corporate" },
    { id: "real-estate", label: "Real Estate" },
  ],
  packages: basePackages.map((pkg) => ({
    ...pkg,
    categoryIds: ALL_CATEGORIES,
  })),
  perks: [
    {
      id: "no-time-limit",
      icon: "calendar",
      title: "No Time Limit",
      description: "We stay until the last dance.",
    },
    {
      id: "high-resolution",
      icon: "images",
      title: "High Resolution",
      description: "Crisp photos ready to print.",
    },
    {
      id: "online-gallery",
      icon: "cloud",
      title: "Online Gallery",
      description: "Share and download anytime.",
    },
    {
      id: "secure-reliable",
      icon: "shield",
      title: "Secure & Reliable",
      description: "Your files are always safe.",
    },
    {
      id: "client-support",
      icon: "headset",
      title: "Client Support",
      description: "We're here before and after.",
    },
  ],
  cta: {
    title: "Let's Create Something Beautiful Together",
    description: "Have a custom request? Let's talk about your special day.",
    ctaLabel: "Book a Consultation",
    ctaHref: "/#contact",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80",
  },
};
