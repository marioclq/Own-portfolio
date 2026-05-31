import { useEffect, useState } from "react";
import { useLang } from "@/context/LangContext";
import { cn } from "@/lib/utils";
import type { UIKey } from "@/lib/data";

const LINKS: { href: string; key: UIKey }[] = [
  { href: "#about", key: "nav_about" },
  { href: "#experience", key: "nav_exp" },
  { href: "#skills", key: "nav_skills" },
  { href: "#projects", key: "nav_projects" },
  { href: "#contact", key: "nav_contact" },
];

export default function Navbar() {
  const { lang, toggle, t } = useLang();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const ids = ["about", "experience", "skills", "projects", "contact"];
    const onScroll = () => {
      let cur = "";
      ids.forEach((id) => {
        const s = document.getElementById(id);
        if (s && s.getBoundingClientRect().top <= 120) cur = id;
      });
      setActive(cur);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-4 left-4 right-4 z-50">
      <nav className="glass-strong max-w-6xl mx-auto rounded-2xl px-5 py-3 flex items-center justify-between">
        <a href="#hero" className="font-display font-bold text-lg tracking-tight flex items-center gap-2 cursor-pointer">
          <span className="grid place-items-center w-9 h-9 rounded-xl bg-gradient-to-br from-accent to-accent2 text-ink font-bold">MC</span>
          <span className="hidden sm:inline gradient-text">Mario Ccallo</span>
        </a>

        <div className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={cn("nav-link cursor-pointer hover:text-white", active === l.href.slice(1) && "active text-white")}
            >
              {t(l.key)}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggle}
            className="glass cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-200 hover:text-white hover:border-accent/50 transition-colors"
            aria-label="Cambiar idioma / Switch language"
          >
            {lang === "es" ? "EN" : "ES"}
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            className="md:hidden glass cursor-pointer rounded-lg p-2"
            aria-label="Abrir menú"
            aria-expanded={open}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden glass-strong max-w-6xl mx-auto rounded-2xl mt-2 px-5 py-4 flex flex-col gap-3 text-sm font-medium">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="cursor-pointer hover:text-accent">
              {t(l.key)}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
