import { NextResponse } from "next/server";
import { portfolioPage } from "@/data";

export async function GET() {
  return NextResponse.json(portfolioPage);
}
