import { NextResponse } from "next/server";
import { aboutPage } from "@/data";

export async function GET() {
  return NextResponse.json(aboutPage);
}
