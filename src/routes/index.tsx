import { createFileRoute, Link } from "@tanstack/react-router";

import aiCore from "@/assets/ai-core.webp.asset.json";
import infrastructure from "@/assets/infrastructure.webp.asset.json";
import network from "@/assets/signal-network.webp.asset.json";
import software from "@/assets/software.webp.asset.json";
import voxel from "@/assets/voxel-world.webp.asset.json";
import { Hero } from "@/components/skye/Hero";
import { Icon } from "@/components/skye/icons";
import { Level } from "@/components/skye/Level";
import { ScrollFx } from "@/components/skye/ScrollFx";
import { SiteFooter } from "@/components/skye/SiteFooter";
import { SiteNav } from "@/components/skye/SiteNav";
import { channels, disciplines, principles } from "@/lib/content";

const title = "Skye Corporation — Engineering the Next Digital Era";
const description =
  "Skye Corporation explores software engineering, artificial intelligence and digital infrastructure to build intelligent systems for a connected future.";

// No og:image here: the images are relative asset URLs, and hosting supplies the share preview.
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

// Each discipline takes its own bay, its own light, and (for three of them) its own picture.
const bays = [
  { span: "lg:col-span-7 lg:min-h-112", tone: "text-primary", image: software.url },
  { span: "lg:col-span-5 lg:min-h-112", tone: "text-signal", image: aiCore.url },
  { span: "lg:col-span-12 lg:min-h-104", tone: "text-electric-blue", image: infrastructure.url },
  { span: "lg:col-span-5 lg:min-h-64", tone: "text-lavender", image: null },
  { span: "lg:col-span-7 lg:min-h-64", tone: "text-ember", image: null },
] as const;
const tones = [
  "border-primary",
  "border-electric-blue",
  "border-signal",
  "border-lavender",
  "border-ember",
] as const;
const band = "Software — Intelligence — Infrastructure — Web — Automation — ";

