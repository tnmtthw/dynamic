import { NextResponse } from "next/server";
import { packagesPage } from "@/data";

export async function GET() {
  return NextResponse.json(packagesPage);
}
