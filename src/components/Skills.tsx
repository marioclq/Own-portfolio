import type { IconType } from "react-icons";
import { SiHtml5, SiCss, SiJavascript, SiTailwindcss, SiReact, SiGit, SiLinux } from "react-icons/si";
import { FaDatabase, FaWifi, FaNetworkWired, FaWindows, FaPenNib } from "react-icons/fa";
import { useLang } from "@/context/LangContext";
import { useReveal } from "@/hooks/useReveal";
import { SKILL_BARS, CHIPS, CERTS } from "@/lib/data";
import NeuralBackground from "@/components/ui/flow-field-background";

const CHIP_ICONS: Record<string, IconType> = {
  html: SiHtml5,
  css: SiCss,
  js: SiJavascript,
  tailwind: SiTailwindcss,
  react: SiReact,
  sql: FaDatabase,
  git: SiGit,
  wifi: FaWifi,
  cable: FaNetworkWired,
  windows: FaWindows,
  linux: SiLinux,
  ui: FaPenNib,
};

export default function Skills() {
  const { t, lang } = useLang();
  const ref = useReveal<HTMLElement>([lang]);

  return (
    <section ref={ref} id="skills" className="relative overflow-hidden px-6 py-24">
      {/* Flow-field particle background, confined to this section (theme gold) */}
      <NeuralBackground
        className="absolute inset-0 z-0"
        color="#E3C16F"
        trailOpacity={0.12}
        particleCount={500}
        speed={0.8}
      />
      {/* Overlay keeps skill text readable over the flow field */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-ink/60 via-ink/45 to-ink/70" aria-hidden="true" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="reveal mb-14">
          <p className="text-accent font-display font-semibold text-sm tracking-widest uppercase mb-2">{t("skills_kicker")}</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">{t("skills_title")}</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            {SKILL_BARS.map((s, i) => (
              <div key={i} className="reveal">
                <div className="flex justify-between mb-2 text-sm">
                  <span className="font-medium text-slate-200">{s[lang]}</span>
                  <span className="text-accent font-semibold">{s.level}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                  <div className="skill-bar-fill h-full rounded-full bg-gradient-to-r from-accent to-accent2" data-level={s.level} />
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-8">
            <div className="reveal glass card-hover rounded-2xl p-7">
              <h3 className="font-display font-semibold text-white mb-4">{t("skills_stack")}</h3>
              <div className="flex flex-wrap gap-2">
                {CHIPS.map((c) => {
                  const Icon = CHIP_ICONS[c.icon];
                  return (
                    <span
                      key={c.label}
                      className="group inline-flex items-center gap-1.5 text-xs font-medium text-slate-200 glass rounded-lg px-3 py-1.5 hover:border-accent/50 hover:text-white transition-colors cursor-default"
                    >
                      {Icon && (
                        <Icon
                          className="w-3.5 h-3.5 shrink-0 opacity-70 group-hover:opacity-100 transition-opacity"
                          style={{ color: c.color }}
                          aria-hidden="true"
                        />
                      )}
                      {c.label}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="reveal glass card-hover rounded-2xl p-7">
              <h3 className="font-display font-semibold text-white mb-4">{t("skills_certs")}</h3>
              <ul className="space-y-3 text-sm">
                {CERTS.map((c, i) => {
                  const d = c[lang];
                  return (
                    <li key={i} className="flex gap-3">
                      <span className="text-accent mt-0.5 shrink-0">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
                          <circle cx="12" cy="12" r="9" />
                        </svg>
                      </span>
                      <div>
                        <p className="text-slate-200 font-medium leading-snug">{d.t}</p>
                        <p className="text-xs text-slate-500">{d.o}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
