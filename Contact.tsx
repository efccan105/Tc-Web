import { useT } from "@/lib/i18n";

const industriesDE = [
  { t: "Restaurants", d: "Menü, Reservierungen, Bewertungen" },
  { t: "Cafés", d: "Öffnungszeiten, Bestellungen, Loyalty" },
  { t: "Gyms & Studios", d: "Trainerprofile, Kursplan, Anmeldung" },
  { t: "Coaches", d: "Programme, Buchungen, Community" },
  { t: "Firmen", d: "Corporate Sites, Portale, Automation" },
  { t: "Eisdielen", d: "Sorten, Standorte, Saison-Kampagnen" },
  { t: "Handwerk", d: "Referenzen, Angebote, Terminierung" },
  { t: "Startups", d: "Landing Pages, MVPs, Wachstum" },
];
const industriesEN = [
  { t: "Restaurants", d: "Menu, reservations, reviews" },
  { t: "Cafés", d: "Hours, orders, loyalty" },
  { t: "Gyms & Studios", d: "Trainers, class schedules, sign-ups" },
  { t: "Coaches", d: "Programs, bookings, community" },
  { t: "Companies", d: "Corporate sites, portals, automation" },
  { t: "Ice cream shops", d: "Flavors, locations, seasonal" },
  { t: "Craftsmen", d: "Portfolio, quotes, scheduling" },
  { t: "Startups", d: "Landing pages, MVPs, growth" },
];

export function Industries() {
  const { t, lang } = useT();
  const industries = lang === "de" ? industriesDE : industriesEN;
  return (
    <section id="industries" className="py-24 md:py-32 bg-background bg-grid-light">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-8 md:gap-10 items-end mb-12 md:mb-16">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4">{t("industries.eyebrow")}</div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-6xl font-semibold text-foreground">
              {t("industries.title")}
            </h2>
          </div>
          <p className="text-muted-foreground">{t("industries.sub")}</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border border border-border rounded-2xl overflow-hidden">
          {industries.map((i, idx) => (
            <div
              key={i.t}
              className="group relative bg-card p-6 md:p-8 h-40 md:h-44 flex flex-col justify-between transition-all duration-500 hover:bg-accent hover:text-white cursor-default"
            >
              <span className="text-xs text-muted-foreground group-hover:text-white/70 font-mono">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <div>
                <div className="font-display text-base md:text-lg font-medium">{i.t}</div>
                <div className="text-xs text-muted-foreground group-hover:text-white/80 mt-1">{i.d}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
