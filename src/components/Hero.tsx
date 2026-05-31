import { useLang } from "@/context/LangContext";
import { useReveal } from "@/hooks/useReveal";
import Typed from "@/components/Typed";
import Counter from "@/components/Counter";

export default function Hero() {
  const { t, lang } = useLang();
  const ref = useReveal<HTMLElement>([lang]);

  return (
    <section ref={ref} id="hero" className="min-h-screen flex items-center px-6 pt-28 pb-16">
      <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
        <div>
          <div className="reveal inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs font-medium text-accent mb-6">
            <span className="w-2 h-2 rounded-full bg-accent2 animate-pulseGlow" />
            <span>{t("hero_badge")}</span>
          </div>

          <h1 className="reveal font-display font-bold leading-[1.05] text-4xl sm:text-5xl lg:text-6xl mb-5">
            <span className="block text-white">{t("hero_hi")}</span>
            <span className="block gradient-text animate-shine">Mario Ccallo</span>
          </h1>

          <p className="reveal text-lg sm:text-xl text-slate-300 mb-3 font-display">
            <Typed />
          </p>

          <p className="reveal text-slate-400 max-w-xl leading-relaxed mb-8">{t("hero_sub")}</p>

          <div className="reveal flex flex-wrap gap-4">
            <a
              href="#projects"
              className="cursor-pointer group inline-flex items-center gap-2 rounded-xl px-6 py-3 font-semibold text-ink bg-gradient-to-r from-accent to-accent2 hover:shadow-[0_10px_40px_-10px_rgba(227,193,111,0.65)] transition-shadow"
            >
              <span>{t("hero_cta1")}</span>
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </a>
            <a href="#contact" className="cursor-pointer glass card-hover inline-flex items-center gap-2 rounded-xl px-6 py-3 font-semibold text-white">
              {t("hero_cta2")}
            </a>
          </div>

          <div className="reveal flex gap-8 mt-12">
            <div>
              <Counter target={4} />
              <div className="text-xs text-slate-400 mt-1">{t("stat_years")}</div>
            </div>
            <div>
              <Counter target={4} />
              <div className="text-xs text-slate-400 mt-1">{t("stat_roles")}</div>
            </div>
            <div>
              <Counter target={5} />
              <div className="text-xs text-slate-400 mt-1">{t("stat_certs")}</div>
            </div>
          </div>
        </div>

        <div className="reveal flex justify-center lg:justify-end">
          <div className="relative animate-floaty">
            <div className="absolute -inset-6 bg-gradient-to-tr from-accent/30 to-accent2/30 blur-3xl rounded-full" />
            <div className="relative glass-strong rounded-3xl p-2 w-64 sm:w-72">
              <div className="aspect-[3/4] rounded-2xl bg-gradient-to-br from-accent/20 via-panel to-accent2/20 grid place-items-center overflow-hidden">
                <div className="text-center px-4">
                  <div className="mx-auto w-28 h-28 rounded-full bg-gradient-to-br from-accent to-accent2 grid place-items-center font-display text-4xl font-bold text-ink mb-4">MC</div>
                  <p className="font-display font-semibold text-white text-lg">Ing. de Sistemas</p>
                  <p className="text-xs text-slate-400 mt-1">Universidad Peruana Unión</p>
                </div>
              </div>
              <div className="flex items-center justify-between px-3 py-3 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <svg className="w-3.5 h-3.5 text-accent" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-6-5.686-6-10a6 6 0 1112 0c0 4.314-6 10-6 10z" />
                    <circle cx="12" cy="11" r="2" />
                  </svg>
                  Juliaca, Perú
                </span>
                <span className="text-accent">● Online</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
