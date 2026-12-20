// components/faq/FAQAccordion.tsx
"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

type FAQ = { id: string; question: string; answer: string };

export default function FAQAccordion({ faqs }: { faqs: FAQ[] }) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);
  return (
    <div className="space-y-3">
      {faqs.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div key={faq.id} className="border border-slate-200 rounded-xl overflow-hidden">
            <button onClick={() => setOpenId(isOpen ? null : faq.id)} className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-slate-50 transition-colors">
              <span className="font-semibold text-slate-900 text-sm sm:text-base">{faq.question}</span>
              <ChevronDown className={`h-4 w-4 text-sky-500 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
            </button>
            {isOpen && <div className="px-5 pb-4"><p className="text-slate-600 text-sm leading-relaxed">{faq.answer}</p></div>}
          </div>
        );
      })}
    </div>
  );
}
