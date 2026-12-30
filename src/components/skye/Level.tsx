/** A floor plate: the level's number, a rule, and what is on it. */
export function Level({ n, title }: { n: string; title: string }) {
  return (
    <p className="plate flex items-center gap-4 text-muted-foreground">
      <span className="text-signal">{n}</span>
      <span className="h-px flex-1 bg-linear-to-r from-primary/70 via-foreground/15 to-transparent" />
      {title}
    </p>
  );
}
