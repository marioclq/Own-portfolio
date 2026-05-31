import { useEffect, useState } from "react";
import { useLang } from "@/context/LangContext";
import { TYPED } from "@/lib/data";

export default function Typed() {
  const { lang } = useLang();
  const [text, setText] = useState("");

  useEffect(() => {
    const words = TYPED[lang];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(words[0]);
      return;
    }
    let wi = 0;
    let ci = 0;
    let deleting = false;
    let timer: number;

    const tick = () => {
      const word = words[wi];
      setText(word.slice(0, ci));
      if (!deleting && ci < word.length) {
        ci++;
        timer = window.setTimeout(tick, 90);
      } else if (!deleting && ci === word.length) {
        deleting = true;
        timer = window.setTimeout(tick, 1600);
      } else if (deleting && ci > 0) {
        ci--;
        timer = window.setTimeout(tick, 45);
      } else {
        deleting = false;
        wi = (wi + 1) % words.length;
        timer = window.setTimeout(tick, 300);
      }
    };
    tick();
    return () => window.clearTimeout(timer);
  }, [lang]);

  return (
    <>
      <span className="text-accent">{text}</span>
      <span className="text-accent2 animate-pulseGlow">|</span>
    </>
  );
}
