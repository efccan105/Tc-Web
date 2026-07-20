import { useEffect, useState } from "react";
import { BtnLink } from "./Button";
import { useT } from "@/lib/i18n";
import { Link } from "@tanstack/react-router";

function fmtTime(tz: string, locale: string) {
  try {
    return new Intl.DateTimeFormat(locale, {
      timeZone: tz,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "--:--";
  }
}

export function Hero() {
  const { t, meta } = useT();
  const [time, setTime] = useState(() => fmtTime(meta.timezone, meta.locale));

  useEffect(() => {
    const tick = () => setTime(fmtTime(meta.timezone, meta.locale));
    tick();
    const id = setInterval(tick, 20_000);
    return () => clearInterval(id);
  }, [meta.timezone, meta.locale]);

  return (
    <section
      id="top"
      className="relative min-h-screen overflow-hidden bg-[color:var(--ink)] text-white"
    >
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div className="absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full bg-accent/20 blur-[140px] float-slow" />
      <div className="absolute -bottom-40 -left-20 h-[520px] w-[520px] rounded-full bg-[color:var(--navy)]/60 blur-[140px] float-slow" style={{ animationDelay: "-3s" }} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-32 md:pt-40 pb-20 md:pb-24 grid lg:grid-cols-[80px_1fr_420px] gap-8 md:gap-10 items-center">
        <aside className="hidden lg:flex flex-col items-center gap-6 h-full pt-6 reveal-fade">
          <div className="rotate-180 [writing-mode:vertical-rl] text-[10px] tracking-[0.4em] uppercase text-white/50">
            TC Web / 2026
          </div>
          <div className="w-px flex-1 bg-gradient-to-b from-white/20 via-white/5 to-transparent" />
          <div className="text-[10px] tracking-[0.3em] text-white/40">01</div>
        </aside>

        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70 reveal-up">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            {t("hero.badge")}
          </div>

          <h1 className="mt-6 font-display text-[2.5rem] sm:text-5xl md:text-7xl font-semibold leading-[0.95] tracking-tight">
            <span className="block reveal-up" style={{ animationDelay: "80ms" }}>{t("hero.title1")}</span>
            <span className="block reveal-up" style={{ animationDelay: "180ms" }}>
              {t("hero.title2")} <span className="text-accent">{t("hero.title2b")}</span>
            </span>
            <span className="block text-white/50 reveal-up" style={{ animationDelay: "280ms" }}>{t("hero.title3")}</span>
          </h1>

          <p className="mt-6 md:mt-8 max-w-xl text-base md:text-lg text-white/70 leading-relaxed reveal-up" style={{ animationDelay: "380ms" }}>
            {t("hero.sub")}
          </p>

          <div className="mt-8 md:mt-10 flex flex-wrap items-center gap-3 reveal-up" style={{ animationDelay: "480ms" }}>
            <Link to="/contact" className="contents">
              <BtnLink variant="light" size="lg" withArrow>
                {t("hero.cta.primary")}
              </BtnLink>
            </Link>
            <Link to="/services" className="contents">
              <BtnLink
                variant="secondary"
                size="lg"
                className="!border-white/20 !text-white hover:!bg-white/10 hover:!text-white hover:!border-white/40"
              >
                {t("hero.cta.secondary")}
              </BtnLink>
            </Link>
          </div>

          <dl className="mt-12 md:mt-16 grid grid-cols-3 gap-4 sm:gap-6 max-w-lg reveal-up" style={{ animationDelay: "600ms" }}>
            <div className="border-l border-white/10 pl-3 sm:pl-4">
              <dt className="font-display text-lg sm:text-xl text-white tabular-nums">{time}</dt>
              <dd className="text-[10px] sm:text-xs text-white/50 uppercase tracking-wider mt-1">
                {t("hero.stat.local")} {meta.country}
              </dd>
            </div>
            <div className="border-l border-white/10 pl-3 sm:pl-4">
              <dt className="font-display text-lg sm:text-xl text-white">3</dt>
              <dd className="text-[10px] sm:text-xs text-white/50 uppercase tracking-wider mt-1">{t("hero.stat.services")}</dd>
            </div>
            <div className="border-l border-white/10 pl-3 sm:pl-4">
              <dt className="font-display text-lg sm:text-xl text-white">100%</dt>
              <dd className="text-[10px] sm:text-xs text-white/50 uppercase tracking-wider mt-1">{t("hero.stat.custom")}</dd>
            </div>
          </dl>
        </div>

        <div className="hidden lg:block relative reveal-up" style={{ animationDelay: "300ms" }}>
          <div className="relative aspect-square rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-transparent p-10 float-slow">
            <div className="absolute inset-0 rounded-3xl bg-grid opacity-40" />
            <img
              src="/tc-icon.png"
              alt="TC Web"
              className="relative h-full w-full object-contain drop-shadow-[0_20px_60px_rgba(80,140,220,0.35)]"
            />
            <div className="absolute -bottom-4 -right-4 rounded-2xl bg-accent text-white px-4 py-3 text-xs font-medium shadow-2xl">
              <div className="opacity-70 uppercase tracking-wider text-[10px]">Studio</div>
              <div>Can &amp; Tristan</div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-y border-white/10 bg-white/[0.02] py-6 overflow-hidden">
        <div className="flex whitespace-nowrap marquee gap-16 text-white/40 text-sm uppercase tracking-[0.3em]">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex items-center gap-16 shrink-0">
              <span>Websites</span><span>·</span>
              <span>AI Chatbots</span><span>·</span>
              <span>Automation</span><span>·</span>
              <span>Cyprus</span><span>·</span>
              <span>Restaurants</span><span>·</span>
              <span>Cafés</span><span>·</span>
              <span>Gyms</span><span>·</span>
              <span>Coaches</span><span>·</span>
              <span>Studios</span><span>·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
