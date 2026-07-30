import type { PortfolioPage, PortfolioProject } from "@/types";

function gallery(
  images: { id: string; src: string; alt: string }[]
): PortfolioProject["gallery"] {
  return images;
}

export const portfolioPage: PortfolioPage = {
  title: "Our Portfolio",
  watermark: "PORTFOLIO",
  description:
    "Every event is unique. Every story is beautiful. Here are some of the moments we've had the honor to capture.",
  categories: [
    { id: "all", label: "All" },
    { id: "weddings", label: "Weddings" },
    { id: "debuts", label: "Debuts" },
    { id: "birthdays", label: "Birthdays" },
    { id: "christenings", label: "Christenings" },
    { id: "corporate", label: "Corporate" },
    { id: "real-estate", label: "Real Estate" },
  ],
  projects: [
    {
      id: "john-angela",
      slug: "john-angela",
      categoryId: "weddings",
      categoryLabel: "Wedding",
      title: "John & Angela",
      location: "Tagaytay Highlands",
      coverImage:
        "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=80",
      date: "2024",
      excerpt:
        "A golden-hour celebration filled with quiet vows and joyful reception moments.",
      story:
        "John and Angela wanted a film that felt cinematic yet intimate. From the first look overlooking Tagaytay's ridges to the last dance under warm lights, we documented every emotion with photo and video coverage that preserved the day exactly as they lived it.",
      services: ["Photo Coverage", "Video Coverage", "Drone Coverage"],
      size: "sm",
      gallery: gallery([
        {
          id: "ja1",
          src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
          alt: "Couple portrait",
        },
        {
          id: "ja2",
          src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80",
          alt: "Ceremony",
        },
        {
          id: "ja3",
          src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1200&q=80",
          alt: "Reception",
        },
        {
          id: "ja4",
          src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80",
          alt: "Golden hour",
        },
        {
          id: "ja5",
          src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80",
          alt: "First dance",
        },
        {
          id: "ja6",
          src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=80",
          alt: "Details",
        },
      ]),
    },
    {
      id: "reena-18th",
      slug: "reena-18th",
      categoryId: "debuts",
      categoryLabel: "Debut",
      title: "Reena's 18th",
      location: "Sunbay Event Place",
      coverImage:
        "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1400&q=80",
      date: "2024",
      excerpt:
        "An elegant debut night of soft lights, meaningful rituals, and unforgettable dances.",
      story:
        "Reena's 18th was a celebration of grace and joy. We captured the cotillion, parent dances, and quiet moments between guests — building a gallery and highlight film she and her family will revisit for years.",
      services: ["Photo Coverage", "Video Coverage", "Same Day Edit"],
      size: "sm",
      gallery: gallery([
        {
          id: "r1",
          src: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1200&q=80",
          alt: "Debutante portrait",
        },
        {
          id: "r2",
          src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80",
          alt: "Reception hall",
        },
        {
          id: "r3",
          src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80",
          alt: "Celebration",
        },
        {
          id: "r4",
          src: "https://images.unsplash.com/photo-1478146896981-b80fe463b330?auto=format&fit=crop&w=1200&q=80",
          alt: "Guests dancing",
        },
        {
          id: "r5",
          src: "https://images.unsplash.com/photo-1527529482836-4698179dc4ce?auto=format&fit=crop&w=1200&q=80",
          alt: "Table details",
        },
        {
          id: "r6",
          src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80",
          alt: "Cake moment",
        },
      ]),
    },
    {
      id: "timothy-james",
      slug: "timothy-james",
      categoryId: "birthdays",
      categoryLabel: "Birthday",
      title: "Timothy James",
      location: "Jolly Land Manila",
      coverImage:
        "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1400&q=80",
      date: "2023",
      excerpt:
        "A playful birthday party packed with color, laughter, and family warmth.",
      story:
        "Timothy's party was pure energy. We focused on candid reactions, parent-and-child moments, and the little details that make kids' celebrations feel magical — delivered as a bright, shareable gallery.",
      services: ["Photo Coverage", "Instant Print Souvenir"],
      size: "sm",
      gallery: gallery([
        {
          id: "t1",
          src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80",
          alt: "Birthday celebration",
        },
        {
          id: "t2",
          src: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=1200&q=80",
          alt: "Party balloons",
        },
        {
          id: "t3",
          src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80",
          alt: "Kids party",
        },
        {
          id: "t4",
          src: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=80",
          alt: "Party lights",
        },
        {
          id: "t5",
          src: "https://images.unsplash.com/photo-1464347456481-4efd2e7d9b8d?auto=format&fit=crop&w=1200&q=80",
          alt: "Cake",
        },
        {
          id: "t6",
          src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80",
          alt: "Guests",
        },
      ]),
    },
    {
      id: "ahd-pldt",
      slug: "ahd-pldt-demo",
      categoryId: "corporate",
      categoryLabel: "Corporate",
      title: "AHD PLDT Demo",
      location: "Dusit Thani Manila",
      coverImage:
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1400&q=80",
      date: "2024",
      excerpt:
        "A polished corporate demo day with stage moments and brand-ready assets.",
      story:
        "For AHD PLDT's demo, we delivered clean documentation of speakers, product moments, and networking — optimized for marketing, reports, and internal sharing.",
      services: ["Corporate & Events", "Video Coverage"],
      size: "sm",
      gallery: gallery([
        {
          id: "a1",
          src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80",
          alt: "Conference stage",
        },
        {
          id: "a2",
          src: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1200&q=80",
          alt: "Keynote",
        },
        {
          id: "a3",
          src: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80",
          alt: "Audience",
        },
        {
          id: "a4",
          src: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
          alt: "Networking",
        },
        {
          id: "a5",
          src: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?auto=format&fit=crop&w=1200&q=80",
          alt: "Event hall",
        },
        {
          id: "a6",
          src: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80",
          alt: "Team discussion",
        },
      ]),
    },
    {
      id: "sage-avery",
      slug: "sage-avery",
      categoryId: "christenings",
      categoryLabel: "Christening",
      title: "Sage Avery",
      location: "Sta. Clara De Montefalco Parish",
      coverImage:
        "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1400&q=80",
      date: "2023",
      excerpt:
        "A tender christening morning of family, faith, and quiet celebration.",
      story:
        "We kept a soft, respectful approach through the ceremony and family gathering — focusing on Sage, the godparents, and the warmth shared between generations.",
      services: ["Photo Coverage", "Video Coverage"],
      size: "lg",
      gallery: gallery([
        {
          id: "s1",
          src: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1200&q=80",
          alt: "Christening moment",
        },
        {
          id: "s2",
          src: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1200&q=80",
          alt: "Family",
        },
        {
          id: "s3",
          src: "https://images.unsplash.com/photo-1476703993599-0035a21b17a9?auto=format&fit=crop&w=1200&q=80",
          alt: "Parents and baby",
        },
        {
          id: "s4",
          src: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=1200&q=80",
          alt: "Celebration",
        },
        {
          id: "s5",
          src: "https://images.unsplash.com/photo-1609220136736-443140cffec6?auto=format&fit=crop&w=1200&q=80",
          alt: "Church details",
        },
        {
          id: "s6",
          src: "https://images.unsplash.com/photo-1445633629932-0029acc44e88?auto=format&fit=crop&w=1200&q=80",
          alt: "Portrait",
        },
      ]),
    },
    {
      id: "condo-walkthrough",
      slug: "condo-unit-walkthrough",
      categoryId: "real-estate",
      categoryLabel: "Real Estate",
      title: "Condo Unit Walkthrough",
      location: "Acacia Estates",
      coverImage:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80",
      date: "2024",
      excerpt:
        "A clean property walkthrough designed to help the listing stand out online.",
      story:
        "Bright interiors, thoughtful angles, and a smooth video walkthrough helped this Acacia Estates unit feel inviting and move-in ready for buyers browsing online.",
      services: ["Real Estate & Property", "Drone Coverage"],
      size: "lg",
      gallery: gallery([
        {
          id: "c1",
          src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
          alt: "Exterior",
        },
        {
          id: "c2",
          src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
          alt: "Living room",
        },
        {
          id: "c3",
          src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
          alt: "Kitchen",
        },
        {
          id: "c4",
          src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
          alt: "Outdoor area",
        },
        {
          id: "c5",
          src: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80",
          alt: "Bedroom",
        },
        {
          id: "c6",
          src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
          alt: "Interior detail",
        },
      ]),
    },
    {
      id: "recognition-ceremony",
      slug: "recognition-ceremony",
      categoryId: "corporate",
      categoryLabel: "Corporate",
      title: "Recognition Ceremony",
      location: "Philippine Christian University",
      coverImage:
        "https://images.unsplash.com/photo-1523580494863-6f3031224bf7?auto=format&fit=crop&w=1400&q=80",
      date: "2024",
      excerpt:
        "An awards ceremony documenting achievements, pride, and campus pride.",
      story:
        "From stage presentations to proud family moments, we covered the recognition ceremony with clarity and warmth — delivering photos ready for the university's communications.",
      services: ["Corporate & Events", "Photo Coverage"],
      size: "lg",
      gallery: gallery([
        {
          id: "rc1",
          src: "https://images.unsplash.com/photo-1523580494863-6f3031224bf7?auto=format&fit=crop&w=1200&q=80",
          alt: "Graduation ceremony",
        },
        {
          id: "rc2",
          src: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80",
          alt: "Campus event",
        },
        {
          id: "rc3",
          src: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80",
          alt: "Students",
        },
        {
          id: "rc4",
          src: "https://images.unsplash.com/photo-1627556704302-624286462bf0?auto=format&fit=crop&w=1200&q=80",
          alt: "Award moment",
        },
        {
          id: "rc5",
          src: "https://images.unsplash.com/photo-1460518454800-bf0757adce42?auto=format&fit=crop&w=1200&q=80",
          alt: "Audience",
        },
        {
          id: "rc6",
          src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
          alt: "Group photo",
        },
      ]),
    },
  ],
};
