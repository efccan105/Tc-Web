import { useT } from "@/lib/i18n";

const steps = [
  { n: "01", tk: "Erstgespräch", dk: "Kostenlos und unverbindlich. Wir hören zu, verstehen dein Business und schlagen konkrete Lösungen vor." },
  { n: "02", tk: "Konzept & Angebot", dk: "Klare Roadmap, transparente Kosten, feste Zeitachse. Kein Kleingedrucktes." },
  { n: "03", tk: "Design & Entwicklung", dk: "Wir bauen. Du bekommst regelmäßig Zwischenstände zu sehen und kannst Feedback geben." },
  { n: "04", tk: "Launch & Betreuung", dk: "Nach dem Go-Live bleiben wir an deiner Seite — Updates, Optimierungen, neue Ideen." },
];

const enSteps = [
  { t: "Discovery call", d: "Free and no strings attached. We listen, understand your business and propose concrete solutions." },
  { t: "Concept & quote", d: "Clear roadmap, transparent cost, fixed timeline. No fine print." },
  { t: "Design & build", d: "We build. You see progress regularly and give feedback." },
  { t: "Launch & support", d: "After go-live we stay on your side — updates, optimizations, new ideas." },
];

export function Process() {
  const { t, lang } = useT();
  const items = lang === "de" ? steps.map(s => ({ n: s.n, t: s.tk, d: s.dk })) : steps.map((s, i) => ({ n: s.n, t: enSteps[i].t, d: enSteps[i].d }));

  return (
    <section id="process" className="relative py-24 md:py-32 bg-[color:var(--ink)] text-white overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute top-1/2 -translate-y-1/2 -left-40 h-[500px] w-[500px] rounded-full bg-accent/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl mb-16 md:mb-20">
          <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4">{t("process.eyebrow")}</div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-6xl font-semibold">
            {t("process.title")}
          </h2>
        </div>

        <ol className="relative grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          <div className="hidden md:block absolute top-6 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          {items.map((s) => (
            <li key={s.n} className="relative">
              <div className="flex items-center gap-4 mb-6">
                <div className="relative z-10 h-12 w-12 shrink-0 rounded-full bg-[color:var(--ink)] border border-accent flex items-center justify-center font-display text-sm text-accent">
                  {s.n}
                </div>
              </div>
              <h3 className="font-display text-xl font-medium mb-3">{s.t}</h3>
              <p className="text-sm text-white/60 leading-relaxed">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