function Index() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <a
        href="#corporation"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <ScrollFx />
      <SiteNav />

      <main>
        <Hero />

        {/* Two lines of type that slide against each other as the page moves */}
        <div
          data-parallax
          aria-hidden="true"
          className="overflow-hidden border-y border-border py-6 lg:py-10"
        >
          <p className="par-x whitespace-nowrap font-display text-[clamp(2.5rem,8vw,7rem)] font-bold uppercase leading-none tracking-[-0.04em] text-foreground/10">
            {band.repeat(3)}
          </p>
          <p className="par-x-back text-brand mt-2 whitespace-nowrap font-display text-[clamp(2.5rem,8vw,7rem)] font-light uppercase leading-none tracking-[-0.04em] opacity-70">
            {band.repeat(3)}
          </p>
        </div>

        {/* 02 — the corporation */}
        <section
          id="corporation"
          className="relative mx-auto max-w-[1600px] scroll-mt-24 px-5 py-24 sm:px-8 lg:px-12 lg:py-40"
        >
          <div className="grid-lines pointer-events-none absolute inset-0 -z-10" />
          <Level n="02" title="Corporation" />
          <div className="mt-12 grid gap-10 lg:mt-20 lg:grid-cols-12">
            <h2
              data-reveal
              className="font-display text-[clamp(2.25rem,6.2vw,6rem)] uppercase leading-[0.95] tracking-[-0.035em] lg:col-span-9"
            >
              <span className="block font-bold">Beyond digital.</span>
              <span className="text-brand block font-light">Built through engineering.</span>
            </h2>
            <p
              data-reveal
              className="max-w-xl text-lg leading-relaxed text-muted-foreground lg:col-span-5 lg:col-start-8 lg:mt-10 lg:text-xl"
            >
              Skye Corporation explores the intersection of software engineering, artificial
              intelligence, and digital infrastructure to create meaningful technology-driven
              solutions.
            </p>
          </div>
        </section>

        {/* A window onto the network, opening as it arrives */}
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
          <div
            data-reveal="mask"
            data-parallax
            className="scan relative aspect-4/3 overflow-hidden border border-border sm:aspect-21/9"
          >
            <img
              src={network.url}
              alt="Points of light linked across a city of dark monolithic blocks"
              loading="lazy"
              width={1400}
              height={788}
              className="par-y size-full object-cover"
            />
            <span className="absolute left-4 top-4 size-6 border-l border-t border-signal" />
            <span className="absolute bottom-4 right-4 size-6 border-b border-r border-signal" />
          </div>
        </div>

        {/* 03 — the ecosystem */}
        <section className="mx-auto max-w-[1600px] px-5 py-24 sm:px-8 lg:px-12 lg:py-40">
          <Level n="03" title="Technology ecosystem" />
          <ul className="mt-12 grid gap-4 lg:mt-20 lg:grid-cols-12">
            {disciplines.map((d, i) => {
              const bay = bays[i];
              return (
                <li
                  key={d.key}
                  data-reveal
                  data-parallax
                  style={{ "--d": `${(i % 2) * 120}ms` } as React.CSSProperties}
                  className={`group relative isolate flex min-h-72 flex-col justify-end overflow-hidden border border-border bg-card p-6 lg:p-9 ${bay?.span ?? ""}`}
                >
                  {bay?.image ? (
                    <>
                      <img
                        src={bay.image}
                        alt=""
                        loading="lazy"
                        width={1400}
                        height={933}
                        className="par-y absolute inset-0 -z-20 size-full object-cover opacity-70 transition-opacity duration-700 group-hover:opacity-100"
                      />
                      <span className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/70 to-transparent" />
                    </>
                  ) : (
                    <span className="grid-lines absolute inset-0 -z-10" />
                  )}
                  <span className="bg-brand absolute inset-x-0 top-0 h-px origin-left scale-x-0 transition-transform duration-700 ease-out group-hover:scale-x-100" />
                  <Icon
                    name={d.key}
                    className={`absolute right-6 top-6 size-14 lg:size-20 ${bay?.tone ?? ""}`}
                  />
                  <p className={`plate ${bay?.tone ?? ""}`}>0{i + 1}</p>
                  <h3 className="mt-3 max-w-[14ch] font-display text-3xl font-bold uppercase leading-none tracking-tight lg:text-5xl">
                    {d.name}
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-foreground/75 lg:text-base">
                    {d.line}
                  </p>
                </li>
              );
            })}
          </ul>
        </section>

        {/* 04 — engineering philosophy */}
        <section className="border-y border-border bg-card/50">
          <div className="mx-auto max-w-[1600px] px-5 py-24 sm:px-8 lg:px-12 lg:py-40">
            <Level n="04" title="Engineering philosophy" />
            <div className="mt-12 grid gap-12 lg:mt-20 lg:grid-cols-12">
              <p className="max-w-xs text-lg leading-relaxed text-muted-foreground lg:sticky lg:top-32 lg:col-span-3 lg:self-start">
                Five principles, each resting on the one before it.
              </p>
              <ol className="lg:col-span-9">
                {principles.map((p, i) => (
                  <li
                    key={p.name}
                    data-reveal="side"
                    className={`relative border-l-2 py-5 pl-5 lg:py-7 lg:pl-8 ${tones[i] ?? ""}`}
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
          </div>
        </section>

        {/* 05 — community */}
        <section className="mx-auto max-w-[1600px] px-5 py-24 sm:px-8 lg:px-12 lg:py-40">
          <Level n="05" title="Community" />
          <div className="mt-12 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:items-center">
            <div
              data-reveal="mask"
              data-parallax
              className="scan relative aspect-3/2 overflow-hidden border border-border lg:col-span-7"
            >
              <img
                src={voxel.url}
                alt="A block-built floating island with a dark tower lit in purple and cyan"
                loading="lazy"
                width={1400}
                height={933}
                className="par-y size-full object-cover"
              />
            </div>
            <div className="lg:col-span-5">
              <h2
                data-reveal
                className="font-display text-[clamp(2rem,4.6vw,4.25rem)] font-bold uppercase leading-[0.95] tracking-[-0.035em]"
              >
                One community, <span className="text-brand">four places to meet.</span>
              </h2>
              <ul data-reveal className="mt-8 border-t border-border">
                {channels.map((c) => (
                  <li
                    key={c.key}
                    className="flex min-h-14 items-center gap-4 border-b border-border font-display text-lg font-medium uppercase tracking-wide"
                  >
                    <Icon name={c.key} className="size-5 text-signal" />
                    {c.name}
                  </li>
                ))}
              </ul>
              <Link
                to="/community"
                className="bg-brand group mt-8 flex min-h-16 items-center justify-between gap-10 px-7 font-display text-lg font-bold uppercase tracking-wide text-primary-foreground outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background sm:inline-flex"
              >
                Open Community
                <Icon
                  name="right"
                  className="size-5 transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </section>

        {/* 06 — what comes next */}
        <section className="relative isolate overflow-hidden border-t border-border">
          <div className="grid-lines absolute inset-0 -z-10" />
          <span className="slit absolute inset-y-0 left-1/2 -z-10 w-px opacity-60" />
          <div className="mx-auto max-w-[1600px] px-5 py-28 sm:px-8 lg:px-12 lg:py-48">
            <Level n="06" title="Contact & community" />
            <h2
              data-reveal
              className="mt-12 font-display text-[clamp(2.6rem,9.5vw,9rem)] font-bold uppercase leading-[0.9] tracking-[-0.04em] lg:mt-20"
            >
              Let's build
              <br />
              <span className="text-brand">what comes next.</span>
            </h2>
            <div data-reveal className="mt-12 flex flex-col gap-4 sm:flex-row lg:mt-16">
              <Link
                to="/community"
                className="bg-brand group flex min-h-16 items-center justify-between gap-10 px-7 font-display text-lg font-bold uppercase tracking-wide text-primary-foreground outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              >
                Join Community
                <Icon
                  name="right"
                  className="size-5 transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
              <Link
                to="/contact"
                className="group flex min-h-16 items-center justify-between gap-10 border border-foreground/40 px-7 font-display text-lg font-bold uppercase tracking-wide text-foreground outline-hidden transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              >
                Contact Founder
                <Icon
                  name="right"
                  className="size-5 transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
