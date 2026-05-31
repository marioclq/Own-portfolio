import { useLang } from "@/context/LangContext";
import { useReveal } from "@/hooks/useReveal";
import { UnicornBackground } from "@/components/ui/hero-ascii-one";

export default function Contact() {
  const { t, lang } = useLang();
  const ref = useReveal<HTMLElement>([lang]);

  return (
    <section ref={ref} id="contact" className="relative overflow-hidden px-6 py-24">
      {/* UnicornStudio WebGL background, confined to this section */}
      <UnicornBackground className="absolute inset-0 z-0" />
      {/* Map the external scene's hues onto the theme palette (gold/emerald) */}
      <div
        className="absolute inset-0 z-0"
        style={{ mixBlendMode: "color", background: "linear-gradient(135deg, #E3C16F, #1B8A66)" }}
        aria-hidden="true"
      />
      {/* Dark overlay keeps the contact card readable over the scene */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-ink/70 via-ink/55 to-ink/80" aria-hidden="true" />

      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="reveal glass-strong rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-accent/20 blur-3xl rounded-full" />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-accent2/20 blur-3xl rounded-full" />

          <div className="relative">
            <p className="text-accent font-display font-semibold text-sm tracking-widest uppercase mb-3">{t("contact_kicker")}</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-4">{t("contact_title")}</h2>
            <p className="text-slate-400 max-w-lg mx-auto mb-10">{t("contact_sub")}</p>

            <div className="grid sm:grid-cols-2 gap-4 max-w-xl mx-auto mb-10 text-left">
              <a href="mailto:mccalloluque22@gmail.com" className="cursor-pointer glass card-hover rounded-xl p-4 flex items-center gap-3">
                <span className="grid place-items-center w-10 h-10 rounded-lg bg-accent/15 text-accent shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l9 6 9-6M3 8v8a2 2 0 002 2h14a2 2 0 002-2V8M3 8l2-2h14l2 2" />
                  </svg>
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">{t("contact_email")}</p>
                  <p className="text-sm text-white truncate">mccalloluque22@gmail.com</p>
                </div>
              </a>
              <a href="tel:+51920830411" className="cursor-pointer glass card-hover rounded-xl p-4 flex items-center gap-3">
                <span className="grid place-items-center w-10 h-10 rounded-lg bg-accent2/15 text-accent2 shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h2.28a1 1 0 01.95.68l1.2 3.6a1 1 0 01-.27 1.05l-1.5 1.5a16 16 0 006.06 6.06l1.5-1.5a1 1 0 011.05-.27l3.6 1.2a1 1 0 01.68.95V19a2 2 0 01-2 2h-1C9.7 21 3 14.3 3 6V5z" />
                  </svg>
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">{t("contact_phone")}</p>
                  <p className="text-sm text-white">+51 920 830 411</p>
                </div>
              </a>
            </div>

            <a
              href="mailto:mccalloluque22@gmail.com"
              className="cursor-pointer inline-flex items-center gap-2 rounded-xl px-8 py-3.5 font-semibold text-ink bg-gradient-to-r from-accent to-accent2 hover:shadow-[0_10px_40px_-10px_rgba(227,193,111,0.65)] transition-shadow"
            >
              <span>{t("contact_cta")}</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
