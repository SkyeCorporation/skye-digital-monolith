import { createFileRoute } from "@tanstack/react-router";

import network from "@/assets/signal-network.webp.asset.json";
import voxel from "@/assets/voxel-world.webp.asset.json";
import { Icon } from "@/components/skye/icons";
import { Level } from "@/components/skye/Level";
import { ScrollFx } from "@/components/skye/ScrollFx";
import { SiteFooter } from "@/components/skye/SiteFooter";
import { SiteNav } from "@/components/skye/SiteNav";
import minecraft from "@/data/minecraft.json";
import { channels } from "@/lib/content";

const title = "Community — Skye Corporation";
const description =
  "Join the Skye Corporation community on its Minecraft server, WhatsApp group, Discord or Facebook group.";

export const Route = createFileRoute("/community")({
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
  component: Community,
});

const tones = ["text-signal", "text-primary", "text-electric-blue", "text-lavender"] as const;
const card =
  "group relative isolate flex h-full min-h-64 flex-col justify-end overflow-hidden border border-border bg-card p-6 outline-hidden lg:p-9";

function Community() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <ScrollFx />
      <SiteNav />
      <main>
        <section className="relative isolate overflow-hidden border-b border-border">
          <img
            src={network.url}
            alt=""
            fetchPriority="high"
            width={1400}
            height={788}
            className="absolute inset-0 -z-20 size-full object-cover opacity-60"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/60 to-background/30" />
          <div className="mx-auto max-w-[1600px] px-5 pb-16 pt-40 sm:px-8 lg:px-12 lg:pb-24 lg:pt-56">
            <div className="fade-up">
              <Level n="C" title="Community" />
            </div>
            <h1 className="mt-10 font-display text-[clamp(2.6rem,9vw,8rem)] font-bold uppercase leading-[0.9] tracking-[-0.04em]">
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="line-rise block">Choose</span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="line-rise text-brand block" style={{ animationDelay: "140ms" }}>
                  your channel.
                </span>
              </span>
            </h1>
            <p
              className="fade-up mt-8 max-w-md border-l border-signal pl-5 text-lg leading-relaxed text-foreground/80"
              style={{ animationDelay: "500ms" }}
            >
              The Skye Corporation community meets in four places. Pick the one that suits you.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12 lg:py-28">
          <ul className="grid gap-4 lg:grid-cols-12">
            {channels.map((c, i) => {
              const tone = tones[i] ?? "";
              const body = (
                <>
                  {c.key === "minecraft" ? (
                    <>
                      <img
                        src={voxel.url}
                        alt=""
                        loading="lazy"
                        width={1400}
                        height={933}
                        className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                      />
                      <span className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/50 to-transparent" />
                    </>
                  ) : (
                    <span className="grid-lines absolute inset-0 -z-10" />
                  )}
                  <span className="bg-brand absolute inset-x-0 top-0 h-px origin-left scale-x-0 transition-transform duration-700 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100" />
                  <Icon name={c.key} className={`absolute right-6 top-6 size-14 lg:size-20 ${tone}`} />
                  <p className={`plate ${tone}`}>0{i + 1}</p>
                  <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-none tracking-tight lg:text-5xl">
                    {c.name}
                  </h2>
                  <p className="mt-3 max-w-sm text-base leading-relaxed text-foreground/75">
                    {c.line}
                  </p>
                  {c.href ? (
                    <p className="plate mt-6 flex items-center gap-3 text-foreground">
                      Join now
                      <Icon
                        name="out"
                        className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </p>
                  ) : c.key === "minecraft" ? (
                    <dl className="mt-6 grid max-w-xl gap-x-10 gap-y-4 border-t border-foreground/20 pt-5 sm:grid-cols-2">
                      <div>
                        <dt className="plate text-muted-foreground">Server IP</dt>
                        <dd className="mt-1 font-display text-lg font-medium">{minecraft.ip}</dd>
                      </div>
                      <div>
                        <dt className="plate text-muted-foreground">Info</dt>
                        <dd className="mt-1 font-display text-lg font-medium">{minecraft.info}</dd>
                      </div>
                    </dl>
                  ) : (
                    <p className="plate mt-6 self-start border border-foreground/25 px-3 py-1.5 text-foreground/70">
                      Link coming soon
                    </p>
                  )}
                </>
              );
              return (
                <li
                  key={c.key}
                  data-reveal
                  style={{ "--d": `${(i % 2) * 120}ms` } as React.CSSProperties}
                  className={i === 0 ? "lg:col-span-12 lg:min-h-112" : "lg:col-span-4"}
                >
                  {c.href ? (
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${card} focus-visible:ring-2 focus-visible:ring-ring`}
                    >
                      {body}
                    </a>
                  ) : (
                    <div className={`${card} ${i === 0 ? "lg:min-h-112" : ""}`}>{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
