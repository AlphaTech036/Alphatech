// app/faq/page.tsx
export const dynamic = "force-dynamic";

import { getAllSettings } from "@/lib/site-settings";
import { prisma } from "@/lib/prisma";
import FAQAccordion from "@/components/faq/FAQAccordion";
import Link from "next/link";
import { MessageCircle } from "lucide-react";

export const metadata = {
  title: "FAQ | Alphatech Computer Engineering & Technologies",
  description: "Frequently asked questions about repairs, orders, and our services.",
};

export default async function FAQPage() {
  const [settings, faqs] = await Promise.all([
    getAllSettings(),
    prisma.fAQ.findMany({ where: { published: true }, orderBy: { order: "asc" } }).catch(() => []),
  ]);
  const whatsapp = settings["contact.whatsapp"] ?? "#";

  return (
    <main>
      <section className="bg-gradient-to-br from-[#0f2138] via-[#0c1a2e] to-[#0a1628] py-16">
        <div className="max-w-3xl mx-auto px-5 text-center">
          <p className="text-sky-400 text-xs font-bold tracking-widest uppercase mb-2">SUPPORT</p>
          <h1 className="font-bold text-3xl lg:text-4xl text-white">{settings["faq.headline"]}</h1>
          <p className="text-slate-300 mt-3">{settings["faq.subheadline"]}</p>
        </div>
      </section>
      <section className="bg-white py-14">
        <div className="max-w-3xl mx-auto px-5">
          {faqs.length === 0 ? <p className="text-center text-slate-500">FAQs coming soon.</p>
            : <FAQAccordion faqs={faqs.map((f) => ({ id: f.id, question: f.question, answer: f.answer }))} />}
        </div>
      </section>
      <section className="bg-sky-50 py-12">
        <div className="max-w-3xl mx-auto px-5 text-center">
          <h2 className="font-bold text-xl text-slate-900">Still have questions?</h2>
          <p className="text-slate-600 mt-2">Our team is happy to help — reach out any time.</p>
          <div className="flex flex-wrap gap-3 justify-center mt-5">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"><MessageCircle className="h-4 w-4" /> Chat on WhatsApp</a>
            <Link href="/contact" className="bg-sky-500 hover:bg-sky-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors">Contact us</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
