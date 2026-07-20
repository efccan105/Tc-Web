import { useState } from "react";
import { useT } from "@/lib/i18n";
import { Reveal } from "./Reveal";

export function FAQ() {
  const { t } = useT();
  const [open, setOpen] = useState<number | null>(0);
  const items = [1, 2, 3, 4, 5];

  return (
    <section className="relative py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Reveal>
          <div className="text-center mb-14">
            <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4">{t("faq.eyebrow")}</div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-foreground">
              {t("faq.title")}
            </h2>
          </div>
        </Reveal>

        <div className="divide-y divide-border border-y border-border">
          {items.map((n, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={n} delay={i * 60}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full text-left py-6 flex items-start gap-6 group"
                  aria-expanded={isOpen}
                >
                  <span className="font-mono text-xs text-accent mt-1 shrink-0">0{n}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="font-display text-lg md:text-xl font-medium text-foreground group-hover:text-accent transition-colors">
                        {t(`faq.q${n}`)}
                      </h3>
                      <span
                        className={`shrink-0 text-2xl text-muted-foreground transition-transform duration-500 ${
                          isOpen ? "rotate-45 text-accent" : ""
                        }`}
                      >
                        +
                      </span>
                    </div>
                    <div
                      className={`grid transition-all duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
                        isOpen ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <p className="overflow-hidden text-sm text-muted-foreground leading-relaxed max-w-2xl">
                        {t(`faq.a${n}`)}
                      </p>
                    </div>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
