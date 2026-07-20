import { useT } from "@/lib/i18n";
import { Reveal } from "./Reveal";
import { useEffect, useRef } from "react";

const items = [
  { k: "1", icon: "◆" },
  { k: "2", icon: "✦" },
  { k: "3", icon: "●" },
  { k: "4", icon: "▲" },
] as const;

export function WhyUs() {
  const { t } = useT();
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const on = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    el.addEventListener("mousemove", on);
    return () => el.removeEventListener("mousemove", on);
  }, []);

  return (
    <section className="relative py-24 md:py-32 bg-[color:var(--ink)] text-white overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[520px] w-[520px] rounded-full bg-accent/20 blur-[140px] orb-drift" />

      <div ref={wrapRef} className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="absolute inset-0 spotlight pointer-events-none" />

        <Reveal>
          <div className="max-w-3xl">
            <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4">{t("why.eyebrow")}</div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-6xl font-semibold">
              {t("why.title")}
            </h2>
            <p className="mt-6 text-white/60 max-w-xl">{t("why.sub")}</p>
          </div>
        </Reveal>

        <div className="mt-14 grid md:grid-cols-2 gap-px bg-white/10 rounded-2xl overflow-hidden border border-white/10">
          {items.map((it, i) => (
            <Reveal key={it.k} delay={i * 100}>
              <div className="group relative bg-[color:var(--ink)] p-8 md:p-10 h-full transition-colors duration-500 hover:bg-white/[0.04] tilt-hover">
                <div className="flex items-start justify-between mb-6">
                  <span className="text-2xl text-accent">{it.icon}</span>
                  <span className="font-mono text-xs text-white/30">0{it.k}</span>
                </div>
                <h3 className="font-display text-xl md:text-2xl font-semibold mb-3">
                  {t(`why.${it.k}.title`)}
                </h3>
                <p className="text-sm text-white/60 leading-relaxed">{t(`why.${it.k}.desc`)}</p>
                <div className="mt-8 h-px w-full bg-gradient-to-r from-accent/50 via-transparent to-transparent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-700" />
              </div>
            </Reveal>
          ))}
        </div>

        {/* Stats strip */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 border-t border-white/10 pt-10">
          {[
            { v: "< 2h", l: t("impact.reply") },
            { v: "2–4", l: t("impact.launch") },
            { v: "14", l: t("impact.langs") },
            { v: "99.9%", l: t("impact.uptime") },
          ].map((s, i) => (
            <Reveal key={s.l} delay={i * 80}>
              <div>
                <div className="font-display text-3xl md:text-5xl font-semibold tabular-nums shimmer-text">
                  {s.v}
                </div>
                <div className="mt-2 text-[10px] uppercase tracking-[0.25em] text-white/40">
                  {s.l}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
