export function HeroPhoto() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[#0b1530]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/hero-sunset.jpg"
        alt=""
        className="h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b1530]/70 via-[#0b1530]/50 to-[#0b1530]" />
    </div>
  );
}