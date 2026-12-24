// app/api/products/[id]/route.ts
export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { Prisma } from "@prisma/client";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  try {
    const product = await prisma.product.findUnique({
      where: { id: params.id },
      include: { category: true, reviews: { include: { user: { select: { name: true } } } } },
    });
    if (!product) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(product);
  } catch (err) {
    return NextResponse.json({ error: "Failed to fetch product" }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const body = await req.json();
    const product = await prisma.product.update({
      where: { id: params.id },
      data: {
        name: body.name, slug: body.slug, description: body.description,
        price: body.price, compareAtPrice: body.compareAtPrice, condition: body.condition,
        brand: body.brand, sku: body.sku, stockQuantity: body.stockQuantity,
        categoryId: body.categoryId, isFeatured: body.isFeatured, images: body.images,
        // undefined = leave as is, null = clear, object = save
        specs: body.specs === undefined ? undefined : body.specs === null ? Prisma.JsonNull : body.specs,
      },
    });
    return NextResponse.json(product);
  } catch (err: any) {
    console.error("Product update error:", err);
    if (err.code === "P2002") return NextResponse.json({ error: "A product with this slug already exists" }, { status: 409 });
    return NextResponse.json({ error: err.message ?? "Failed to update product" }, { status: 500 });
  }
}

const IN_ORDERS_MESSAGE = "This product is in past orders, so it can't be deleted. Use Hide instead.";

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const orderCount = await prisma.orderItem.count({ where: { productId: params.id } });
    if (orderCount > 0) {
      return NextResponse.json({ error: IN_ORDERS_MESSAGE }, { status: 409 });
    }

    await prisma.product.delete({ where: { id: params.id } });
    return NextResponse.json({ deleted: true });
  } catch (err: any) {
    console.error("Product delete error:", err);
    const text = String(err?.message ?? "");
    if (err?.code === "P2003" || /foreign key|RESTRICT|23001|23503/i.test(text)) {
      return NextResponse.json({ error: IN_ORDERS_MESSAGE }, { status: 409 });
    }
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
  }
}
