export type IconName =
  | "api"
  | "docs"
  | "community"
  | "contact"
  | "software"
  | "ai"
  | "infra"
  | "web"
  | "automation"
  | "minecraft"
  | "whatsapp"
  | "discord"
  | "facebook"
  | "out"
  | "right";

// One system: 24-unit box, 1.5 stroke, square caps and mitred joins, drawn from plans, sections and frames.
const paths: Record<IconName, string[]> = {
  api: ["M8 5 3 12l5 7", "M16 5l5 7-5 7", "M12 8v8"],
  docs: ["M5 3h14v18H5z", "M9 8h6", "M9 12h6", "M9 16h3"],
  community: [
    "M12 2.5 15 6l-3 3.5L9 6z",
    "M5 14l3 3.5L5 21l-3-3.5z",
    "M19 14l3 3.5-3 3.5-3-3.5z",
    "M10.5 8 6.5 15",
    "M13.5 8l4 7",
    "M8 17.5h8",
  ],
  contact: ["M4 4h16v12h-9l-4 4v-4H4z", "M8 9h8", "M8 12h5"],
  out: ["M7 17 17 7", "M9 7h8v8"],
  right: ["M4 12h15", "M13 6l6 6-6 6"],
  software: ["M12 3 21 7.5 12 12 3 7.5z", "M3 12l9 4.5L21 12", "M3 16.5 12 21l9-4.5"],
  ai: [
    "M12 2.5 20.2 7.25v9.5L12 21.5 3.8 16.75v-9.5z",
    "M12 9.5v-7",
    "M14.2 13.2l6-3.4",
    "M9.8 13.2l-6-3.4",
  ],
  infra: ["M4 3.5h16v5H4z", "M4 9.5h16v5H4z", "M4 15.5h16v5H4z", "M7 6h2", "M7 12h2", "M7 18h2"],
  web: ["M3 4h18v16H3z", "M3 8.5h18", "M9 8.5V20", "M12.5 12.5h5", "M12.5 16h3"],
  automation: ["M4 9h13", "M14 5.5 17.5 9 14 12.5", "M20 15H7", "M10 11.5 6.5 15l3.5 3.5"],
  // A block seen from its corner, its top face cut into four.
  minecraft: [
    "M12 2.5 20.5 7v10L12 21.5 3.5 17V7z",
    "M3.5 7 12 11.5 20.5 7",
    "M12 11.5v10",
    "M7.75 4.75l8.5 4.5",
    "M16.25 4.75l-8.5 4.5",
    "M7.75 9.25v10",
    "M16.25 9.25v10",
  ],
  whatsapp: [
    "M12 3a9 9 0 0 0-7.6 13.8L3 21l4.4-1.3A9 9 0 1 0 12 3z",
    "M9 8.2c-.2 3.6 3.2 7 6.8 6.8l.9-2-2-1-1 1c-1.1-.5-2.2-1.6-2.7-2.7l1-1-1-2z",
  ],
  discord: [
    "M8.5 5.5 5.5 6.5C3.6 9.6 2.8 13.2 3.2 17l4.3 2 1.2-2.2",
    "M15.5 5.5l3 1c1.9 3.1 2.7 6.7 2.3 10.5l-4.3 2-1.2-2.2",
    "M8.5 5.5c2.3-.6 4.7-.6 7 0",
    "M7.5 16.2c2.9 1.1 6.1 1.1 9 0",
    "M9.2 10.8v2.4",
    "M14.8 10.8v2.4",
  ],
  facebook: ["M3.5 3.5h17v17h-17z", "M13.5 20.5V10c0-1.6 1-2.6 2.6-2.6h1.4", "M10.5 12.5h6"],
};

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className ?? "size-6"}
    >
      {paths[name].map((d) => (
        <path key={d} d={d} vectorEffect="non-scaling-stroke" />
      ))}
      {name === "ai" ? <circle cx={12} cy={12} r={2.5} vectorEffect="non-scaling-stroke" /> : null}
    </svg>
  );
}
