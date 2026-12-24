// components/store/ProductSpecs.tsx
// Works in both server and client pages (no hooks). Renders nothing if there are no specs.
import { normalizeSpecs } from "@/lib/specs";

export default function ProductSpecs({ specs }: { specs: unknown }) {
  const rows = normalizeSpecs(specs);
  if (rows.length === 0) return null;

  return (
    <section className="mt-8">
      <h2 className="font-bold text-lg text-slate-900 mb-3">Specifications &amp; configuration</h2>
      <dl className="border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-200 bg-white">
        {rows.map((r, i) => (
          <div key={`${r.label}-${i}`} className="grid grid-cols-[2fr_3fr] gap-3 px-4 py-3 text-sm">
            <dt className="font-medium text-slate-500">{r.label}</dt>
            <dd className="text-slate-900">{r.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
