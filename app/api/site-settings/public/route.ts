// app/api/site-settings/public/route.ts
export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { getAllSettings } from "@/lib/site-settings";

export async function GET() {
  const settings = await getAllSettings();
  return NextResponse.json(settings);
}
