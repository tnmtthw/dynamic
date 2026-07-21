import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { WhatWeDo } from "@/components/WhatWeDo";
import { FeaturedStories } from "@/components/FeaturedStories";
import { Services } from "@/components/Services";
import { Journey } from "@/components/Journey";
import { BookingSection } from "@/components/BookingSection";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0e0e0e]">
      <Navbar />
      <Hero />
      <WhatWeDo />
      <FeaturedStories />
      <Services />
      <Journey />
      <BookingSection />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
