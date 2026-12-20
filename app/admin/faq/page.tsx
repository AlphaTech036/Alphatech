// app/admin/faq/page.tsx
"use client";

import { useState, useEffect } from "react";
import { Plus, Pencil, Trash2, Save, X, Loader, Eye, EyeOff } from "lucide-react";

type FAQ = { id: string; question: string; answer: string; order: number; published: boolean };

export default function AdminFAQPage() {
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ question: "", answer: "" });
  const [saving, setSaving] = useState(false);

  function load() {
    setLoading(true);
    fetch("/api/admin/faq").then((r) => r.json()).then((data) => { setFaqs(Array.isArray(data) ? data : []); setLoading(false); });
  }
  useEffect(() => { load(); }, []);

  function startEdit(faq: FAQ) { setEditingId(faq.id); setForm({ question: faq.question, answer: faq.answer }); setAdding(false); }
  function startAdd() { setAdding(true); setEditingId(null); setForm({ question: "", answer: "" }); }
  function cancel() { setEditingId(null); setAdding(false); setForm({ question: "", answer: "" }); }

  async function saveNew() {
    if (!form.question.trim() || !form.answer.trim()) return;
    setSaving(true);
    await fetch("/api/admin/faq", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setSaving(false); cancel(); load();
  }
  async function saveEdit(faq: FAQ) {
    if (!form.question.trim() || !form.answer.trim()) return;
    setSaving(true);
    await fetch(`/api/admin/faq/${faq.id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, order: faq.order, published: faq.published }) });
    setSaving(false); cancel(); load();
  }
  async function togglePublished(faq: FAQ) {
    await fetch(`/api/admin/faq/${faq.id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question: faq.question, answer: faq.answer, order: faq.order, published: !faq.published }) });
    load();
  }
  async function handleDelete(id: string) { await fetch(`/api/admin/faq/${id}`, { method: "DELETE" }); load(); }

  const inputClass = "w-full bg-slate-950 border border-slate-700 text-white rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-sky-400";

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="font-bold text-2xl text-white">FAQ Page</h1>
          <p className="text-sm text-slate-400 mt-1">Manage the questions shown on your public FAQ page.</p>
        </div>
        {!adding && (
          <button onClick={startAdd} className="flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-600 text-white font-semibold text-sm px-4 py-2.5 rounded-lg transition-colors shrink-0"><Plus className="h-4 w-4" /> Add question</button>
        )}
      </div>

      {adding && (
        <div className="bg-slate-900 border border-sky-800 rounded-xl p-5 mb-4 space-y-3">
          <input placeholder="Question" value={form.question} onChange={(e) => setForm((f) => ({ ...f, question: e.target.value }))} className={inputClass} />
          <textarea placeholder="Answer" rows={3} value={form.answer} onChange={(e) => setForm((f) => ({ ...f, answer: e.target.value }))} className={`${inputClass} resize-none`} />
          <div className="flex gap-2">
            <button onClick={saveNew} disabled={saving} className="flex items-center gap-1.5 bg-sky-500 hover:bg-sky-600 text-white text-sm font-semibold px-4 py-2 rounded-lg disabled:opacity-60">{saving ? <Loader className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />} Save</button>
            <button onClick={cancel} className="flex items-center gap-1.5 bg-slate-800 text-slate-300 text-sm font-semibold px-4 py-2 rounded-lg"><X className="h-3.5 w-3.5" /> Cancel</button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="flex items-center gap-2 text-slate-400 text-sm"><Loader className="h-4 w-4 animate-spin" /> Loading...</div>
      ) : faqs.length === 0 && !adding ? (
        <div className="bg-slate-900 border border-slate-800 rounded-xl px-5 py-10 text-center"><p className="text-sm text-slate-500">No FAQs yet. Add your first question above.</p></div>
      ) : (
        <div className="space-y-3">
          {faqs.map((faq) => (
            <div key={faq.id} className="bg-slate-900 border border-slate-800 rounded-xl p-4">
              {editingId === faq.id ? (
                <div className="space-y-3">
                  <input value={form.question} onChange={(e) => setForm((f) => ({ ...f, question: e.target.value }))} className={inputClass} />
                  <textarea rows={3} value={form.answer} onChange={(e) => setForm((f) => ({ ...f, answer: e.target.value }))} className={`${inputClass} resize-none`} />
                  <div className="flex gap-2">
                    <button onClick={() => saveEdit(faq)} disabled={saving} className="flex items-center gap-1.5 bg-sky-500 hover:bg-sky-600 text-white text-sm font-semibold px-4 py-2 rounded-lg disabled:opacity-60">{saving ? <Loader className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />} Save</button>
                    <button onClick={cancel} className="flex items-center gap-1.5 bg-slate-800 text-slate-300 text-sm font-semibold px-4 py-2 rounded-lg"><X className="h-3.5 w-3.5" /> Cancel</button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-semibold text-white text-sm flex-1">{faq.question}</p>
                    {!faq.published && <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded-full shrink-0">Hidden</span>}
                  </div>
                  <p className="text-slate-400 text-sm mt-1.5">{faq.answer}</p>
                  <div className="flex items-center gap-2 mt-3">
                    <button onClick={() => startEdit(faq)} className="flex items-center gap-1.5 h-8 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors"><Pencil className="h-3 w-3" /> Edit</button>
                    <button onClick={() => togglePublished(faq)} className="flex items-center gap-1.5 h-8 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors">{faq.published ? <><EyeOff className="h-3 w-3" /> Hide</> : <><Eye className="h-3 w-3" /> Show</>}</button>
                    <button onClick={() => handleDelete(faq.id)} className="flex items-center gap-1.5 h-8 px-3 rounded-lg bg-slate-800 hover:bg-red-900/50 text-slate-400 hover:text-red-400 text-xs font-medium transition-colors"><Trash2 className="h-3 w-3" /> Delete</button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
