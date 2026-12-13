"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Scroll reveals (.rv), number counters ([data-count]) and magnetic buttons (.magnetic). Re-runs on every route change. */
export default function Effects() {
  const path = usePathname();

  useEffect(() => {
    document.body.classList.add("loaded");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          el.classList.add("in");
          io.unobserve(el);
          const n = el.querySelector<HTMLElement>("[data-count]");
          if (n && !reduce) {
            const end = Number(n.dataset.count);
            const t0 = performance.now();
            const step = (t: number) => {
              const p = Math.min((t - t0) / 1200, 1);
              n.textContent = String(Math.round(end * (1 - Math.pow(1 - p, 3))));
              if (p < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
          }
        }),
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    const scan = () =>
      document.querySelectorAll<HTMLElement>(".rv:not(.in)").forEach((el, i) => {
        el.style.transitionDelay = `${(i % 4) * 60}ms`;
        io.observe(el);
      });
    scan();
    // pick up elements React adds or re-classes later (e.g. work filters)
    let raf = 0;
    const mo = new MutationObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(scan);
    });
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });

    const cleanups: (() => void)[] = [];
    if (matchMedia("(hover:hover)").matches) {
      document.querySelectorAll<HTMLElement>(".magnetic").forEach((el) => {
        const move = (e: MouseEvent) => {
          const r = el.getBoundingClientRect();
          el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
        };
        const leave = () => (el.style.transform = "");
        el.addEventListener("mousemove", move);
        el.addEventListener("mouseleave", leave);
        cleanups.push(() => {
          el.removeEventListener("mousemove", move);
          el.removeEventListener("mouseleave", leave);
        });
      });
    }
    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(raf);
      cleanups.forEach((c) => c());
    };
  }, [path]);

  return null;
}
