// app/api/products/[id]/visibility/route.ts
export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const schema = z.object({ isHidden: z.boolean() });

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const parsed = schema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const product = await prisma.product.update({
      where: { id: params.id },
      data: { isHidden: parsed.data.isHidden },
      select: { id: true, isHidden: true },
    });
    return NextResponse.json(product);
  } catch (err: any) {
    console.error("Product visibility error:", err);
    return NextResponse.json({ error: err.message ?? "Failed to update product" }, { status: 500 });
  }
}
