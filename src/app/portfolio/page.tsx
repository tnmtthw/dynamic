import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import {
  PortfolioGrid,
  PortfolioHero,
} from "@/components/portfolio/PortfolioSections";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export const metadata: Metadata = {
  title: "Portfolio | Dynamic Photo & Video Services",
  description:
    "Every event is unique. Every story is beautiful. Explore weddings, debuts, birthdays, christenings, corporate, and real estate stories we've captured.",
};

export default function PortfolioRoutePage() {
  return (
    <main className="min-h-screen bg-[#0e0e0e]">
      <Navbar />
      <PortfolioHero />
      <PortfolioGrid />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
