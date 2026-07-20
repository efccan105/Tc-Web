import { Link } from "@tanstack/react-router";
import { useT } from "@/lib/i18n";
import { BtnLink } from "./Button";
import { Reveal } from "./Reveal";

type ServiceCfg = { n: string; key: "web" | "bot" | "auto"; points: string[] };
const cfg: ServiceCfg[] = [
  { n: "01", key: "web", points: ["Custom Design", "SEO", "Mobile-first", "CMS"] },
  { n: "02", key: "bot", points: ["24/7 Support", "Multi-Channel", "Trained on you", "Human handover"] },
  { n: "03", key: "auto", points: ["CRM & Email Flows", "Reports & Invoices", "Integrations", "Custom Scripts"] },
];

export function Services({ compact = false }: { compact?: boolean }) {
  const { t } = useT();
  return (
    <section id="services" className="relative py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 md:gap-8 mb-12 md:mb-16">
            <div className="max-w-2xl">
              <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4">{t("services.eyebrow")}</div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-6xl font-semibold text-foreground">
                {compact ? t("home.highlights.title") : t("services.title")}
              </h2>
            </div>
            <p className="max-w-sm text-muted-foreground">
              {compact ? t("home.highlights.sub") : t("services.sub")}
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-px bg-border rounded-2xl overflow-hidden border border-border">
          {cfg.map((s, i) => (
            <Reveal key={s.n} delay={i * 120}>
              <article
                className="group relative bg-card p-8 md:p-10 h-full transition-all duration-500 hover:bg-[color:var(--ink)] hover:text-white"
              >
                <div className="flex items-center justify-between mb-8">
                  <span className="font-display text-sm text-muted-foreground group-hover:text-white/50 transition-colors">
                    {s.n}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-accent">
                    {t(`services.${s.key}.tag`)}
                  </span>
                </div>

                <h3 className="font-display text-2xl md:text-3xl font-semibold mb-4">{t(`services.${s.key}.title`)}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground group-hover:text-white/70 transition-colors mb-8">
                  {t(`services.${s.key}.desc`)}
                </p>

                <ul className="space-y-2.5 border-t border-border group-hover:border-white/10 pt-6">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-sm">
                      <span className="h-px w-4 bg-accent" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-sm font-medium text-accent group-hover:text-white transition-colors"
                  >
                    {t("services.cta")} <span className="transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                  <Link
                    to="/pricing"
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground group-hover:text-white/60 transition-colors"
                  >
                    {t("services.seePricing")}
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {compact && (
          <div className="mt-12 flex justify-center">
            <Link to="/services" className="contents">
              <BtnLink variant="secondary" size="lg" withArrow>
                {t("nav.services")}
              </BtnLink>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
