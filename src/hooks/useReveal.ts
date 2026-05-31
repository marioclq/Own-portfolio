import { useEffect, useRef } from "react";

/**
 * Adds `is-visible` to elements with the `reveal` class once they scroll into
 * view. Returns a ref to attach to a container; all descendant `.reveal`
 * elements are observed. Re-runs when `deps` change (e.g. language switch
 * re-renders lists).
 */
export function useReveal<T extends HTMLElement>(deps: unknown[] = []) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = Array.from(root.querySelectorAll<HTMLElement>(".reveal"));

    if (reduce) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            const bar = entry.target.querySelector<HTMLElement>(".skill-bar-fill");
            if (bar?.dataset.level) {
              window.setTimeout(() => (bar.style.width = `${bar.dataset.level}%`), 150);
            }
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -10% 0px" }
    );

    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
}
