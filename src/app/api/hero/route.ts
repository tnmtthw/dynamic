import { NextResponse } from "next/server";
import { heroSlides } from "@/data";

export async function GET() {
  return NextResponse.json(heroSlides);
}
