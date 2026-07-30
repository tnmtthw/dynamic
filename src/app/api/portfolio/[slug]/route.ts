import { NextResponse } from "next/server";
import { portfolioPage } from "@/data";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const project = portfolioPage.projects.find((item) => item.slug === slug);

  if (!project) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  const related = portfolioPage.projects
    .filter(
      (item) =>
        item.slug !== project.slug && item.categoryId === project.categoryId
    )
    .slice(0, 3);

  return NextResponse.json({ project, related });
}
