// app/admin/site-settings/page.tsx
"use client";

import { useState, useEffect } from "react";
import { Save, Loader, Check } from "lucide-react";
import ImageUploader from "@/components/admin/ImageUploader";

type Settings = Record<string, string>;
type Field = { key: string; label: string; type: string };

const f = (key: string, label: string, type = "text"): Field => ({ key, label, type });

const SECTIONS: { key: string; title: string; desc: string; fields: Field[] }[] = [
  { key: "brand", title: "Brand & Logo", desc: "Your company name, tagline and logo.", fields: [f("site.name", "Company name"), f("site.tagline", "Tagline (shown in footer)")] },
  { key: "hero", title: "Homepage Hero", desc: "The big headline and buttons at the top of the homepage.", fields: [
    f("hero.headline_line1", "Headline line 1"), f("hero.headline_line2", "Headline line 2 (highlighted text)"),
    f("hero.subheadline", "Sub-headline paragraph", "textarea"), f("hero.cta_primary", "Primary button text"), f("hero.cta_secondary", "Secondary button text")] },
  { key: "trust", title: "Trust Statistics", desc: "The four stats shown below the hero.", fields: [
    f("trust.repairs", "Repairs completed"), f("trust.turnaround", "Average turnaround"), f("trust.warranty", "Repair warranty"), f("trust.rating", "Customer rating")] },
  { key: "why", title: "Why Choose Us", desc: "The four pillars section on the homepage.", fields: [
    f("why.title", "Section title"),
    f("why.pillar1_title", "Pillar 1 title"), f("why.pillar1_desc", "Pillar 1 description"),
    f("why.pillar2_title", "Pillar 2 title"), f("why.pillar2_desc", "Pillar 2 description"),
    f("why.pillar3_title", "Pillar 3 title"), f("why.pillar3_desc", "Pillar 3 description"),
    f("why.pillar4_title", "Pillar 4 title"), f("why.pillar4_desc", "Pillar 4 description")] },
  { key: "about", title: "About Page", desc: "Text shown on the About Us page.", fields: [
    f("about.headline", "Page headline"), f("about.intro", "Introduction paragraph", "textarea"),
    f("about.mission", "Mission statement", "textarea"), f("about.vision", "Vision statement", "textarea")] },
  { key: "contact", title: "Contact Information", desc: "Phone numbers, email, WhatsApp and locations.", fields: [
    f("contact.phone1", "Phone number 1"), f("contact.phone2", "Phone number 2"), f("contact.email", "Email address"), f("contact.whatsapp", "WhatsApp link"),
    f("contact.location1", "Location 1"), f("contact.location2", "Location 2"), f("contact.hours_weekday", "Weekday hours"), f("contact.hours_saturday", "Saturday hours")] },
  { key: "social", title: "Social Media", desc: "Links shown in the footer. Leave blank to hide a platform.", fields: [
    f("social.facebook", "Facebook page URL"), f("social.instagram", "Instagram profile URL"), f("social.twitter", "X (Twitter) profile URL"),
    f("social.tiktok", "TikTok profile URL"), f("social.youtube", "YouTube channel URL"), f("social.linkedin", "LinkedIn page URL")] },
  { key: "newsletter", title: "Newsletter Section", desc: "Text in the email signup section at the bottom of the homepage.", fields: [f("newsletter.headline", "Headline"), f("newsletter.subtext", "Subtext")] },
  { key: "thankyou", title: "Thank You Page", desc: "Shown to customers right after a successful or failed payment.", fields: [
    f("thankyou.title", "Success title"), f("thankyou.message", "Success message", "textarea"),
    f("thankyou.failed_title", "Failed payment title"), f("thankyou.failed_message", "Failed payment message", "textarea")] },
  { key: "faq", title: "FAQ Page Header", desc: "The headline at the top of the FAQ page. Manage the questions in Admin → FAQ.", fields: [f("faq.headline", "Page headline"), f("faq.subheadline", "Page subheadline")] },
];

