import { createFileRoute, Link } from "@tanstack/react-router";

import { Hero } from "@/components/skye/Hero";
import { Icon } from "@/components/skye/icons";
import { LogoPlate, SiteNav } from "@/components/skye/SiteNav";
import { destinations, disciplines, links, principles, projects } from "@/lib/content";

const title = "Skye Corporation — Engineering the Next Digital Era";
const description =
  "Skye Corporation explores software engineering, artificial intelligence and digital infrastructure to build intelligent systems for a connected future.";

// No og:image here: the hero image is a relative asset URL, and hosting supplies the share preview.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

/** A floor plate: the level's number, a rule, and what is on it. */
function Level({ n, title: label }: { n: string; title: string }) {
  return (
    <p className="plate flex items-center gap-4 text-muted-foreground">
      <span className="text-primary">{n}</span>
      <span className="h-px flex-1 bg-foreground/20" />
      {label}
    </p>
  );
}

// Each discipline takes a different bay of the grid, so no two sit alike.
const bays = [
  "lg:col-span-7 lg:min-h-80",
  "lg:col-span-5 lg:min-h-80",
  "lg:col-span-4 lg:min-h-64",
  "lg:col-span-4 lg:min-h-64 lg:mt-12",
  "lg:col-span-4 lg:min-h-64 lg:mt-24",
  "lg:col-span-12 lg:min-h-48",
] as const;
const glyphPlacement = [
  "right-6 top-6 size-28 lg:size-44",
  "right-6 bottom-6 size-24 lg:size-32",
  "right-6 top-6 size-20 lg:size-24",
  "left-6 top-6 size-20 lg:size-24",
  "right-6 top-6 size-20 lg:size-24",
  "right-6 top-1/2 size-24 -translate-y-1/2 lg:right-16 lg:size-28",
] as const;

