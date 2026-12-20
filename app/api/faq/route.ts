// app/api/faq/route.ts
export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const faqs = await prisma.fAQ.findMany({ where: { published: true }, orderBy: { order: "asc" } });
    return NextResponse.json(faqs);
  } catch (err) {
    return NextResponse.json([], { status: 200 });
  }
}
