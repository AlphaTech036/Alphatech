// app/api/admin/faq/route.ts
export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const faqSchema = z.object({
  question: z.string().min(3),
  answer: z.string().min(3),
  order: z.number().optional(),
  published: z.boolean().optional(),
});

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "ADMIN") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const faqs = await prisma.fAQ.findMany({ orderBy: { order: "asc" } });
  return NextResponse.json(faqs);
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "ADMIN") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const body = await req.json();
    const parsed = faqSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
    const maxOrder = await prisma.fAQ.aggregate({ _max: { order: true } });
    const faq = await prisma.fAQ.create({
      data: { ...parsed.data, order: parsed.data.order ?? (maxOrder._max.order ?? 0) + 1 },
    });
    return NextResponse.json(faq, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Failed to create FAQ" }, { status: 500 });
  }
}
