// app/admin/products/page.tsx
export const dynamic = "force-dynamic";

import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Plus, Pencil } from "lucide-react";
import DeleteProductButton from "@/components/admin/DeleteProductButton";
import HideProductButton from "@/components/admin/HideProductButton";

function formatPrice(n: number) { return "₦" + n.toLocaleString("en-NG"); }

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
    include: { category: { select: { name: true } } },
  });

  const hiddenCount = products.filter((p) => p.isHidden).length;
  const stockClass = (n: number) =>
    n > 5 ? "bg-green-900/50 text-green-400" : n > 0 ? "bg-yellow-900/50 text-yellow-400" : "bg-red-900/50 text-red-400";

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="font-bold text-2xl text-white">Products</h1>
          <p className="text-sm text-slate-400 mt-1">
            {products.length} products in your store
            {hiddenCount > 0 && <span className="text-amber-400"> · {hiddenCount} hidden</span>}
          </p>
        </div>
        <Link href="/admin/products/new" className="flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-600 text-white font-semibold text-sm px-4 py-2.5 rounded-lg transition-colors shrink-0">
          <Plus className="h-4 w-4" /> Add product
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-xl px-5 py-10 text-center">
          <p className="text-sm text-slate-500">No products yet. <Link href="/admin/products/new" className="text-sky-400 hover:underline">Add your first product</Link></p>
        </div>
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden md:block bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-800">
                    {["PRODUCT", "CATEGORY", "PRICE", "STOCK", "CONDITION"].map((h) => (
                      <th key={h} className="text-left px-5 py-3 text-[10px] text-slate-500 tracking-widest font-medium">{h}</th>
                    ))}
                    <th className="text-right px-5 py-3 text-[10px] text-slate-500 tracking-widest font-medium">ACTIONS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {products.map((p) => (
                    <tr key={p.id} className={`hover:bg-slate-800/50 transition-colors ${p.isHidden ? "opacity-60" : ""}`}>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <p className="font-semibold text-sm text-white line-clamp-1">{p.name}</p>
                          {p.isHidden && <span className="text-[10px] bg-amber-900/40 text-amber-400 px-2 py-0.5 rounded-full shrink-0">Hidden</span>}
                        </div>
                        <p className="font-mono text-[10px] text-slate-500 mt-0.5">{p.sku ?? "—"}</p>
                      </td>
                      <td className="px-5 py-4 text-sm text-slate-400">{p.category?.name ?? "—"}</td>
                      <td className="px-5 py-4 font-bold text-sm text-white">{formatPrice(p.price)}</td>
                      <td className="px-5 py-4"><span className={`font-mono text-xs px-2 py-0.5 rounded-full ${stockClass(p.stockQuantity)}`}>{p.stockQuantity} units</span></td>
                      <td className="px-5 py-4 font-mono text-xs text-slate-400">{p.condition}</td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <Link href={`/admin/products/${p.id}/edit`} title="Edit" className="h-8 w-8 flex items-center justify-center rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"><Pencil className="h-3.5 w-3.5" /></Link>
                          <HideProductButton id={p.id} name={p.name} isHidden={p.isHidden} />
                          <DeleteProductButton id={p.id} name={p.name} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile cards */}
          <div className="md:hidden space-y-3">
            {products.map((p) => (
              <div key={p.id} className={`bg-slate-900 border rounded-xl p-4 ${p.isHidden ? "border-amber-900/50" : "border-slate-800"}`}>
                <div className={p.isHidden ? "opacity-60" : ""}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-sm text-white line-clamp-2">{p.name}</p>
                      <p className="font-mono text-[10px] text-slate-500 mt-0.5">{p.sku ?? "No SKU"}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1 shrink-0">
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">{p.condition}</span>
                      {p.isHidden && <span className="text-[10px] bg-amber-900/40 text-amber-400 px-2 py-0.5 rounded-full">Hidden</span>}
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-800">
                    <div>
                      <p className="font-bold text-white">{formatPrice(p.price)}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{p.category?.name ?? "Uncategorized"}</p>
                    </div>
                    <span className={`font-mono text-xs px-2 py-0.5 rounded-full ${stockClass(p.stockQuantity)}`}>{p.stockQuantity} in stock</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-3">
                  <Link href={`/admin/products/${p.id}/edit`} className="flex-1 flex items-center justify-center gap-1.5 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium transition-colors">
                    <Pencil className="h-3.5 w-3.5" /> Edit
                  </Link>
                  <HideProductButton id={p.id} name={p.name} isHidden={p.isHidden} />
                  <DeleteProductButton id={p.id} name={p.name} />
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
