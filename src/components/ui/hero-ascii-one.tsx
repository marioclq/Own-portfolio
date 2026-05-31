import { useEffect } from "react";
import { cn } from "@/lib/utils";

/**
 * UnicornStudio WebGL embed as a reusable background.
 *
 * Notes for this codebase:
 * - Ported from a Next.js snippet: `'use client'` and `<style jsx>` were
 *   removed/converted because this is a Vite + React project (styled-jsx and
 *   the App-Router client directive do not exist here).
 * - `hideWatermark` keeps the original snippet's behaviour of removing the
 *   "Made with UnicornStudio" mark. This may conflict with UnicornStudio's
 *   free-tier terms of service; enabled here at the user's explicit request.
 * - The embedded scene id defaults to the snippet author's project. Swap
 *   `projectId` for your own UnicornStudio scene when you have one.
 */

const DEFAULT_PROJECT_ID = "OMzqyUv6M3kSnv0JeAtC";

function useUnicornStudio(hideWatermark: boolean) {
  useEffect(() => {
    // 1) Inject the UnicornStudio loader once (guarded globally).
    const embedScript = document.createElement("script");
    embedScript.type = "text/javascript";
    embedScript.textContent = `
      !function(){
        if(!window.UnicornStudio){
          window.UnicornStudio={isInitialized:!1};
          var i=document.createElement("script");
          i.src="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.33/dist/unicornStudio.umd.js";
          i.onload=function(){
            window.UnicornStudio.isInitialized||(UnicornStudio.init(),window.UnicornStudio.isInitialized=!0)
          };
          (document.head || document.body).appendChild(i)
        }
      }();
    `;
    document.head.appendChild(embedScript);

    // 2) Crop the canvas (hides the watermark bar) + neutralise pointer events.
    const style = document.createElement("style");
    style.textContent = `
      [data-us-project] { position: relative !important; overflow: hidden !important; }
      [data-us-project] canvas { clip-path: inset(0 0 10% 0) !important; }
      [data-us-project] * { pointer-events: none !important; }
      [data-us-project] a[href*="unicorn"],
      [data-us-project] button[title*="unicorn"],
      [data-us-project] div[title*="Made with"],
      [data-us-project] [class*="brand"],
      [data-us-project] [class*="credit"],
      [data-us-project] [class*="watermark"] {
        display: none !important; visibility: hidden !important; opacity: 0 !important;
        position: absolute !important; left: -9999px !important; top: -9999px !important;
      }
    `;
    document.head.appendChild(style);

    let interval: number | undefined;
    const timeouts: number[] = [];

    if (hideWatermark) {
      const hideBranding = () => {
        const selectors = [
          "[data-us-project]",
          `[data-us-project="${DEFAULT_PROJECT_ID}"]`,
          ".unicorn-studio-container",
          'canvas[aria-label*="Unicorn"]',
        ];
        selectors.forEach((selector) => {
          document.querySelectorAll(selector).forEach((container) => {
            container.querySelectorAll<HTMLElement>("*").forEach((el) => {
              const text = (el.textContent || "").toLowerCase();
              const title = (el.getAttribute("title") || "").toLowerCase();
              const href = (el.getAttribute("href") || "").toLowerCase();
              if (
                text.includes("made with") ||
                text.includes("unicorn") ||
                title.includes("made with") ||
                title.includes("unicorn") ||
                href.includes("unicorn.studio")
              ) {
                el.style.display = "none";
                el.style.visibility = "hidden";
                el.style.opacity = "0";
                el.style.pointerEvents = "none";
                el.style.position = "absolute";
                el.style.left = "-9999px";
                el.style.top = "-9999px";
                try {
                  el.remove();
                } catch {
                  /* ignore */
                }
              }
            });
          });
        });
      };

      hideBranding();
      interval = window.setInterval(hideBranding, 50);
      [500, 1000, 2000, 5000, 10000].forEach((ms) => timeouts.push(window.setTimeout(hideBranding, ms)));
    }

    return () => {
      if (interval) window.clearInterval(interval);
      timeouts.forEach((id) => window.clearTimeout(id));
      embedScript.remove();
      style.remove();
    };
  }, [hideWatermark]);
}

export function UnicornBackground({
  projectId = DEFAULT_PROJECT_ID,
  className,
  hideWatermark = true,
}: {
  projectId?: string;
  className?: string;
  hideWatermark?: boolean;
}) {
  useUnicornStudio(hideWatermark);

  return (
    <div className={cn("pointer-events-none", className)} aria-hidden="true">
      {/* Desktop: live WebGL scene */}
      <div className="absolute inset-0 hidden lg:block">
        <div data-us-project={projectId} style={{ width: "100%", height: "100%" }} />
      </div>
      {/* Mobile: lightweight starfield fallback */}
      <div className="absolute inset-0 lg:hidden stars-bg" />
    </div>
  );
}

export default UnicornBackground;
