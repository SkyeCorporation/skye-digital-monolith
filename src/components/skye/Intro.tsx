/**
 * The opening curtain: the mark inside two turning orbits, then the page. CSS only, so it never
 * waits on script, never takes a click, and is skipped under reduced motion.
 */
export function Intro() {
  return (
    <div aria-hidden="true" className="intro">
      <div className="relative size-44">
        <span className="orbit absolute -inset-4 rounded-full" />
        <span className="orbit orbit-back absolute -inset-9 rounded-full opacity-60" />
        <img src="/images/logo.png" alt="" width={720} height={720} className="size-full" />
      </div>
    </div>
  );
}
