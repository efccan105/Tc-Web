import { useEffect, useMemo, useRef, useState } from "react";
import { useT } from "@/lib/i18n";
import { Btn } from "./Button";
import { useAuth } from "@/hooks/useAuth";


const EMAIL = "tcweb.business1608@gmail.com";
const PHONE_DISPLAY = "+357 99 325281";
const PHONE_RAW = "35799325281";
const MAX_MB = 10;

const MIN_BUDGET = 100;
const MAX_BUDGET = 10000;

type ServiceKey = "web" | "bot" | "auto" | "multi";
type Tier = "starter" | "medium" | "pro" | "elite";

function tierOf(budget: number): Tier {
  if (budget >= 5000) return "elite";
  if (budget >= 2000) return "pro";
  if (budget >= 500) return "medium";
  return "starter";
}
const TIER_RANK: Record<Tier, number> = { starter: 1, medium: 2, pro: 3, elite: 4 };

// [featureId, label EN, label DE, minimumTier]
type Feat = [string, string, string, Tier];

const FEATURES: Record<Exclude<ServiceKey, "multi">, Feat[]> = {
  web: [
    ["landing", "Landing page", "Landing Page", "starter"],
    ["contact", "Contact form", "Kontaktformular", "starter"],
    ["mobile", "Mobile responsive", "Mobil optimiert", "starter"],
    ["seo-basic", "Basic SEO", "Basis-SEO", "starter"],
    ["multi-page", "Multi-page site", "Mehrseitige Website", "medium"],
    ["cms", "CMS (edit yourself)", "CMS (selbst bearbeiten)", "medium"],
    ["blog", "Blog / news", "Blog / News", "medium"],
    ["booking", "Online booking / reservations", "Online-Buchung / Reservierung", "medium"],
    ["gallery", "Photo / video gallery", "Foto- / Video-Galerie", "medium"],
    ["multi-lang", "Multi-language", "Mehrsprachig", "medium"],
    ["ecom-basic", "Simple online shop", "Einfacher Online-Shop", "pro"],
    ["payments", "Payments (Stripe / PayPal)", "Zahlungen (Stripe / PayPal)", "pro"],
    ["members", "Member / login area", "Mitglieder- / Login-Bereich", "pro"],
    ["seo-pro", "Advanced SEO + analytics", "Erweiterte SEO + Analytics", "pro"],
    ["animations", "Custom animations", "Individuelle Animationen", "pro"],
    ["ecom-full", "Full e-commerce platform", "Vollständiger E-Commerce", "elite"],
    ["ai-search", "AI-powered site search", "KI-Suche auf der Website", "elite"],
    ["dashboard", "Custom admin dashboard", "Individuelles Admin-Dashboard", "elite"],
    ["3d", "3D / interactive experiences", "3D / interaktive Erlebnisse", "elite"],
    ["integrations-pro", "Deep CRM / ERP integrations", "Tiefe CRM- / ERP-Integrationen", "elite"],
  ],
  bot: [
    ["faq", "FAQ answers", "FAQ-Antworten", "starter"],
    ["greet", "Welcome & lead capture", "Begrüßung & Lead-Erfassung", "starter"],
    ["web-embed", "Website widget", "Website-Widget", "starter"],
    ["hours", "Opening hours / contact", "Öffnungszeiten / Kontakt", "starter"],
    ["train-brand", "Trained on your brand", "Auf deine Marke trainiert", "medium"],
    ["whatsapp", "WhatsApp channel", "WhatsApp-Kanal", "medium"],
    ["instagram", "Instagram DM channel", "Instagram-DM-Kanal", "medium"],
    ["multi-lang-bot", "Multi-language replies", "Mehrsprachige Antworten", "medium"],
    ["reservations", "Take reservations / bookings", "Reservierungen / Buchungen", "medium"],
    ["handover", "Human handover", "Übergabe an Mensch", "pro"],
    ["crm-sync", "CRM sync (leads)", "CRM-Sync (Leads)", "pro"],
    ["voice", "Voice / call handling", "Sprach- / Anrufannahme", "pro"],
    ["analytics-bot", "Analytics dashboard", "Analytics-Dashboard", "pro"],
    ["upsell", "Product upsell / recommendations", "Produkt-Upsell / Empfehlungen", "pro"],
    ["multi-channel", "Full omni-channel (WA + IG + Web + Email)", "Voll-Omnichannel (WA + IG + Web + Mail)", "elite"],
    ["custom-model", "Custom fine-tuned AI model", "Individuell trainiertes KI-Modell", "elite"],
    ["voice-clone", "Custom voice / persona", "Eigene Stimme / Persona", "elite"],
    ["ai-agent", "Autonomous AI agent (acts for you)", "Autonomer KI-Agent (handelt für dich)", "elite"],
  ],
  auto: [
    ["email-auto", "Email auto-replies", "E-Mail Auto-Antworten", "starter"],
    ["form-notify", "Form → notification", "Formular → Benachrichtigung", "starter"],
    ["backups", "Automated backups", "Automatische Backups", "starter"],
    ["crm-basic", "Basic CRM setup", "Basis-CRM Setup", "medium"],
    ["invoices", "Invoice generation", "Rechnungserstellung", "medium"],
    ["reports", "Weekly reports", "Wöchentliche Reports", "medium"],
    ["calendar", "Calendar sync", "Kalender-Sync", "medium"],
    ["social-auto", "Social media auto-posting", "Social-Media Auto-Posting", "medium"],
    ["api-integrations", "API integrations (Zapier / Make)", "API-Integrationen (Zapier / Make)", "pro"],
    ["custom-scripts", "Custom scripts / n8n flows", "Individuelle Skripte / n8n Flows", "pro"],
    ["monitoring", "Monitoring & alerts", "Monitoring & Alerts", "pro"],
    ["lead-scoring", "Lead scoring", "Lead-Scoring", "pro"],
    ["erp-sync", "ERP / accounting sync", "ERP- / Buchhaltungs-Sync", "elite"],
    ["ai-workflows", "AI-driven workflows", "KI-gesteuerte Workflows", "elite"],
    ["full-agent", "Full autonomous back-office agent", "Voll-autonomer Back-Office-Agent", "elite"],
    ["custom-dashboard", "Custom BI dashboard", "Individuelles BI-Dashboard", "elite"],
  ],
};

