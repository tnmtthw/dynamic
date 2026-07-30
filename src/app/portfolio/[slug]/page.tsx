import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { ProjectDetail } from "@/components/portfolio/ProjectDetail";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { portfolioPage } from "@/data";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return portfolioPage.projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolioPage.projects.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Project | Dynamic Photo & Video Services" };
  }

  return {
    title: `${project.title} | Portfolio`,
    description: project.excerpt,
  };
}

export default async function PortfolioProjectPage({ params }: Props) {
  const { slug } = await params;
  const exists = portfolioPage.projects.some((item) => item.slug === slug);

  if (!exists) notFound();

  return (
    <main className="min-h-screen bg-[#0e0e0e]">
      <Navbar />
      <ProjectDetail slug={slug} />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
