import { useLang } from "@/context/LangContext";
import { useReveal } from "@/hooks/useReveal";
import { EXPERIENCE, EDUCATION, type TimelineItem } from "@/lib/data";

function Timeline({ items, side, lang }: { items: TimelineItem[]; side: "exp" | "edu"; lang: "es" | "en" }) {
  const dot = side === "edu" ? "bg-accent2" : "bg-accent";
  return (
    <div className="relative pl-8">
      <div className="absolute left-[7px] top-2 bottom-2 w-0.5 timeline-line opacity-60" />
      {items.map((item, i) => {
        const d = item[lang];
        return (
          <div key={i} className="reveal relative mb-8 last:mb-0">
            <span className={`absolute -left-[27px] top-1.5 w-3.5 h-3.5 rounded-full ${dot} ring-4 ring-ink`} />
            <div className="glass card-hover rounded-xl p-5">
              <span className="inline-block text-xs font-semibold text-accent bg-accent/10 rounded-full px-3 py-1 mb-2">{d.date}</span>
              <h4 className="font-display font-semibold text-white">{d.role}</h4>
              <p className="text-sm text-slate-400">{d.org}</p>
              <p className="text-sm text-slate-500 mt-2 leading-relaxed">{d.desc}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function Experience() {
  const { t, lang } = useLang();
  const ref = useReveal<HTMLElement>([lang]);

  return (
    <section ref={ref} id="experience" className="px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <div className="reveal mb-14">
          <p className="text-accent font-display font-semibold text-sm tracking-widest uppercase mb-2">{t("exp_kicker")}</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">{t("exp_title")}</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h3 className="reveal font-display font-semibold text-xl text-white mb-8 flex items-center gap-2">
              <span className="w-2 h-6 rounded bg-gradient-to-b from-accent to-accent2" />
              <span>{t("exp_work")}</span>
            </h3>
            <Timeline items={EXPERIENCE} side="exp" lang={lang} />
          </div>
          <div>
            <h3 className="reveal font-display font-semibold text-xl text-white mb-8 flex items-center gap-2">
              <span className="w-2 h-6 rounded bg-gradient-to-b from-accent2 to-accent" />
              <span>{t("exp_education")}</span>
            </h3>
            <Timeline items={EDUCATION} side="edu" lang={lang} />
          </div>
        </div>
      </div>
    </section>
  );
}
