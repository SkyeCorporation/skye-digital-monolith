import { createFileRoute } from "@tanstack/react-router";

import aiCore from "@/assets/ai-core.webp.asset.json";
import { Icon, type IconName } from "@/components/skye/icons";
import { Level } from "@/components/skye/Level";
import { ScrollFx } from "@/components/skye/ScrollFx";
import { SiteFooter } from "@/components/skye/SiteFooter";
import { SiteNav } from "@/components/skye/SiteNav";
import { founder, links } from "@/lib/content";

const title = "Contact — Skye Corporation";
const description =
  "Reach Skye Corporation: message founder Luxion on WhatsApp, visit the Facebook Page or join the WhatsApp group.";

export const Route = createFileRoute("/contact")({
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
  component: Contact,
});

const ways: { icon: IconName; label: string; value: string; href: string; tone: string }[] = [
  {
    icon: "whatsapp",
    label: `WhatsApp — ${founder.name}`,
    value: founder.phone,
    href: links.founderWhatsapp,
    tone: "text-signal",
  },
  {
    icon: "facebook",
    label: "Facebook Page",
    value: "Skye Corporation on Facebook",
    href: links.facebookPage,
    tone: "text-electric-blue",
  },
  {
    icon: "community",
    label: "WhatsApp Group",
    value: "Join the community group",
    href: links.whatsappGroup,
    tone: "text-primary",
  },
];

function Contact() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <ScrollFx />
      <SiteNav />
      <main className="relative isolate overflow-hidden">
        <div className="grid-lines absolute inset-0 -z-10" />
        <div className="mx-auto grid max-w-[1600px] gap-12 px-5 pb-24 pt-40 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12 lg:pb-40 lg:pt-56">
          <div className="lg:col-span-7">
            <div className="fade-up">
              <Level n="T" title="Contact" />
            </div>
            <h1 className="mt-10 font-display text-[clamp(2.6rem,8.5vw,7.5rem)] font-bold uppercase leading-[0.9] tracking-[-0.04em]">
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="line-rise block">Talk to</span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="line-rise text-brand block" style={{ animationDelay: "140ms" }}>
                  the founder.
                </span>
              </span>
            </h1>
            <p
              className="fade-up mt-8 border-l border-signal pl-5 text-lg text-foreground/80"
              style={{ animationDelay: "500ms" }}
            >
              {founder.name}, {founder.role}
            </p>

            <ul className="mt-12 border-t border-border lg:mt-16">
              {ways.map((w, i) => (
                <li
                  key={w.label}
                  data-reveal
                  style={{ "--d": `${i * 100}ms` } as React.CSSProperties}
                  className="border-b border-border"
                >
                  <a
                    href={w.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group grid min-h-24 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-5 py-5 outline-hidden focus-visible:bg-card lg:gap-8"
                  >
                    <Icon name={w.icon} className={`size-9 shrink-0 lg:size-11 ${w.tone}`} />
                    <span className="min-w-0">
                      <span className="plate block text-muted-foreground">{w.label}</span>
                      <span className="mt-1 block font-display text-xl font-bold uppercase leading-tight tracking-tight transition-transform duration-500 ease-out group-hover:translate-x-2 sm:text-2xl lg:text-4xl">
                        {w.value}
                      </span>
                    </span>
                    <Icon
                      name="out"
                      className="size-5 shrink-0 text-muted-foreground transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-foreground"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div
            data-reveal="mask"
            data-parallax
            className="scan relative aspect-3/2 overflow-hidden border border-border lg:col-span-5 lg:aspect-auto lg:min-h-144"
          >
            <img
              src={aiCore.url}
              alt="A faceted lattice of light suspended in a dark chamber"
              loading="lazy"
              width={1400}
              height={933}
              className="par-y size-full object-cover"
            />
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