const EXTRAS: { id: string; en: string; de: string; price: string }[] = [
  { id: "hosting", en: "Hosting & publishing", de: "Hosting & Veröffentlichung", price: "€10–50 / mo" },
  { id: "domain", en: "Custom domain (.com / .de / .cy)", de: "Eigene Domain (.com / .de / .cy)", price: "€15–40 / yr" },
  { id: "gbusiness", en: "Google Business + Maps setup", de: "Google Business + Maps", price: "€50 once" },
  { id: "analytics", en: "Analytics & search console", de: "Analytics & Search Console", price: "included" },
  { id: "email", en: "Business email (name@yours.com)", de: "Business E-Mail (name@deins.com)", price: "€5–15 / mo" },
  { id: "maintenance", en: "Monthly maintenance & updates", de: "Monatliche Wartung & Updates", price: "€50–500 / mo" },
  { id: "content", en: "Content updates by us", de: "Content-Updates durch uns", price: "€100–500 / mo" },
  { id: "ads", en: "Google / Meta ads management", de: "Google- / Meta-Ads Management", price: "€200–500 / mo" },
];

function formatTZ(tz: string, locale: string) {
  try {
    return new Intl.DateTimeFormat(locale, {
      timeZone: tz, hour: "2-digit", minute: "2-digit", hour12: false,
    }).format(new Date());
  } catch { return "--:--"; }
}

