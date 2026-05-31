import { useLang } from "@/context/LangContext";
import { useReveal } from "@/hooks/useReveal";

export default function About() {
  const { t, lang } = useLang();
  const ref = useReveal<HTMLElement>([lang]);

  return (
    <section ref={ref} id="about" className="px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <div className="reveal mb-12">
          <p className="text-accent font-display font-semibold text-sm tracking-widest uppercase mb-2">{t("about_kicker")}</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">{t("about_title")}</h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="reveal lg:col-span-2 glass card-hover rounded-2xl p-8">
            <p className="text-slate-300 leading-relaxed text-lg">{t("about_p1")}</p>
            <p className="text-slate-400 leading-relaxed mt-4">{t("about_p2")}</p>
          </div>

          <div className="reveal glass card-hover rounded-2xl p-8 flex flex-col justify-center gap-5">
            <div className="flex items-center gap-3">
              <span className="grid place-items-center w-10 h-10 rounded-xl bg-accent/15 text-accent">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 14v7" />
                </svg>
              </span>
              <div>
                <p className="text-white font-semibold text-sm">{t("about_edu")}</p>
                <p className="text-xs text-slate-400">UPeU · 2025</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="grid place-items-center w-10 h-10 rounded-xl bg-accent2/15 text-accent2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 7h18M3 12h18M3 17h18" />
                </svg>
              </span>
              <div>
                <p className="text-white font-semibold text-sm">{t("about_focus")}</p>
                <p className="text-xs text-slate-400">{t("about_focus_sub")}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="grid place-items-center w-10 h-10 rounded-xl bg-accent2/15 text-accent2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </span>
              <div>
                <p className="text-white font-semibold text-sm">{t("about_lead")}</p>
                <p className="text-xs text-slate-400">{t("about_lead_sub")}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
