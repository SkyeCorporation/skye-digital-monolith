import { useEffect } from "react";

/**
 * The page's scroll choreography, mounted once per page:
 * - [data-reveal] elements rise, or unmask, as they enter the viewport;
 * - [data-parallax] wrappers get --shift (-1..1 across the viewport) for their children to move by;
 * - the bar along the top edge tracks how far down the page the reader is.
 * Under reduced motion nothing is hidden and nothing moves.
 */
export function ScrollFx() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    root.classList.add("fx");

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.06 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

    // Cards with .spot carry a light that follows the pointer.
    const light = (e: PointerEvent) => {
      const el = (e.target as Element).closest?.<HTMLElement>(".spot");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", light, { passive: true });

    const moving = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const max = root.scrollHeight - vh;
      root.style.setProperty("--scroll", (max > 0 ? window.scrollY / max : 0).toFixed(4));
      for (const el of moving) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) continue;
        el.style.setProperty("--shift", ((r.top + r.height / 2 - vh / 2) / vh).toFixed(4));
      }
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", light);
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      root.classList.remove("fx");
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="bg-brand pointer-events-none fixed inset-x-0 top-0 z-60 h-0.5 origin-left"
      style={{ transform: "scaleX(var(--scroll, 0))" }}
    />
  );
}
