import {
  Component,
  lazy,
  type ReactNode,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import monolith from "@/assets/monolith.jpg.asset.json";

const MonolithScene = lazy(() => import("./MonolithScene"));

/** If the 3D scene fails for any reason, the still image underneath simply stays. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override render() {
    return this.state.failed ? null : this.props.children;
  }
}

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

const lines = ["ENGINEERING", "THE NEXT", "DIGITAL ERA."];
const stages = ["Software Engineering", "Artificial Intelligence", "Digital Infrastructure"];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [scene, setScene] = useState<{ still: boolean } | null>(null);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(true);
  const onReady = useCallback(() => setReady(true), []);

  // How far the reader is through the hero's scroll track: 0 at the top, 1 as it lets go.
  const progress = useCallback(() => {
    const el = ref.current;
    if (!el) return 0;
    const r = el.getBoundingClientRect();
    const span = r.height - window.innerHeight;
    return span > 1 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
  }, []);

  useEffect(() => {
    if (!hasWebGL()) return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setScene({ still: query.matches });
    const change = () => setScene({ still: query.matches });
    query.addEventListener("change", change);
    return () => query.removeEventListener("change", change);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setActive(entry?.isIntersecting ?? true), {
      threshold: 0.02,
    });
    io.observe(el);
    let frame = 0;
    const update = () => {
      frame = 0;
      el.style.setProperty("--p", progress().toFixed(4));
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, [progress]);

  return (
    <section ref={ref} id="top" className="hero-track relative min-h-svh">
      <div className="sticky top-0 isolate flex h-svh flex-col justify-end overflow-hidden">
        {/* The still monolith: what loads first, and what stays where 3D can't run */}
        <img
          src={monolith.url}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 -z-20 size-full object-cover object-top"
        />
        {scene ? (
          <div
            data-scene-ready={ready ? "" : undefined}
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 -z-10 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}
          >
            <SceneBoundary>
              <Suspense fallback={null}>
                <MonolithScene
                  active={active}
                  still={scene.still}
                  progress={progress}
                  onReady={onReady}
                />
              </Suspense>
            </SceneBoundary>
          </div>
        ) : null}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-linear-to-t from-background via-background/60 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 bg-linear-to-b from-background/80 to-transparent" />
        {/* The hall goes dark as the reader leaves it */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-background"
          style={{ opacity: "clamp(0, calc((var(--p, 0) - 0.86) * 7), 1)" }}
        />

        {/* Second movement: what the corporation works in, named one by one as the camera climbs */}
        <ol
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto w-full max-w-[1600px] px-5 pb-14 sm:px-8 lg:px-12 lg:pb-20"
        >
          {stages.map((stage, i) => (
            <li
              key={stage}
              className="flex items-baseline gap-4 border-t border-foreground/15 py-3 lg:gap-8 lg:py-5"
              style={{
                opacity: `clamp(0, calc((var(--p, 0) - ${0.34 + i * 0.13}) * 9), 1)`,
                transform: `translate3d(calc(clamp(0, calc(1 - (var(--p, 0) - ${0.34 + i * 0.13}) * 9), 1) * 4rem), 0, 0)`,
              }}
            >
              <span className="plate text-signal">0{i + 1}</span>
              <span className="font-display text-[clamp(1.7rem,6vw,5.5rem)] font-bold uppercase leading-none tracking-[-0.035em]">
                {stage}
              </span>
            </li>
          ))}
        </ol>

        <div
          className="mx-auto w-full max-w-[1600px] px-5 pb-10 pt-32 sm:px-8 lg:px-12 lg:pb-14"
          style={{
            opacity: "clamp(0, calc(1 - var(--p, 0) * 4.5), 1)",
            transform: "translate3d(0, calc(var(--p, 0) * -7rem), 0)",
          }}
        >
          <p className="plate fade-up mb-6 flex items-center gap-4 text-muted-foreground">
            <span className="text-signal">01</span>
            <span className="bg-brand h-px w-12" />
            Digital Monolith
          </p>
          <h1 className="font-display text-[clamp(2.6rem,10.5vw,9.5rem)] font-bold uppercase leading-[0.9] tracking-[-0.04em] text-foreground">
            {lines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <span
                  className={`line-rise block ${i === 2 ? "text-brand" : ""}`}
                  style={{ animationDelay: `${200 + i * 140}ms` }}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>
          <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:items-end">
            <p
              className="fade-up max-w-md border-l border-signal pl-5 text-base leading-relaxed text-foreground/80 sm:text-lg lg:col-span-5"
              style={{ animationDelay: "750ms" }}
            >
              Building intelligent systems, digital infrastructure, and experiences for a connected
              future.
            </p>
            <a
              href="#corporation"
              className="plate fade-up group flex items-center gap-4 text-muted-foreground outline-hidden transition-colors hover:text-foreground focus-visible:text-foreground lg:col-span-7 lg:justify-end"
              style={{ animationDelay: "900ms" }}
            >
              Scroll to descend
              <span className="relative block h-10 w-px overflow-hidden bg-foreground/20 lg:h-14">
                <span className="slit slit-travel absolute inset-0" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
