import { useT } from "@/lib/i18n";
import { Reveal } from "./Reveal";

export function About() {
  const { t } = useT();
  return (
    <section id="about" className="py-24 md:py-32 bg-[color:var(--ink)] text-white relative overflow-hidden">
      <div className="absolute -top-20 right-1/4 h-96 w-96 rounded-full bg-accent/10 blur-[120px] float-slow" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-16 items-center">
        <Reveal>
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:p-10 float-slow max-w-md mx-auto">
            <img src="/tc-logo.png" alt="TC Web — Websites &amp; Chatbots" className="w-full" />
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] tracking-[0.15em] uppercase text-white/70 mb-4">
            <span>🇨🇾</span> {t("about.chip")}
          </div>
          <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4">{t("about.eyebrow")}</div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold mb-6">
            {t("about.title.a")} <span className="text-accent">{t("about.title.b")}</span>
          </h2>
          <p className="text-white/70 leading-relaxed mb-10 max-w-xl">{t("about.body")}</p>

          <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
            <div className="rounded-2xl border border-white/10 p-6 bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
              <div className="font-display text-2xl">Can</div>
              <div className="text-xs uppercase tracking-wider text-accent mt-1">{t("about.can.role")}</div>
              <p className="text-sm text-white/60 mt-4">{t("about.can.desc")}</p>
            </div>
            <div className="rounded-2xl border border-white/10 p-6 bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
              <div className="font-display text-2xl">Tristan</div>
              <div className="text-xs uppercase tracking-wider text-accent mt-1">{t("about.tristan.role")}</div>
              <p className="text-sm text-white/60 mt-4">{t("about.tristan.desc")}</p>
            </div>
          </div>

          <div className="mt-8 md:mt-10 flex flex-wrap items-center gap-4 sm:gap-6 text-sm text-white/60">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              {t("about.active")}
            </div>
            <div>{t("about.reply")}</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
