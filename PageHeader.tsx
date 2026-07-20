import { Link } from "@tanstack/react-router";
import { useT } from "@/lib/i18n";

export function Footer() {
  const { t } = useT();
  return (
    <footer className="bg-[color:var(--ink)] text-white/70 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <Link to="/" className="flex items-center gap-3">
            <img src="/tc-icon.png" alt="TC Web" className="h-10 w-10 rounded-lg" />
            <div>
              <div className="text-white font-display font-semibold">TC Web</div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-accent">Websites &amp; Chatbots</div>
            </div>
          </Link>
          <p className="mt-6 max-w-sm text-sm">{t("footer.tag")}</p>
        </div>

        <div>
          <div className="text-xs uppercase tracking-wider text-white/40 mb-4">{t("footer.services")}</div>
          <ul className="space-y-2 text-sm">
            <li><Link to="/services" className="hover:text-accent">{t("nav.services")}</Link></li>
            <li><Link to="/pricing" className="hover:text-accent">{t("nav.pricing")}</Link></li>
            <li><Link to="/about" className="hover:text-accent">{t("nav.about")}</Link></li>
          </ul>
        </div>

        <div>
          <div className="text-xs uppercase tracking-wider text-white/40 mb-4">{t("footer.contact")}</div>
          <ul className="space-y-2 text-sm">
            <li><a href="mailto:tcweb.business1608@gmail.com" className="hover:text-accent break-all">tcweb.business1608@gmail.com</a></li>
            <li><a href="https://wa.me/35799325281" className="hover:text-accent">+357 99 325281</a></li>
            <li>11:00 – 21:30</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 grid md:grid-cols-2 gap-6 text-xs text-white/50 leading-relaxed">
          <div>
            <div className="text-white/70 uppercase tracking-wider text-[10px] mb-2">{t("footer.rights.title")}</div>
            <p>{t("footer.rights.body")}</p>
          </div>
          <div>
            <div className="text-white/70 uppercase tracking-wider text-[10px] mb-2">{t("footer.billing.title")}</div>
            <p>{t("footer.billing.body")}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <div>© {new Date().getFullYear()} TC Web · Can &amp; Tristan · {t("footer.owner")}</div>
          <div>{t("footer.copy")}</div>
        </div>
      </div>
    </footer>
  );
}

