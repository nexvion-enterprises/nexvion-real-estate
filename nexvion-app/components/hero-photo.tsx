const SLIDES = ["/hero-sunset.jpg", "/hero-meadow.jpg", "/hero-dusk.jpg"];

export function HeroPhoto() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[#0b1530]"
    >
      <style>{`
        @keyframes nxfade{0%{opacity:0}6%{opacity:1}33%{opacity:1}39%{opacity:0}100%{opacity:0}}
        .nx-slide{opacity:0;animation:nxfade 18s infinite}
        @media (prefers-reduced-motion:reduce){.nx-slide{animation:none}.nx-slide:nth-child(2){opacity:1}}
      `}</style>
      {SLIDES.map((src, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={src}
          src={src}
          alt=""
          className="nx-slide absolute inset-0 h-full w-full object-cover"
          style={{ animationDelay: `${i * 6}s` }}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b1530]/70 via-[#0b1530]/50 to-[#0b1530]" />
    </div>
  );
}