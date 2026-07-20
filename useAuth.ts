import { useEffect, useRef, useState } from "react";
import { LANGUAGES, useT, type Lang } from "@/lib/i18n";

type Props = { theme?: "dark" | "light" };

export function LanguageSwitcher({ theme = "dark" }: Props) {
  const { lang, setLang } = useT();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  const current = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onEsc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  const filtered = LANGUAGES.filter((l) => {
    const s = q.trim().toLowerCase();
    if (!s) return true;
    return (
      l.label.toLowerCase().includes(s) ||
      l.native.toLowerCase().includes(s) ||
      l.code.toLowerCase().includes(s)
    );
  });

  const trigger =
    theme === "dark"
      ? "border-white/15 text-white/80 hover:text-white hover:border-white/30 bg-white/5"
      : "border-border text-foreground hover:border-[color:var(--ink)] bg-background";

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className={`inline-flex items-center gap-2 rounded-full border px-3 h-9 text-[13px] font-medium transition-all ${trigger}`}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="text-base leading-none">{current.flag}</span>
        <span className="uppercase tracking-wider text-[11px]">{current.code}</span>
        <svg className={`h-3 w-3 transition-transform ${open ? "rotate-180" : ""}`} viewBox="0 0 12 12" fill="none">
          <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-72 rounded-2xl border border-border bg-card text-foreground shadow-2xl overflow-hidden z-50 animate-fade-in">
          <div className="p-2 border-b border-border">
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search language…"
              className="w-full rounded-lg bg-background border border-border px-3 py-2 text-sm outline-none focus:border-accent"
            />
          </div>
          <ul role="listbox" className="max-h-72 overflow-y-auto py-1">
            {filtered.length === 0 && (
              <li className="px-4 py-3 text-sm text-muted-foreground">No language found</li>
            )}
            {filtered.map((l) => {
              const active = l.code === lang;
              return (
                <li key={l.code}>
                  <button
                    onClick={() => {
                      setLang(l.code as Lang);
                      setOpen(false);
                      setQ("");
                    }}
                    className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 text-sm transition-colors ${
                      active ? "bg-accent/10 text-foreground" : "hover:bg-muted"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-base leading-none">{l.flag}</span>
                      <span>{l.native}</span>
                      <span className="text-xs text-muted-foreground">{l.label}</span>
                    </span>
                    {active && <span className="text-accent">✓</span>}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
