import { NextResponse } from "next/server";
import { testimonials } from "@/data";

export async function GET() {
  return NextResponse.json(testimonials);
}
