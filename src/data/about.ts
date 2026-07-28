import type { AboutPage } from "@/types";

export const aboutPage: AboutPage = {
  hero: {
    label: "Our Story",
    title: "Behind Every Frame, There's a Passion.",
    description:
      "Dynamic Photo & Video Services was built on passion, creativity, and a love for storytelling. For more than a decade, we've had the honor of capturing life's most meaningful moments across the Philippines.",
    ctaLabel: "Watch Our Story",
    ctaHref: "#watch-story",
    image:
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1920&q=80",
  },
  stats: [
    {
      id: "years",
      icon: "medal",
      value: "10+",
      label: "Years of Experience",
    },
    {
      id: "events",
      icon: "camera",
      value: "800+",
      label: "Events Covered",
    },
    {
      id: "clients",
      icon: "people",
      value: "500+",
      label: "Happy Clients",
    },
    {
      id: "memories",
      icon: "images",
      value: "Millions",
      label: "of Memories Preserved",
    },
    {
      id: "coverage",
      icon: "map-pin",
      value: "Across the Philippines",
      label: "From Luzon to Mindanao",
    },
  ],
  journey: {
    label: "Our Journey",
    title: "A Journey of Growth and Purpose",
    description: "From a small beginnings to a trusted name in the industry.",
    ctaLabel: "Our Milestones",
    ctaHref: "#milestones",
    milestones: [
      {
        id: "2013",
        year: "2013",
        title: "The Beginning",
        description:
          "Started with a camera and a passion for capturing real moments.",
      },
      {
        id: "2015",
        year: "2015",
        title: "First Milestone",
        description:
          "Covered our first major wedding and corporate events.",
      },
      {
        id: "2018",
        year: "2018",
        title: "Growing Team",
        description:
          "Expanded our team and invested in better gear and technology.",
      },
      {
        id: "2021",
        year: "2021",
        title: "New Creative Era",
        description:
          "Brought cinematic storytelling to the next level with films that connect.",
      },
      {
        id: "2024",
        year: "2024+",
        title: "Beyond Moments",
        description:
          "Continuing our mission to preserve memories and inspire generations.",
      },
    ],
  },
};
