// components/admin/HideProductButton.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";

export default function HideProductButton({
  id, name, isHidden,
}: { id: string; name: string; isHidden: boolean }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  async function toggle() {
    setLoading(true);
    setFailed(false);
    try {
      const res = await fetch(`/api/products/${id}/visibility`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isHidden: !isHidden }),
      });
      if (!res.ok) throw new Error("failed");
      router.refresh();
    } catch {
      setFailed(true);
      setTimeout(() => setFailed(false), 3000);
    } finally {
      setLoading(false);
    }
  }

  const label = failed ? "Failed" : isHidden ? "Show" : "Hide";
  const title = isHidden ? `Show ${name} in the store` : `Hide ${name} from the store`;

  return (
    <button
      onClick={toggle}
      disabled={loading}
      title={title}
      className={`h-9 sm:h-8 sm:w-8 flex items-center justify-center gap-1.5 rounded-lg transition-colors px-3 sm:px-0 disabled:opacity-60 ${
        failed ? "bg-red-900/50 text-red-400"
        : isHidden ? "bg-amber-900/40 text-amber-400 hover:bg-amber-900/60"
        : "bg-slate-800 text-slate-300 hover:bg-slate-700"
      }`}
    >
      {isHidden ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
      <span className="sm:hidden text-xs">{label}</span>
    </button>
  );
}
