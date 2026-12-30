import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { destinations } from "@/lib/content";

import { Icon } from "./icons";

/** The original logo, its geometry untouched, shown in white so it reads on the dark ground. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <img
      src="/images/logo.png"
      alt="Skye Corporation"
      width={512}
      height={512}
      className={`block object-contain invert ${className ?? "size-12"}`}
    />
  );
}

const desktopItem =
  "plate group relative block py-3 text-foreground/80 outline-hidden transition-colors hover:text-foreground focus-visible:text-foreground data-[status=active]:text-foreground";
const underline =
  "bg-brand absolute inset-x-0 bottom-1.5 h-px origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 group-data-[status=active]:scale-x-100";
const mobileItem =
  "flex min-h-16 items-center justify-between gap-4 font-display text-3xl font-bold uppercase tracking-tight text-foreground outline-hidden active:text-primary focus-visible:text-primary data-[status=active]:text-primary";

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ${
        scrolled || open ? "border-border bg-background/80 backdrop-blur-md" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          to="/"
          onClick={() => {
            setOpen(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          aria-label="Skye Corporation, home"
          className="rounded-full outline-hidden transition-transform duration-300 hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
        >
          <LogoMark />
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-10">
            {destinations.map((d) => (
              <li key={d.key}>
                {"to" in d ? (
                  <Link to={d.to} className={desktopItem}>
                    {d.label}
                    <span className={underline} />
                  </Link>
                ) : (
                  <a
                    href={d.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={desktopItem}
                  >
                    {d.label}
                    <span className={underline} />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="relative -mr-2 flex size-12 items-center justify-center outline-hidden focus-visible:ring-2 focus-visible:ring-ring md:hidden"
        >
          <span
            className={`absolute h-px w-6 bg-foreground transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-1"}`}
          />
          <span
            className={`absolute h-px w-6 bg-foreground transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-1"}`}
          />
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Primary"
        hidden={!open}
        className="border-t border-border px-5 pb-8 pt-2 sm:px-8 md:hidden"
      >
        <ul>
          {destinations.map((d, i) => {
            const inner = (
              <>
                <span className="flex items-baseline gap-4">
                  <span className="plate text-primary">0{i + 1}</span>
                  {d.label}
                </span>
                <Icon name={"to" in d ? "right" : "out"} className="size-5 text-muted-foreground" />
              </>
            );
            return (
              <li key={d.key} className="border-b border-border last:border-b-0">
                {"to" in d ? (
                  <Link to={d.to} onClick={() => setOpen(false)} className={mobileItem}>
                    {inner}
                  </Link>
                ) : (
                  <a
                    href={d.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className={mobileItem}
                  >
                    {inner}
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
