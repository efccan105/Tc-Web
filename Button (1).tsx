import { Link } from "@tanstack/react-router";
import { useT } from "@/lib/i18n";
import { BtnLink } from "./Button";
import { Reveal } from "./Reveal";

export function CTABand() {
  const { t } = useT();
  return (
    <section className="relative py-24 md:py-28 bg-background overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="relative rounded-3xl border border-white/10 bg-[color:var(--ink)] text-white p-10 md:p-16 overflow-hidden">
            <div className="absolute inset-0 bg-grid opacity-50" />
            <div className="absolute -top-32 -right-20 h-[400px] w-[400px] rounded-full bg-accent/25 blur-[120px] orb-drift" />
            <div className="relative flex flex-col md:flex-row md:items-end md:justify-between gap-8">
              <div className="max-w-2xl">
                <h2 className="font-display text-3xl md:text-5xl font-semibold leading-tight">
                  {t("cta.title")}
                </h2>
                <p className="mt-4 text-white/60 max-w-lg">{t("cta.sub")}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link to="/contact" className="contents">
                  <BtnLink variant="light" size="lg" withArrow>
                    {t("cta.primary")}
                  </BtnLink>
                </Link>
                <Link to="/pricing" className="contents">
                  <BtnLink
                    variant="secondary"
                    size="lg"
                    className="!border-white/20 !text-white hover:!bg-white/10 hover:!text-white hover:!border-white/40"
                  >
                    {t("cta.secondary")}
                  </BtnLink>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