function Index() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <a
        href="#corporation"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <SiteNav />

      <main>
        <Hero />

        {/* 02 — the corporation */}
        <section
          id="corporation"
          className="mx-auto max-w-[1600px] scroll-mt-24 px-5 py-24 sm:px-8 lg:px-12 lg:py-40"
        >
          <Level n="02" title="Corporation" />
          <div className="mt-12 grid gap-10 lg:mt-20 lg:grid-cols-12">
            <h2 className="reveal font-display text-[clamp(2.25rem,6.2vw,6rem)] uppercase leading-[0.95] tracking-[-0.035em] lg:col-span-9">
              <span className="block font-bold">Beyond digital.</span>
              <span className="block font-light text-foreground/60">
                Built through engineering.
              </span>
            </h2>
            <p className="reveal max-w-xl text-lg leading-relaxed text-muted-foreground lg:col-span-5 lg:col-start-8 lg:mt-10 lg:text-xl">
              Skye Corporation explores the intersection of software engineering, artificial
              intelligence, and digital infrastructure to create meaningful technology-driven
              solutions.
            </p>
          </div>
        </section>

        {/* 03 — the ecosystem */}
        <section className="mx-auto max-w-[1600px] px-5 pb-24 sm:px-8 lg:px-12 lg:pb-40">
          <Level n="03" title="Technology ecosystem" />
          <ul className="mt-12 grid gap-px lg:mt-20 lg:grid-cols-12 lg:gap-4">
            {disciplines.map((d, i) => (
              <li
                key={d.key}
                className={`reveal group relative flex min-h-52 flex-col justify-end overflow-hidden border border-border bg-card/40 p-6 transition-colors duration-500 hover:bg-card lg:p-8 ${bays[i] ?? ""}`}
              >
                <span className="slit absolute inset-y-0 left-0 w-px origin-top scale-y-0 transition-transform duration-700 ease-out group-hover:scale-y-100" />
                <Icon
                  name={d.key}
                  className={`absolute text-foreground/25 transition-colors duration-500 group-hover:text-primary ${glyphPlacement[i] ?? ""}`}
                />
                <p className="plate text-muted-foreground">0{i + 1}</p>
                <h3 className="mt-3 max-w-[14ch] font-display text-2xl font-bold uppercase leading-none tracking-tight sm:text-3xl lg:text-4xl">
                  {d.name}
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground lg:text-base">
                  {d.line}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* 04 — selected projects */}
        <section className="border-y border-border bg-card/50">
          <div className="mx-auto max-w-[1600px] px-5 py-24 sm:px-8 lg:px-12 lg:py-40">
            <Level n="04" title="Selected projects" />
            <ol className="mt-12 lg:mt-20">
              {projects.map((p, i) => (
                <li
                  key={p.name}
                  className="reveal group grid items-baseline gap-x-8 gap-y-3 border-t border-border py-8 last:border-b lg:grid-cols-12 lg:py-10"
                >
                  <span className="plate text-muted-foreground lg:col-span-1">P/0{i + 1}</span>
                  <h3 className="font-display text-[clamp(1.9rem,5.2vw,4.75rem)] font-bold uppercase leading-none tracking-[-0.03em] transition-transform duration-500 ease-out group-hover:translate-x-3 lg:col-span-7">
                    {p.name}
                  </h3>
                  <div className="lg:col-span-4">
                    {p.detail ? (
                      <p className="max-w-sm text-base leading-relaxed text-muted-foreground">
                        {p.detail}
                      </p>
                    ) : (
                      <p className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                        <span className="plate border border-foreground/25 px-3 py-1.5 text-foreground/80">
                          Details pending
                        </span>
                        A description will be published here.
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 05 — engineering philosophy */}
        <section className="mx-auto max-w-[1600px] px-5 py-24 sm:px-8 lg:px-12 lg:py-40">
          <Level n="05" title="Engineering philosophy" />
          <div className="mt-12 grid gap-12 lg:mt-20 lg:grid-cols-12">
            <p className="max-w-xs text-lg leading-relaxed text-muted-foreground lg:sticky lg:top-32 lg:col-span-3 lg:self-start">
              Five principles, each resting on the one before it.
            </p>
            <ol className="lg:col-span-9">
              {principles.map((p, i) => (
                <li
                  key={p.name}
                  className="reveal relative border-l border-primary/50 py-5 pl-5 lg:py-7 lg:pl-8"
                  style={{ marginLeft: `calc(${i} * clamp(0.75rem, 4vw, 4.5rem))` }}
                >
                  <h3 className="font-display text-[clamp(1.6rem,4.4vw,4rem)] font-bold uppercase leading-[0.95] tracking-[-0.03em]">
                    {p.name}
                  </h3>
                  <p className="mt-2 max-w-md text-base text-muted-foreground lg:text-lg">
                    {p.line}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 06 — what comes next */}
        <section className="relative isolate overflow-hidden border-t border-border">
          <span className="slit absolute inset-y-0 left-1/2 -z-10 w-px opacity-60" />
          <div className="mx-auto max-w-[1600px] px-5 py-28 sm:px-8 lg:px-12 lg:py-48">
            <Level n="06" title="Contact & community" />
            <h2 className="reveal mt-12 font-display text-[clamp(2.6rem,9.5vw,9rem)] font-bold uppercase leading-[0.9] tracking-[-0.04em] lg:mt-20">
              Let's build
              <br />
              what comes next.
            </h2>
            <div className="mt-12 flex flex-col gap-4 sm:flex-row lg:mt-16">
              <a
                href={links.community}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-16 items-center justify-between gap-10 bg-primary px-7 font-display text-lg font-bold uppercase tracking-wide text-primary-foreground outline-hidden transition-colors duration-300 hover:bg-lavender focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              >
                Join Community
                <Icon
                  name="out"
                  className="size-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
              <a
                href={links.contact}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-16 items-center justify-between gap-10 border border-foreground/40 px-7 font-display text-lg font-bold uppercase tracking-wide text-foreground outline-hidden transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              >
                Contact Founder
                <Icon
                  name="out"
                  className="size-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">Luxion, Founder & Developer</p>
          </div>
        </section>
      </main>

      {/* 07 — the foundation */}
      <footer className="border-t border-border">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-20">
          <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5 lg:col-span-7">
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Skye Corporation, back to top"
              className="rounded-full outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
            >
              <LogoPlate className="size-20 lg:size-24" />
            </Link>
            <div className="min-w-0">
              <p className="font-display text-2xl font-bold uppercase tracking-tight">
                Skye Corporation
              </p>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                A technology organization focused on software engineering, artificial intelligence
                and digital infrastructure.
              </p>
            </div>
          </div>
          <nav aria-label="Footer" className="lg:col-span-5">
            <ul className="grid grid-cols-2 gap-x-8">
              {destinations.map((d) => (
                <li key={d.key}>
                  <a
                    href={links[d.key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="plate group flex min-h-12 items-center gap-3 border-b border-border text-foreground/80 outline-hidden transition-colors hover:text-primary focus-visible:text-primary"
                  >
                    {d.label}
                    <Icon
                      name={d.key}
                      className="ml-auto size-4 text-muted-foreground transition-colors group-hover:text-primary"
                    />
                  </a>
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
    </div>
  );
}
