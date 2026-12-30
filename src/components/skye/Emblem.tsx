/** The mark as a centrepiece: orbits of brand light turning around it, a soft halo behind. */
export function Emblem() {
  return (
    <div data-reveal className="relative mx-auto aspect-square w-[min(72vw,26rem)]">
      <span aria-hidden="true" className="halo absolute inset-0 rounded-full" />
      <span aria-hidden="true" className="orbit absolute inset-[6%] rounded-full" />
      <span
        aria-hidden="true"
        className="orbit orbit-back absolute inset-0 rounded-full opacity-60"
      />
      <img
        src="/images/logo.svg"
        alt="Skye Corporation emblem"
        loading="lazy"
        width={720}
        height={720}
        className="absolute inset-[16%] size-[68%]"
      />
    </div>
  );
}
