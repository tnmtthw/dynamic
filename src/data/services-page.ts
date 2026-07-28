import type { ServiceOffering, ServicesPage } from "@/types";

const weddingGallery = [
  {
    id: "g1",
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
    caption: "John & Angela",
    location: "Tagaytay Highlands",
  },
  {
    id: "g2",
    src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80",
    caption: "Chris & Mia",
    location: "Villa De Oro, Tagaytay",
  },
  {
    id: "g3",
    src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1200&q=80",
    caption: "Reception Moments",
    location: "Manila",
  },
  {
    id: "g4",
    src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80",
    caption: "Golden Hour",
    location: "Philippines",
  },
  {
    id: "g5",
    src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80",
    caption: "First Dance",
    location: "Makati",
  },
];

const eventTags = [
  "Weddings",
  "Debuts",
  "Birthdays",
  "Christenings",
  "Corporate Events",
  "All Events",
];

function detail(
  tagline: string,
  description: string,
  included: string[],
  highlights: ServiceOffering["detail"]["highlights"],
  gallery = weddingGallery,
  perfectFor = eventTags
): ServiceOffering["detail"] {
  return { tagline, description, included, highlights, perfectFor, gallery };
}

export const servicesPage: ServicesPage = {
  hero: {
    label: "Our Services",
    title: "Everything We Do, We Do With Purpose.",
    description:
      "From capturing genuine moments to creating cinematic stories, we offer services that fit every kind of event and every kind of story.",
    ctaLabel: "Watch Showreel",
    ctaHref: "#showreel",
    image:
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1920&q=80",
  },
  highlights: [
    {
      id: "years",
      icon: "crown",
      title: "10+ Years Experience",
      description: "A decade of capturing timeless moments.",
    },
    {
      id: "gear",
      icon: "camera",
      title: "High Quality Gear",
      description: "Professional equipment for stunning results.",
    },
    {
      id: "team",
      icon: "people",
      title: "Passionate Team",
      description: "Creative storytellers who care about your story.",
    },
    {
      id: "trusted",
      icon: "shield",
      title: "Reliable & Trusted",
      description: "Committed to delivering beyond expectations.",
    },
    {
      id: "delivery",
      icon: "clock",
      title: "On-Time Delivery",
      description: "We value your time as much as you do.",
    },
  ],
  offerings: [
    {
      id: "photo-coverage",
      icon: "photo",
      title: "Photo Coverage",
      summary: "High-quality photos that capture every emotion and detail.",
      image:
        "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
      detail: detail(
        "Every Moment. Beautifully Captured.",
        "We focus on real moments and genuine emotions, delivering high-quality images you'll treasure for a lifetime.",
        [
          "Unlimited high-resolution photos",
          "Online gallery (View & Download)",
          "Photo enhancement & color grading",
          "Free AVP Slideshow",
          "1 Professional Photographer",
          "No time limit (program-based events)",
        ],
        [
          {
            id: "hq",
            icon: "camera",
            title: "High Quality",
            description: "Professionally edited photos in high resolution.",
          },
          {
            id: "gallery",
            icon: "gallery",
            title: "Online Gallery",
            description: "Easy access to view and download.",
          },
          {
            id: "delivery",
            icon: "package",
            title: "Fast Delivery",
            description: "Receive your photos in 7-14 working days.",
          },
          {
            id: "time",
            icon: "clock",
            title: "No Time Limit",
            description: "We stay until the last moment of your event.",
          },
        ]
      ),
    },
    {
      id: "video-coverage",
      icon: "video",
      title: "Video Coverage",
      summary: "Cinematic videos that bring your story to life.",
      image:
        "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=900&q=80",
      detail: detail(
        "Your Story, Told in Motion.",
        "From vows to the last dance, we craft cinematic films that let you relive every emotion.",
        [
          "Cinematic event coverage",
          "3–5 minute highlight film",
          "Full ceremony & reception coverage",
          "Licensed music",
          "1 Professional Videographer",
          "Color graded final delivery",
        ],
        [
          {
            id: "cine",
            icon: "film",
            title: "Cinematic",
            description: "Story-driven films with polished edits.",
          },
          {
            id: "highlight",
            icon: "gallery",
            title: "Highlight Film",
            description: "A shareable short film of your day.",
          },
          {
            id: "delivery",
            icon: "package",
            title: "Fast Delivery",
            description: "Receive your film in 14-21 working days.",
          },
          {
            id: "time",
            icon: "clock",
            title: "Full Coverage",
            description: "We capture the complete celebration.",
          },
        ]
      ),
    },
    {
      id: "same-day-edit",
      icon: "same-day",
      title: "SDE (Same Day Edit)",
      summary:
        "Relive your special day with a beautifully edited video on the same day.",
      image:
        "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=900&q=80",
      detail: detail(
        "Relive It Before the Night Ends.",
        "Our on-site editors craft a highlight film ready to screen during your reception.",
        [
          "Same-day highlight film",
          "3–5 minute SDE video",
          "On-site editing workstation",
          "Licensed music",
          "1 Videographer + 1 Editor",
          "Reception premiere ready",
        ],
        [
          {
            id: "sde",
            icon: "film",
            title: "Same Day",
            description: "Edited and ready the night of your event.",
          },
          {
            id: "onsite",
            icon: "package",
            title: "On-Site Edit",
            description: "Live editing while your event unfolds.",
          },
          {
            id: "music",
            icon: "gallery",
            title: "Licensed Music",
            description: "Soundtrack curated for your story.",
          },
          {
            id: "team",
            icon: "people",
            title: "Dedicated Team",
            description: "Videographer and editor on site.",
          },
        ]
      ),
    },
    {
      id: "drone-coverage",
      icon: "drone",
      title: "Drone Coverage",
      summary: "Breathtaking aerial shots that add a new perspective.",
      image:
        "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=900&q=80",
      detail: detail(
        "Elevate Your Story From Above.",
        "Licensed aerial coverage that reveals venue scale, scenery, and cinematic establishing shots.",
        [
          "Licensed drone pilot",
          "Aerial photo & video",
          "Venue establishing shots",
          "Cinematic flyovers",
          "Safety-compliant operations",
          "Edited aerial highlights",
        ],
        [
          {
            id: "aerial",
            icon: "drone",
            title: "Aerial Views",
            description: "Stunning perspectives from above.",
          },
          {
            id: "safe",
            icon: "package",
            title: "Licensed",
            description: "Safe and compliant drone operations.",
          },
          {
            id: "cine",
            icon: "film",
            title: "Cinematic",
            description: "Smooth flyovers for your film.",
          },
          {
            id: "venue",
            icon: "gallery",
            title: "Venue Scale",
            description: "Show the full beauty of your location.",
          },
        ]
      ),
    },
    {
      id: "event-content",
      icon: "content-creator",
      title: "Event Content Creation",
      summary: "Short-form content for social media that gets noticed.",
      image:
        "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=900&q=80",
      detail: detail(
        "Social-Ready Moments, Instantly.",
        "Vertical, snackable content crafted for Instagram, TikTok, and Reels during your event.",
        [
          "Short-form vertical videos",
          "On-site content creator",
          "Story & Reels ready cuts",
          "Trending edit styles",
          "Same-day social drafts",
          "Optimized for mobile",
        ],
        [
          {
            id: "social",
            icon: "phone",
            title: "Social First",
            description: "Vertical content built for feeds.",
          },
          {
            id: "fast",
            icon: "clock",
            title: "Fast Turnaround",
            description: "Drafts ready during or after the event.",
          },
          {
            id: "trend",
            icon: "film",
            title: "Trending Edits",
            description: "Modern styles that perform.",
          },
          {
            id: "share",
            icon: "gallery",
            title: "Share Ready",
            description: "Upload-ready files for your channels.",
          },
        ]
      ),
    },
    {
      id: "instant-print",
      icon: "printer",
      title: "Instant Print Souvenir",
      summary:
        "Unlimited on-site printing for guests to take home and cherish.",
      image:
        "https://images.unsplash.com/photo-1452587925148-ce544e77fc47?auto=format&fit=crop&w=900&q=80",
      detail: detail(
        "Memories Guests Can Hold.",
        "On-site printing that turns candid moments into keepsakes your guests take home.",
        [
          "Unlimited on-site prints",
          "Instant photo delivery",
          "Custom branded templates",
          "Guest-ready souvenirs",
          "Dedicated print attendant",
          "High-quality photo paper",
        ],
        [
          {
            id: "print",
            icon: "printer",
            title: "Instant Prints",
            description: "Photos ready in minutes.",
          },
          {
            id: "brand",
            icon: "package",
            title: "Custom Design",
            description: "Branded layouts for your event.",
          },
          {
            id: "guest",
            icon: "people",
            title: "Guest Favorite",
            description: "Keepsakes everyone loves.",
          },
          {
            id: "quality",
            icon: "camera",
            title: "High Quality",
            description: "Sharp prints on premium paper.",
          },
        ]
      ),
    },
    {
      id: "photoman",
      icon: "photoman",
      title: "Photoman Service",
      summary:
        "Dedicated photographer roaming around to capture every moment.",
      image:
        "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&w=900&q=80",
      detail: detail(
        "Always Ready for the Candid Shot.",
        "A roaming photoman who keeps the energy high and makes sure no guest moment is missed.",
        [
          "Roaming photographer",
          "Candid guest coverage",
          "Instant interaction shots",
          "Unlimited candid photos",
          "Online gallery inclusion",
          "Flexible event coverage",
        ],
        [
          {
            id: "roam",
            icon: "people",
            title: "Roaming",
            description: "Covers the whole venue floor.",
          },
          {
            id: "candid",
            icon: "camera",
            title: "Candid Shots",
            description: "Natural moments as they happen.",
          },
          {
            id: "fun",
            icon: "gallery",
            title: "Guest Energy",
            description: "Keeps the celebration lively.",
          },
          {
            id: "flex",
            icon: "clock",
            title: "Flexible",
            description: "Adapts to your event flow.",
          },
        ]
      ),
    },
    {
      id: "receipt-booth",
      icon: "receipt",
      title: "Receipt Booth",
      summary: "Instant printed receipts with your photos — fun and unique!",
      image:
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80",
      detail: detail(
        "A Fun Twist on Photo Souvenirs.",
        "A playful booth experience that prints photo receipts guests will love to share and keep.",
        [
          "Custom receipt designs",
          "Instant thermal prints",
          "Fun photo prompts",
          "Branded event details",
          "Attendant-assisted booth",
          "Shareable keepsakes",
        ],
        [
          {
            id: "fun",
            icon: "printer",
            title: "Unique Prints",
            description: "Receipt-style photo souvenirs.",
          },
          {
            id: "brand",
            icon: "package",
            title: "Custom Branding",
            description: "Your event details on every print.",
          },
          {
            id: "fast",
            icon: "clock",
            title: "Instant",
            description: "Printed while guests wait.",
          },
          {
            id: "share",
            icon: "gallery",
            title: "Shareable",
            description: "A memorable guest experience.",
          },
        ]
      ),
    },
    {
      id: "corporate-events",
      icon: "corporate",
      title: "Corporate & Events",
      summary: "Professional coverage for corporate functions and events.",
      image:
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80",
      detail: detail(
        "Professional Coverage That Represents Your Brand.",
        "From conferences to product launches, we deliver polished photo and video assets for marketing and documentation.",
        [
          "Event photo documentation",
          "Highlight video options",
          "Speaker & stage coverage",
          "Brand-aligned edits",
          "Same-day select delivery available",
          "Dedicated event team",
        ],
        [
          {
            id: "brand",
            icon: "briefcase",
            title: "Brand Ready",
            description: "Assets for reports and marketing.",
          },
          {
            id: "stage",
            icon: "camera",
            title: "Stage Coverage",
            description: "Speakers, panels, and key moments.",
          },
          {
            id: "fast",
            icon: "package",
            title: "Quick Selects",
            description: "Same-day selects when needed.",
          },
          {
            id: "team",
            icon: "people",
            title: "Pro Team",
            description: "Experienced corporate coverage.",
          },
        ],
        [
          {
            id: "c1",
            src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80",
            caption: "AHD PLDT Demo",
            location: "Dusit Thani Manila",
          },
          {
            id: "c2",
            src: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1200&q=80",
            caption: "Conference Keynote",
            location: "Manila",
          },
          {
            id: "c3",
            src: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80",
            caption: "Product Launch",
            location: "BGC",
          },
          {
            id: "c4",
            src: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
            caption: "Networking Night",
            location: "Makati",
          },
          {
            id: "c5",
            src: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?auto=format&fit=crop&w=1200&q=80",
            caption: "Award Night",
            location: "Philippines",
          },
        ],
        ["Corporate Events", "Conferences", "Product Launches", "Brand Activations"]
      ),
    },
    {
      id: "real-estate",
      icon: "real-estate",
      title: "Real Estate & Property",
      summary: "High-quality photos and videos that showcase properties.",
      image:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
      detail: detail(
        "Spaces That Sell Themselves.",
        "Clean, inviting property visuals that help listings stand out online and in print.",
        [
          "Interior & exterior photos",
          "Property walkthrough video",
          "Twilight shoot options",
          "Drone add-on available",
          "Quick listing delivery",
          "Web-optimized exports",
        ],
        [
          {
            id: "listing",
            icon: "home",
            title: "Listing Ready",
            description: "Photos optimized for portals.",
          },
          {
            id: "walk",
            icon: "film",
            title: "Walkthrough",
            description: "Video tours that convert buyers.",
          },
          {
            id: "drone",
            icon: "drone",
            title: "Aerial Add-on",
            description: "Optional drone for property scale.",
          },
          {
            id: "fast",
            icon: "package",
            title: "Fast Delivery",
            description: "Quick turnaround for listings.",
          },
        ],
        [
          {
            id: "r1",
            src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
            caption: "Modern Residence",
            location: "Tagaytay",
          },
          {
            id: "r2",
            src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
            caption: "Living Space",
            location: "Quezon City",
          },
          {
            id: "r3",
            src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
            caption: "Kitchen Detail",
            location: "Makati",
          },
          {
            id: "r4",
            src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
            caption: "Outdoor View",
            location: "Batangas",
          },
          {
            id: "r5",
            src: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80",
            caption: "Condo Interior",
            location: "BGC",
          },
        ],
        ["Residential", "Commercial", "Developments", "Vacation Properties"]
      ),
    },
  ],
  cta: {
    title: "Need something custom?",
    description:
      "We'd love to hear your ideas and create a package that fits your vision.",
    ctaLabel: "Get in Touch",
    ctaHref: "/#contact",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80",
  },
};
