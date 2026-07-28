import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import {
  AboutHero,
  AboutJourney,
  AboutStats,
} from "@/components/about/AboutSections";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export const metadata: Metadata = {
  title: "About | Dynamic Photo & Video Services",
  description:
    "Behind every frame, there's a passion. Learn about Dynamic Photo & Video Services and our journey capturing moments across the Philippines.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#0e0e0e]">
      <Navbar />
      <AboutHero />
      <AboutStats />
      <AboutJourney />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
