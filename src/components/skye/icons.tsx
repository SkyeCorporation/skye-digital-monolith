import type { DisciplineKey, LinkKey } from "@/lib/content";

export type IconName = LinkKey | DisciplineKey | "out" | "up";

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
  up: ["M12 20V5", "M6 11l6-6 6 6"],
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
  cloud: ["M2.5 20h19", "M5 20v-6h4.5V8.5h5V4h4.5v16", "M9.5 14h5", "M14.5 8.5h4.5"],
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
