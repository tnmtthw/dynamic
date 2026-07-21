import { NextResponse } from "next/server";
import { featuredStories } from "@/data";

export async function GET() {
  return NextResponse.json(featuredStories);
}