export function Contact() {
  const { t, lang, meta } = useT();
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: "", email: "",
    service: "web" as ServiceKey,
    budget: 500,
    budgetText: "500",
    website: "",
    message: "",
  });

  useEffect(() => {
    if (!user) return;
    setForm((f) => ({
      ...f,
      email: f.email || user.email || "",
      name: f.name || (user.user_metadata?.name as string) || (user.user_metadata?.full_name as string) || "",
    }));
  }, [user]);

  const [features, setFeatures] = useState<Record<string, boolean>>({});
  const [extras, setExtras] = useState<Record<string, boolean>>({});
  const [files, setFiles] = useState<File[]>([]);
  const [now, setNow] = useState({ cy: "--:--", de: "--:--", you: "--:--" });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);

  useEffect(() => {
    const tick = () => setNow({
      cy: formatTZ("Asia/Nicosia", meta.locale),
      de: formatTZ("Europe/Berlin", meta.locale),
      you: formatTZ(meta.timezone, meta.locale),
    });
    tick();
    const id = setInterval(tick, 20_000);
    return () => clearInterval(id);
  }, [meta.locale, meta.timezone]);

  const tier = tierOf(form.budget);
  const featureKey = form.service === "multi" ? "web" : form.service;
  const allFeatures = FEATURES[featureKey];

  useEffect(() => { setFeatures({}); }, [featureKey]);

  const isLocked = (min: Tier) => TIER_RANK[min] > TIER_RANK[tier];

  const setBudget = (n: number) => {
    const v = Math.max(MIN_BUDGET, Math.min(MAX_BUDGET, Math.round(n)));
    setForm((f) => ({ ...f, budget: v, budgetText: String(v) }));
  };

  const addFiles = (list: FileList | File[]) => {
    const incoming = Array.from(list).filter((f) => f.size <= MAX_MB * 1024 * 1024);
    setFiles((prev) => [...prev, ...incoming].slice(0, 8));
  };
  const removeFile = (idx: number) => setFiles((prev) => prev.filter((_, i) => i !== idx));

  const labelOf = (f: Feat) => (lang === "de" ? f[2] : f[1]);
  const extraLabel = (e: (typeof EXTRAS)[number]) => (lang === "de" ? e.de : e.en);

  const buildMessage = () => {
    const feats = allFeatures.filter((f) => features[f[0]]).map((f) => labelOf(f));
    const exs = EXTRAS.filter((e) => extras[e.id]).map((e) => `${extraLabel(e)} (${e.price})`);
    const featLine = feats.length ? `\n\nFeatures:\n- ${feats.join("\n- ")}` : "";
    const exLine = exs.length ? `\n\nExtras / monthly:\n- ${exs.join("\n- ")}` : "";
    const webLine = form.website ? `\n\nExisting website: ${form.website}` : "";
    const fileLine = files.length
      ? `\n\nAttached files (${files.length}):\n- ${files.map((f) => `${f.name} (${Math.round(f.size / 1024)} KB)`).join("\n- ")}`
      : "";
    const body =
      `Hi TC Web!\n\nName: ${form.name}\nEmail: ${form.email}\nService: ${t(`contact.service.${form.service}`)}\nBudget: €${form.budget}\nTier: ${tier}${webLine}\n\n${form.message}${featLine}${exLine}${fileLine}`;
    return encodeURIComponent(body);
  };

  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent("New project inquiry — " + (form.name || "TC Web"))}&body=${buildMessage()}`;
  const whatsapp = `https://wa.me/${PHONE_RAW}?text=${buildMessage()}`;

  const tierLabel = useMemo(() => {
    const map: Record<Tier, { en: string; de: string; hint: { en: string; de: string } }> = {
      starter:  { en: "Starter",   de: "Starter",       hint: { en: "Simple, essential features", de: "Einfache, essentielle Funktionen" } },
      medium:   { en: "Standard",  de: "Standard",      hint: { en: "Mid-level features unlocked", de: "Mittlere Funktionen freigeschaltet" } },
      pro:      { en: "Pro",       de: "Pro",           hint: { en: "Advanced features unlocked",  de: "Fortgeschrittene Funktionen freigeschaltet" } },
      elite:    { en: "Elite",     de: "Elite",         hint: { en: "Everything — the very best",  de: "Alles — das absolut Beste" } },
    };
    const l = map[tier];
    return { name: lang === "de" ? l.de : l.en, hint: lang === "de" ? l.hint.de : l.hint.en };
  }, [tier, lang]);

  const budgetPct = ((form.budget - MIN_BUDGET) / (MAX_BUDGET - MIN_BUDGET)) * 100;

  return (
    <section id="contact" className="py-20 md:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-[1fr_1.15fr] gap-12 lg:gap-16">
          {/* LEFT column */}
          <div className="min-w-0">
            <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4">{t("contact.eyebrow")}</div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-6xl font-semibold text-foreground mb-6">
              {t("contact.title")}
            </h2>
            <p className="text-muted-foreground max-w-md mb-10">{t("contact.sub")}</p>

            <div className="space-y-4">
              <a href={`mailto:${EMAIL}`} className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5 hover:border-accent hover:bg-[color:var(--ink)] hover:text-white transition-all">
                <div className="min-w-0">
                  <div className="text-xs uppercase tracking-wider text-accent">{t("contact.email")}</div>
                  <div className="font-medium mt-1 truncate">{EMAIL}</div>
                </div>
                <span className="text-2xl shrink-0 transition-transform group-hover:translate-x-1">→</span>
              </a>

              <a href={`https://wa.me/${PHONE_RAW}`} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5 hover:border-accent hover:bg-[color:var(--ink)] hover:text-white transition-all">
                <div className="min-w-0">
                  <div className="text-xs uppercase tracking-wider text-accent">{t("contact.whatsapp")}</div>
                  <div className="font-medium mt-1">{PHONE_DISPLAY}</div>
                </div>
                <span className="text-2xl shrink-0 transition-transform group-hover:translate-x-1">→</span>
              </a>

              <div className="rounded-2xl border border-border bg-card p-5">
                <div className="text-xs uppercase tracking-wider text-accent">{t("contact.hours")}</div>
                <div className="font-medium mt-1">{t("contact.hours.value")}</div>
                <div className="mt-4 grid grid-cols-3 gap-3">
                  <TzCard flag="🇨🇾" label={t("contact.tz.cy")} value={now.cy} />
                  <TzCard flag="🇩🇪" label={t("contact.tz.de")} value={now.de} />
                  <TzCard flag={meta.flag} label={`${t("contact.tz.you")} · ${meta.country}`} value={now.you} accent />
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-[color:var(--ink)] text-white p-5">
                <div className="text-xs uppercase tracking-wider text-accent mb-2">{t("contact.publish.title")}</div>
                <p className="text-sm text-white/80 leading-relaxed">{t("contact.publish.body")}</p>
              </div>
            </div>
          </div>

          {/* RIGHT column — form */}
          <form onSubmit={(e) => e.preventDefault()} className="rounded-3xl border border-border bg-card p-6 sm:p-8 md:p-10 shadow-sm">
            <div className="grid md:grid-cols-2 gap-5">
              <Field label={t("contact.form.name")}>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" placeholder={t("contact.form.name.ph")} />
              </Field>
              <Field label={t("contact.form.email")}>
                <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input" placeholder={t("contact.form.email.ph")} />
              </Field>

              <Field label={t("contact.form.service")}>
                <div className="grid grid-cols-2 gap-2">
                  {(["web", "bot", "auto", "multi"] as ServiceKey[]).map((s) => {
                    const active = form.service === s;
                    return (
                      <button key={s} type="button" onClick={() => setForm({ ...form, service: s })}
                        className={`h-11 rounded-xl border text-sm font-medium transition-all
                          ${active
                            ? "bg-[color:var(--ink)] text-white border-[color:var(--ink)] shadow-[0_8px_20px_-12px_oklch(0.14_0.03_254_/_0.55)]"
                            : "bg-background text-foreground border-border hover:border-[color:var(--ink)]"}`}>
                        {t(`contact.service.${s}`)}
                      </button>
                    );
                  })}
                </div>
              </Field>

              <Field label={`${t("contact.form.budget")} · ${tierLabel.name}`}>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm text-muted-foreground">€</span>
                  <input
                    type="number"
                    min={MIN_BUDGET}
                    max={MAX_BUDGET}
                    step={10}
                    value={form.budgetText}
                    onChange={(e) => setForm((f) => ({ ...f, budgetText: e.target.value }))}
                    onBlur={() => setBudget(Number(form.budgetText) || MIN_BUDGET)}
                    className="input !py-2 flex-1 tabular-nums font-medium"
                  />
                </div>
                <input
                  type="range"
                  min={MIN_BUDGET}
                  max={MAX_BUDGET}
                  step={10}
                  value={form.budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="range"
                  style={{ ["--v" as any]: `${budgetPct}%` }}
                />
                <div className="flex justify-between text-[10px] text-muted-foreground mt-1 uppercase tracking-wider">
                  <span>€{MIN_BUDGET}</span>
                  <span>€{MAX_BUDGET.toLocaleString()}</span>
                </div>
                <div className="text-[11px] text-accent mt-2">{tierLabel.hint}</div>
              </Field>

              <div className="md:col-span-2">
                <Field label={t("contact.form.features")}>
                  <p className="text-[11px] text-muted-foreground -mt-1 mb-3">{t("contact.form.features.hint2")}</p>
                  <div className="flex flex-wrap gap-2">
                    {allFeatures.map((f) => {
                      const [id, , , min] = f;
                      const locked = isLocked(min);
                      const on = !!features[id];
                      return (
                        <button
                          key={id}
                          type="button"
                          disabled={locked}
                          onClick={() => setFeatures((p) => ({ ...p, [id]: !p[id] }))}
                          title={locked ? t("contact.form.features.locked").replace("{tier}", min) : ""}
                          className={`chip ${on ? "chip-on" : ""} ${locked ? "chip-locked" : ""}`}
                        >
                          <span className={`chip-dot ${on ? "chip-dot-on" : ""}`} />
                          {labelOf(f)}
                          {locked && <span className="ml-1 text-[10px] opacity-70">🔒 {min}+</span>}
                        </button>
                      );
                    })}
                  </div>
                </Field>
              </div>

              <div className="md:col-span-2">
                <Field label={t("contact.form.extras")}>
                  <p className="text-[11px] text-muted-foreground -mt-1 mb-3">{t("contact.form.extras.hint")}</p>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {EXTRAS.map((e) => {
                      const on = !!extras[e.id];
                      return (
                        <button
                          key={e.id}
                          type="button"
                          onClick={() => setExtras((p) => ({ ...p, [e.id]: !p[e.id] }))}
                          className={`flex items-center justify-between gap-3 rounded-xl border p-3 text-left transition-all
                            ${on
                              ? "bg-[color:var(--ink)] text-white border-[color:var(--ink)]"
                              : "bg-background border-border hover:border-accent"}`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span className={`h-4 w-4 rounded-md border flex items-center justify-center shrink-0 ${on ? "bg-accent border-accent" : "border-border"}`}>
                              {on && <span className="text-white text-[10px]">✓</span>}
                            </span>
                            <span className="text-sm truncate">{extraLabel(e)}</span>
                          </div>
                          <span className={`text-[10px] uppercase tracking-wider shrink-0 ${on ? "text-white/70" : "text-accent"}`}>{e.price}</span>
                        </button>
                      );
                    })}
                  </div>
                </Field>
              </div>

              <div className="md:col-span-2">
                <Field label={t("contact.form.website")}>
                  <input
                    type="url"
                    value={form.website}
                    onChange={(e) => setForm({ ...form, website: e.target.value })}
                    className="input"
                    placeholder="https://your-current-site.com"
                  />
                  <p className="text-[11px] text-muted-foreground mt-2">{t("contact.form.website.hint")}</p>
                </Field>
              </div>

              <div className="md:col-span-2">
                <Field label={t("contact.form.message")}>
                  <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="input resize-none" placeholder={t("contact.form.message.ph")} />
                </Field>
              </div>

              <div className="md:col-span-2">
                <Field label={t("contact.form.upload")}>
                  <p className="text-[11px] text-muted-foreground -mt-1 mb-3">{t("contact.form.upload.hint")}</p>
                  <label
                    onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
                    onDragLeave={() => setDrag(false)}
                    onDrop={(e) => { e.preventDefault(); setDrag(false); if (e.dataTransfer.files?.length) addFiles(e.dataTransfer.files); }}
                    className={`flex items-center justify-center gap-3 h-24 rounded-xl border-2 border-dashed cursor-pointer transition-all
                      ${drag ? "border-accent bg-accent/5" : "border-border hover:border-accent/60 hover:bg-muted/40"}`}
                  >
                    <input ref={fileInputRef} type="file" multiple accept="image/*,application/pdf" className="sr-only"
                      onChange={(e) => e.target.files && addFiles(e.target.files)} />
                    <svg viewBox="0 0 24 24" className="h-5 w-5 text-accent" fill="none" stroke="currentColor" strokeWidth="1.75">
                      <path d="M12 16V6m0 0-4 4m4-4 4 4M6 20h12" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="text-sm text-muted-foreground">{t("contact.form.upload.drop")}</span>
                  </label>

                  {files.length > 0 && (
                    <ul className="mt-3 grid sm:grid-cols-2 gap-2">
                      {files.map((f, i) => {
                        const isImage = f.type.startsWith("image/");
                        const url = isImage ? URL.createObjectURL(f) : "";
                        return (
                          <li key={i} className="flex items-center gap-3 rounded-xl border border-border bg-background p-2 pr-3">
                            {isImage ? <img src={url} alt={f.name} className="h-10 w-10 rounded-lg object-cover" />
                                     : <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center text-[10px] uppercase text-muted-foreground">PDF</div>}
                            <div className="min-w-0 flex-1">
                              <div className="truncate text-xs font-medium">{f.name}</div>
                              <div className="text-[10px] text-muted-foreground">{Math.round(f.size / 1024)} KB</div>
                            </div>
                            <button type="button" onClick={() => removeFile(i)} className="text-muted-foreground hover:text-foreground text-lg leading-none" aria-label="remove">×</button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </Field>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a href={mailto} className="flex-1">
                <Btn variant="primary" size="lg" className="w-full" withArrow>{t("contact.form.sendEmail")}</Btn>
              </a>
              <a href={whatsapp} target="_blank" rel="noreferrer" className="flex-1">
                <Btn variant="secondary" size="lg" className="w-full" withArrow>{t("contact.form.sendWa")}</Btn>
              </a>
            </div>

            <p className="text-xs text-muted-foreground mt-4">{t("contact.privacy")}</p>
          </form>
        </div>
      </div>

      <style>{`
        .input { width: 100%; background: var(--background); border: 1px solid var(--border); border-radius: 0.75rem; padding: 0.75rem 1rem; font-size: 0.9rem; color: var(--foreground); transition: all 0.2s; outline: none; }
        .input:focus { border-color: var(--accent); box-shadow: 0 0 0 3px oklch(0.55 0.11 250 / 0.15); }
        .range { width: 100%; appearance: none; height: 6px; border-radius: 999px; background: linear-gradient(to right, var(--accent) 0%, var(--accent) var(--v,50%), var(--border) var(--v,50%)); outline: none; }
        .range::-webkit-slider-thumb { appearance: none; height: 20px; width: 20px; border-radius: 999px; background: var(--ink); border: 3px solid white; box-shadow: 0 4px 12px oklch(0.55 0.11 250 / 0.4); cursor: pointer; }
        .range::-moz-range-thumb { height: 20px; width: 20px; border-radius: 999px; background: var(--ink); border: 3px solid white; box-shadow: 0 4px 12px oklch(0.55 0.11 250 / 0.4); cursor: pointer; }
        .chip { display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.5rem 0.9rem; border-radius: 999px; border: 1px solid var(--border); background: var(--background); color: var(--foreground); font-size: 12.5px; transition: all 0.2s; }
        .chip:hover { border-color: var(--accent); }
        .chip-on { background: var(--ink); color: white; border-color: var(--ink); }
        .chip-locked { opacity: 0.45; cursor: not-allowed; }
        .chip-locked:hover { border-color: var(--border); }
        .chip-dot { height: 8px; width: 8px; border-radius: 999px; border: 1.5px solid var(--border); background: transparent; transition: all 0.2s; }
        .chip-dot-on { background: var(--accent); border-color: var(--accent); box-shadow: 0 0 0 3px oklch(0.55 0.11 250 / 0.2); }
      `}</style>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">{label}</span>
      {children}
    </label>
  );
}

function TzCard({ flag, label, value, accent = false }: { flag: string; label: string; value: string; accent?: boolean }) {
  return (
    <div className={`rounded-xl p-3 border ${accent ? "bg-[color:var(--ink)] text-white border-transparent" : "bg-background border-border"}`}>
      <div className={`flex items-center gap-2 text-[10px] uppercase tracking-wider ${accent ? "text-white/70" : "text-muted-foreground"}`}>
        <span>{flag}</span>
        <span className="truncate">{label}</span>
      </div>
      <div className="font-display text-xl mt-1 tabular-nums">{value}</div>
    </div>
  );
}
