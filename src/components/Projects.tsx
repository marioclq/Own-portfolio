import { useLang } from "@/context/LangContext";
import { useReveal } from "@/hooks/useReveal";
import { PROJECTS } from "@/lib/data";

export default function Projects() {
  const { t, lang } = useLang();
  const ref = useReveal<HTMLElement>([lang]);

  return (
    <section ref={ref} id="projects" className="px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <div className="reveal mb-14 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-accent font-display font-semibold text-sm tracking-widest uppercase mb-2">{t("proj_kicker")}</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">{t("proj_title")}</h2>
          </div>
          <p className="text-sm text-slate-400 max-w-xs">{t("proj_note")}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((p, i) => {
            const d = p[lang];
            return (
              <article key={i} className="reveal glass card-hover rounded-2xl overflow-hidden group cursor-pointer">
                <div className={`aspect-video bg-gradient-to-br ${p.color} grid place-items-center relative overflow-hidden`}>
                  <span className="font-display font-bold text-5xl text-white/20 group-hover:scale-110 transition-transform">{d.t.charAt(0)}</span>
                  <span className="absolute top-3 left-3 text-xs font-semibold text-ink bg-accent/90 rounded-full px-3 py-1">{d.tag}</span>
                </div>
                <div className="p-5">
                  <h4 className="font-display font-semibold text-white mb-1.5">{d.t}</h4>
                  <p className="text-sm text-slate-400 leading-relaxed">{d.d}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