export default function SiteSettingsPage() {
  const [settings, setSettings] = useState<Settings>({});
  const [logoImages, setLogoImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [activeSection, setActiveSection] = useState("brand");

  useEffect(() => {
    fetch("/api/admin/site-settings").then((r) => r.json()).then((data) => {
      setSettings(data);
      if (data["site.logo_url"]) setLogoImages([data["site.logo_url"]]);
      setLoading(false);
    });
  }, []);

  function update(key: string, value: string) { setSettings((s) => ({ ...s, [key]: value })); }

  async function handleSave() {
    setSaving(true); setSaved(false);
    const payload = { ...settings };
    payload["site.logo_url"] = logoImages.length > 0 ? logoImages[0] : "";
    await fetch("/api/admin/site-settings", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    setSaving(false); setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  if (loading) return <div className="p-8 flex items-center gap-3 text-slate-400"><Loader className="h-5 w-5 animate-spin" /> Loading settings...</div>;

  const inputClass = "w-full bg-slate-950 border border-slate-700 text-white rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-sky-400";
  const labelClass = "text-xs text-slate-400 block mb-1.5";
  const saveBtn = `flex items-center justify-center gap-2 font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors shrink-0 ${saved ? "bg-green-600 text-white" : "bg-sky-500 hover:bg-sky-600 text-white disabled:opacity-60"}`;
  const saveIcon = saving ? <Loader className="h-4 w-4 animate-spin" /> : saved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />;

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="font-bold text-2xl text-white">Site Settings</h1>
          <p className="text-sm text-slate-400 mt-1">Edit any text, logo or contact info on your website — changes go live instantly.</p>
        </div>
        <button onClick={handleSave} disabled={saving} className={saveBtn}>{saveIcon}{saving ? "Saving..." : saved ? "Saved!" : "Save all changes"}</button>
      </div>

      <div className="lg:flex gap-6 items-start">
        <aside className="lg:w-44 shrink-0 lg:sticky lg:top-6 mb-4 lg:mb-0 overflow-x-auto">
          <nav className="flex lg:flex-col gap-1">
            {SECTIONS.map((s) => (
              <button key={s.key} onClick={() => setActiveSection(s.key)}
                className={`text-left px-3 py-2 rounded-lg text-sm transition-colors whitespace-nowrap shrink-0 ${activeSection === s.key ? "bg-sky-500 text-white" : "text-slate-400 hover:text-white hover:bg-slate-800"}`}>
                {s.title}
              </button>
            ))}
          </nav>
        </aside>

        <div className="flex-1 min-w-0 space-y-5">
          {SECTIONS.filter((s) => s.key === activeSection).map((section) => (
            <div key={section.key} className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6">
              <h2 className="font-semibold text-white mb-1">{section.title}</h2>
              <p className="text-xs text-slate-500 mb-5">{section.desc}</p>
              {section.key === "brand" && (
                <div className="mb-5 pb-5 border-b border-slate-800">
                  <ImageUploader images={logoImages} onImagesChange={(urls) => setLogoImages(urls)} maxImages={1} label="Logo image — upload your circle logo (shown in navbar and footer)" />
                </div>
              )}
              <div className="space-y-4">
                {section.fields.map((field) => (
                  <div key={field.key}>
                    <label className={labelClass}>{field.label}</label>
                    {field.type === "textarea" ? (
                      <textarea rows={3} value={settings[field.key] ?? ""} onChange={(e) => update(field.key, e.target.value)} className={`${inputClass} resize-none`} />
                    ) : (
                      <input type="text" value={settings[field.key] ?? ""} onChange={(e) => update(field.key, e.target.value)} placeholder={field.key.startsWith("social.") ? "https://..." : ""} className={inputClass} />
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div className="flex justify-end">
            <button onClick={handleSave} disabled={saving} className={saveBtn}>{saveIcon}{saving ? "Saving..." : saved ? "Saved!" : "Save changes"}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
