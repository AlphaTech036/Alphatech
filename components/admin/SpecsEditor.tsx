// components/admin/SpecsEditor.tsx
"use client";

import { Plus, X } from "lucide-react";
import type { SpecRow } from "@/lib/specs";

const PRESETS = [
  "Processor", "RAM", "Storage", "Display", "Graphics",
  "Battery", "Operating System", "Ports", "Weight", "Warranty", "Configuration",
];

export default function SpecsEditor({
  rows, onChange,
}: { rows: SpecRow[]; onChange: (rows: SpecRow[]) => void }) {
  const used = new Set(rows.map((r) => r.label.trim().toLowerCase()));

  function update(i: number, field: keyof SpecRow, value: string) {
    onChange(rows.map((r, idx) => (idx === i ? { ...r, [field]: value } : r)));
  }
  function add(label = "") { onChange([...rows, { label, value: "" }]); }
  function remove(i: number) { onChange(rows.filter((_, idx) => idx !== i)); }

  const input = "w-full bg-slate-950 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-sky-400";

  return (
    <div>
      <div className="flex flex-wrap gap-1.5 mb-4">
        {PRESETS.filter((p) => !used.has(p.toLowerCase())).map((p) => (
          <button key={p} type="button" onClick={() => add(p)}
            className="text-xs px-2.5 py-1 rounded-full bg-slate-800 hover:bg-sky-500/20 hover:text-sky-300 text-slate-300 transition-colors">
            + {p}
          </button>
        ))}
      </div>

      {rows.length === 0 && (
        <p className="text-xs text-slate-500 mb-3">No specifications yet. Tap a name above or add a custom row.</p>
      )}

      <div className="space-y-2">
        {rows.map((r, i) => (
          <div key={i} className="grid grid-cols-[1fr_1.4fr_auto] gap-2 items-center">
            <input value={r.label} onChange={(e) => update(i, "label", e.target.value)} placeholder="e.g. RAM" className={input} />
            <input value={r.value} onChange={(e) => update(i, "value", e.target.value)} placeholder="e.g. 8GB DDR4" className={input} />
            <button type="button" onClick={() => remove(i)} title="Remove row"
              className="h-9 w-9 flex items-center justify-center rounded-lg bg-slate-800 hover:bg-red-900/50 text-slate-400 hover:text-red-400 transition-colors">
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      <button type="button" onClick={() => add()}
        className="mt-3 flex items-center gap-1.5 text-sm text-sky-400 hover:text-sky-300">
        <Plus className="h-4 w-4" /> Add custom row
      </button>
    </div>
  );
}
