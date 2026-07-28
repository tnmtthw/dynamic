import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import {
  PackagesCta,
  PackagesHero,
  PackagesPerks,
  PackagesPlans,
} from "@/components/packages/PackagesSections";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export const metadata: Metadata = {
  title: "Packages | Dynamic Photo & Video Services",
  description:
    "Packages made for every story. Photo, video, photo + video, and same day edit coverage for weddings, debuts, birthdays, christenings, corporate, and real estate.",
};

export default function PackagesRoutePage() {
  return (
    <main className="min-h-screen bg-[#0e0e0e]">
      <Navbar />
      <PackagesHero />
      <PackagesPlans />
      <PackagesPerks />
      <PackagesCta />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
