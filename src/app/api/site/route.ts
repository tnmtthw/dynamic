import { NextResponse } from "next/server";
import { siteConfig } from "@/data";

export async function GET() {
  return NextResponse.json(siteConfig);
}
