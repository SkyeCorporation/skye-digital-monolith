// Everything the screen says, in one place. Nothing here is invented: where a link is not known yet, it is null.
export const links = {
  api: "https://api.skyecorporation.my.id",
  docs: "https://api.skyecorporation.my.id/docs",
  whatsappGroup: "https://chat.whatsapp.com/L70PXRjjv7rJOhUWlkqo8O",
  founderWhatsapp: "https://wa.me/6285243751428",
  facebookPage: "https://www.facebook.com/profile.php?id=61597838883547",
} as const;

export const founder = { name: "Luxion", role: "Founder & Developer", phone: "+62 852-4375-1428" };

/** The primary navigation: exactly four. API and Docs leave the site; Community and Contact are pages. */
export const destinations = [
  { key: "api", label: "API", href: links.api },
  { key: "docs", label: "Docs", href: links.docs },
  { key: "community", label: "Community", to: "/community" },
  { key: "contact", label: "Contact", to: "/contact" },
] as const;

export type DisciplineKey = "software" | "ai" | "infra" | "web" | "automation";

export const disciplines: { key: DisciplineKey; name: string; line: string }[] = [
  {
    key: "software",
    name: "Software Engineering",
    line: "Systems designed in layers, built to be read, tested and extended.",
  },
  {
    key: "ai",
    name: "Artificial Intelligence",
    line: "Intelligent systems that reason over language and data.",
  },
  {
    key: "infra",
    name: "Digital Infrastructure",
    line: "The foundations that keep services standing: servers, networks, storage.",
  },
  {
    key: "web",
    name: "Web Technologies",
    line: "Interfaces and platforms delivered through the open web.",
  },
  {
    key: "automation",
    name: "Automation & Integration",
    line: "Connecting systems so work moves between them on its own.",
  },
];

export type ChannelKey = "minecraft" | "whatsapp" | "discord" | "facebook";

/** Where the community meets. A null href means the address has not been published yet. */
export const channels: { key: ChannelKey; name: string; line: string; href: string | null }[] = [
  {
    key: "minecraft",
    name: "Minecraft Server",
    line: "Build together in a shared block world.",
    href: null,
  },
  {
    key: "whatsapp",
    name: "WhatsApp Group",
    line: "Day-to-day conversation and announcements.",
    href: links.whatsappGroup,
  },
  { key: "discord", name: "Discord", line: "Text and voice channels.", href: null },
  {
    key: "facebook",
    name: "Facebook Group",
    line: "Updates and discussion on Facebook.",
    href: null,
  },
];

export const principles: { name: string; line: string }[] = [
  { name: "Precision", line: "Every part measured before it is placed." },
  { name: "Innovation", line: "New ground, taken deliberately." },
  { name: "Reliability", line: "What is built is expected to hold." },
  { name: "Continuous development", line: "Nothing is finished; it is maintained and improved." },
  { name: "Engineering-driven thinking", line: "Decisions follow from how things actually work." },
];
