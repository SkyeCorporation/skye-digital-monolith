import { Link } from "@tanstack/react-router";

import { destinations } from "@/lib/content";

import { Icon } from "./icons";
import { LogoMark } from "./SiteNav";

const item =
  "plate group flex min-h-12 items-center gap-3 border-b border-border text-foreground/80 outline-hidden transition-colors hover:text-primary focus-visible:text-primary";

export function SiteFooter() {
  return (
    <footer className="relative border-t border-border">
      <span className="bg-brand absolute inset-x-0 top-0 h-px opacity-70" />
      <div className="mx-auto grid max-w-[1600px] gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-20">
        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5 lg:col-span-7">
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Skye Corporation, home"
            className="rounded-full outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
          >
            <LogoMark className="size-24 lg:size-28" />
          </Link>
          <div className="min-w-0">
            <p className="font-display text-2xl font-bold uppercase tracking-tight">
              Skye Corporation
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
              A technology organization focused on software engineering, artificial intelligence and
              digital infrastructure.
            </p>
          </div>
        </div>
        <nav aria-label="Footer" className="lg:col-span-5">
          <ul className="grid grid-cols-2 gap-x-8">
            {destinations.map((d) => (
              <li key={d.key}>
                {"to" in d ? (
                  <Link to={d.to} className={item}>
                    {d.label}
                    <Icon
                      name={d.key}
                      className="ml-auto size-4 text-muted-foreground transition-colors group-hover:text-primary"
                    />
                  </Link>
                ) : (
                  <a href={d.href} target="_blank" rel="noopener noreferrer" className={item}>
                    {d.label}
                    <Icon
                      name={d.key}
                      className="ml-auto size-4 text-muted-foreground transition-colors group-hover:text-primary"
                    />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-[1600px] px-5 py-6 text-sm text-muted-foreground sm:px-8 lg:px-12">
          © 2026 Skye Corporation. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
