// Everything the screen says, in one place. Nothing here is invented: where a fact is not known, it is marked pending.
export const links = {
  api: "https://api.skyecorporation.my.id",
  docs: "https://api.skyecorporation.my.id/docs",
  community: "https://chat.whatsapp.com/L70PXRjjv7rJOhUWlkqo8O",
  contact: "https://wa.me/6285243751428",
} as const;

export type LinkKey = keyof typeof links;

export const destinations: { key: LinkKey; label: string; hint: string }[] = [
  { key: "api", label: "API", hint: "Opens api.skyecorporation.my.id" },
  { key: "docs", label: "Docs", hint: "Opens the documentation" },
  { key: "community", label: "Community", hint: "Opens the WhatsApp community invitation" },
  { key: "contact", label: "Contact", hint: "Opens a WhatsApp chat with the founder" },
];

export type DisciplineKey = "software" | "ai" | "infra" | "web" | "automation" | "cloud";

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
  {
    key: "cloud",
    name: "Cloud Systems",
    line: "Workloads arranged in tiers that scale with demand.",
  },
];

export const projects: { name: string; detail: string | null }[] = [
  { name: "Lucia AI", detail: null },
  { name: "SupanigaBot", detail: null },
  { name: "Haniel AI", detail: null },
  {
    name: "Skye Corporation Web Platform",
    detail: "The corporation's own platform at skyecorporation.my.id.",
  },
];

export const principles: { name: string; line: string }[] = [
  { name: "Precision", line: "Every part measured before it is placed." },
  { name: "Innovation", line: "New ground, taken deliberately." },
  { name: "Reliability", line: "What is built is expected to hold." },
  { name: "Continuous development", line: "Nothing is finished; it is maintained and improved." },
  { name: "Engineering-driven thinking", line: "Decisions follow from how things actually work." },
];
