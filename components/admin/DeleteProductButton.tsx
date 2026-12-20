// components/admin/DeleteProductButton.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";

export default function DeleteProductButton({ id, name }: { id: string; name: string }) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleDelete() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Failed to delete product");
      }
      router.refresh();
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  }

  if (confirming) {
    return (
      <div className="flex items-center gap-1.5 flex-1 sm:flex-none">
        <button onClick={handleDelete} disabled={loading}
          className="h-9 sm:h-8 flex-1 sm:flex-none px-2.5 text-xs font-semibold rounded-lg bg-red-600 hover:bg-red-700 text-white transition-colors disabled:opacity-60">
          {loading ? "..." : "Delete"}
        </button>
        <button onClick={() => { setConfirming(false); setError(""); }}
          className="h-9 sm:h-8 flex-1 sm:flex-none px-2.5 text-xs rounded-lg bg-slate-700 text-slate-300 hover:bg-slate-600 transition-colors">
          Cancel
        </button>
        {error && <p className="text-[10px] text-red-400 ml-1 shrink-0">{error}</p>}
      </div>
    );
  }

  return (
    <button onClick={() => setConfirming(true)}
      className="h-9 sm:h-8 sm:w-8 flex items-center justify-center gap-1.5 rounded-lg bg-slate-800 hover:bg-red-900/50 text-slate-400 hover:text-red-400 transition-colors px-3 sm:px-0"
      title={`Delete ${name}`}>
      <Trash2 className="h-3.5 w-3.5" />
      <span className="sm:hidden text-xs">Delete</span>
    </button>
  );
}
