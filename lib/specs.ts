// lib/specs.ts
// Specs are stored in Product.specs (a JSON field) as a simple object:
//   { "Processor": "Intel Core i5", "RAM": "8GB", ... }
// normalizeSpecs() also understands older shapes, so existing products keep working.

export type SpecRow = { label: string; value: string };

export function normalizeSpecs(raw: unknown): SpecRow[] {
  if (!raw) return [];
  if (Array.isArray(raw)) {
    return raw
      .map((r: any) => ({
        label: String(r?.label ?? r?.key ?? r?.name ?? ""),
        value: String(r?.value ?? ""),
      }))
      .filter((r) => r.label || r.value);
  }
  if (typeof raw === "object") {
    return Object.entries(raw as Record<string, unknown>).map(([label, value]) => ({
      label,
      value: typeof value === "object" && value !== null ? JSON.stringify(value) : String(value ?? ""),
    }));
  }
  return [];
}

export function rowsToSpecs(rows: SpecRow[]): Record<string, string> | null {
  const obj: Record<string, string> = {};
  for (const r of rows) {
    const label = r.label.trim();
    const value = r.value.trim();
    if (label && value) obj[label] = value;
  }
  return Object.keys(obj).length ? obj : null;
}
