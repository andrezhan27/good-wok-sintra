"use client";

import { animate } from "framer-motion/dom/mini";
import { useEffect } from "react";

export function ScrollReveals() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches || !("IntersectionObserver" in window) || !("animate" in Element.prototype)) return;

    const running = new Set<ReturnType<typeof animate>>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (preference.matches) continue;

        const motion = animate(entry.target, {
          opacity: [0.8, 1],
          transform: ["translateY(12px)", "none"],
        }, {
          duration: 0.58,
          ease: [0.2, 0.75, 0.3, 1],
        });
        running.add(motion);
        void motion.then(() => { running.delete(motion); });
      }
    }, { rootMargin: "0px 0px -24px", threshold: 0.04 });

    function cancelMotion() {
      for (const motion of running) motion.cancel();
      running.clear();
    }

    function onPreferenceChange() {
      if (preference.matches) cancelMotion();
    }

    document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    preference.addEventListener("change", onPreferenceChange);

    return () => {
      observer.disconnect();
      preference.removeEventListener("change", onPreferenceChange);
      cancelMotion();
    };
  }, []);

  return null;
}
