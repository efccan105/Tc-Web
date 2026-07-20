import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { useT } from "@/lib/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useAuth } from "@/hooks/useAuth";


export function Nav() {
  const { t } = useT();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  const links = [
    { to: "/", label: t("nav.home") },
    { to: "/services", label: t("nav.services") },
    { to: "/pricing", label: t("nav.pricing") },
    { to: "/about", label: t("nav.about") },
    { to: "/contact", label: t("nav.contact") },
  ] as const;

  const dark = pathname === "/" || pathname === "/about";

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled || !dark
          ? dark
            ? "bg-[color:var(--ink)]/80 backdrop-blur-xl border-b border-white/5"
            : "bg-background/80 backdrop-blur-xl border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 group shrink-0">
          <img src="/tc-icon.png" alt="TC Web" className="h-9 w-9 rounded-lg logo-glow-hover" />
          <div className="leading-tight hidden sm:block">
            <div className={`font-display font-semibold tracking-tight text-[15px] transition-all duration-500 group-hover:text-accent group-hover:drop-shadow-[0_0_12px_oklch(0.55_0.14_250/0.6)] ${dark ? "text-white" : "text-foreground"}`}>TC Web</div>
            <div className="text-[10px] uppercase tracking-[0.22em] text-accent transition-opacity group-hover:opacity-80">Websites &amp; Chatbots</div>
          </div>
        </Link>


        <nav className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`link-sweep text-sm transition-colors relative py-1
                          ${dark ? "text-white/70 hover:text-white" : "text-muted-foreground hover:text-foreground"}`}
              activeProps={{ className: `link-sweep text-sm relative py-1 ${dark ? "text-white" : "text-foreground"} font-medium` }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}

        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher theme={dark ? "dark" : "light"} />

          <UserButton dark={dark} />

          <Link
            to="/contact"
            className={`hidden md:inline-flex items-center gap-2 rounded-full px-5 h-10 text-sm font-medium transition-all duration-300 shadow-[0_8px_24px_-10px_rgba(0,0,0,0.35)] hover:-translate-y-0.5
              ${dark ? "bg-white text-[color:var(--ink)] hover:bg-accent hover:text-white" : "bg-[color:var(--ink)] text-white hover:bg-accent"}`}
          >
            {t("nav.cta")}
            <span aria-hidden>→</span>
          </Link>


          <button
            onClick={() => setOpen((o) => !o)}
            className={`lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors
              ${dark ? "border-white/15 text-white hover:bg-white/10" : "border-border text-foreground hover:bg-muted"}`}
            aria-label={t("nav.menu")}
            aria-expanded={open}
          >
            <div className="relative w-4 h-3">
              <span className={`absolute inset-x-0 top-0 h-px bg-current transition-transform ${open ? "translate-y-[6px] rotate-45" : ""}`} />
              <span className={`absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`absolute inset-x-0 bottom-0 h-px bg-current transition-transform ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-500 ${
          open ? "max-h-[70vh] opacity-100" : "max-h-0 opacity-0"
        } ${dark ? "bg-[color:var(--ink)] border-t border-white/10" : "bg-background border-t border-border"}`}
      >
        <nav className="mx-auto max-w-7xl px-4 py-6 flex flex-col gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`py-3 px-3 rounded-xl text-base transition-colors
                ${dark ? "text-white/80 hover:bg-white/5 hover:text-white" : "text-foreground hover:bg-muted"}`}
              activeProps={{
                className: `py-3 px-3 rounded-xl text-base font-medium ${dark ? "bg-white/10 text-white" : "bg-muted text-foreground"}`,
              }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className={`mt-3 inline-flex items-center justify-center gap-2 rounded-full h-12 text-sm font-medium
              ${dark ? "bg-white text-[color:var(--ink)]" : "bg-[color:var(--ink)] text-white"}`}
          >
            {t("nav.cta")} <span aria-hidden>→</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}

function UserButton({ dark }: { dark: boolean }) {
  const { user, signOut } = useAuth();
  const { t } = useT();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  if (!user) {
    return (
      <Link
        to="/auth"
        className={`hidden sm:inline-flex items-center gap-2 rounded-full px-4 h-10 text-sm font-medium transition-all
          ${dark ? "text-white/80 hover:text-white hover:bg-white/10" : "text-foreground hover:bg-muted"}`}
      >
        {t("nav.signin")}
      </Link>
    );
  }

  const initial = (user.user_metadata?.name || user.email || "U").toString().charAt(0).toUpperCase();
  const avatar = user.user_metadata?.avatar_url as string | undefined;

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className={`h-10 w-10 rounded-full overflow-hidden border-2 transition-all
          ${dark ? "border-white/20 hover:border-accent" : "border-border hover:border-accent"}`}
        aria-label="Account"
      >
        {avatar ? (
          <img src={avatar} alt="" className="h-full w-full object-cover" />
        ) : (
          <div className="h-full w-full bg-[color:var(--ink)] text-white flex items-center justify-center text-sm font-semibold">
            {initial}
          </div>
        )}
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-border bg-card shadow-lg overflow-hidden">
          <div className="px-4 py-3 border-b border-border">
            <div className="text-xs uppercase tracking-wider text-accent">{t("auth.signedInAs")}</div>
            <div className="text-sm font-medium truncate mt-0.5">{user.email}</div>
          </div>
          <button
            onClick={async () => { await signOut(); setOpen(false); }}
            className="w-full text-left px-4 py-3 text-sm hover:bg-muted transition-colors"
          >
            {t("auth.signout")}
          </button>
        </div>
      )}
    </div>
  );
}
