import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import {
  ServicesCta,
  ServicesGrid,
  ServicesHero,
  ServicesHighlights,
} from "@/components/services/ServicesSections";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export const metadata: Metadata = {
  title: "Services | Dynamic Photo & Video Services",
  description:
    "Everything we do, we do with purpose. Photo, video, same day edit, drone, content creation, and more for every kind of event.",
};

export default function ServicesRoutePage() {
  return (
    <main className="min-h-screen bg-[#0e0e0e]">
      <Navbar />
      <ServicesHero />
      <ServicesHighlights />
      <ServicesGrid />
      <ServicesCta />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
