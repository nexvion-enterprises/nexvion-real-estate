"use client";
import { useT } from "@/components/language-provider";
import { HeroPhoto } from "@/components/hero-photo";

const WA = "https://wa.me/919321880004";

export function HomeContent() {
  const { t } = useT();
  const icons = ["🏢", "🏡", "🌿", "🏪"];
  const links = ["/properties?type=flat", "/properties?type=home", "/properties?type=plot", "/properties?type=commercial"];
  return (
    <div className="w-full">
      <section className="relative isolate overflow-hidden bg-[#0b1530] px-5 pb-44 pt-16 text-center text-white md:pb-56"><HeroPhoto />
        <span className="inline-block rounded-full bg-[#f5b82e] px-4 py-1 text-sm font-bold text-[#0b1530]">
          {t.heroBadge}
        </span>
        <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold leading-tight md:text-5xl">
          {t.heroTitle}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">{t.heroSub}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={WA} target="_blank" rel="noreferrer"
             className="rounded-lg bg-[#f5b82e] px-6 py-3 font-bold text-[#0b1530]">
            {t.whatsapp}
          </a>
          <a href="tel:+919321880004"
             className="rounded-lg border border-white/40 px-6 py-3 font-semibold">
            {t.call}
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-14">
        <h2 className="mb-8 text-center text-2xl font-bold text-[#0b1530]">{t.catTitle}</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {t.cats.map((c, i) => (
            <a key={i} href={links[i]} className="block rounded-xl border-2 border-[#f5b82e]/60 bg-white p-5 text-center shadow-sm transition hover:shadow-md">
              <div className="text-4xl">{icons[i]}</div>
              <div className="mt-3 text-lg font-bold text-[#0b1530]">{c.t}</div>
              <div className="mt-1 text-sm text-slate-600">{c.d}</div>
            </a>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-slate-600">{t.prices}</p>
      </section>

      <section className="bg-slate-100 px-5 py-12 text-center">
        <h2 className="text-2xl font-bold text-[#0b1530]">{t.railTitle}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-slate-700">{t.railBody}</p>
      </section>

      <section className="bg-[#0b1530] px-5 py-14 text-center text-white">
        <div className="text-sm tracking-widest text-slate-300">{t.loanTop}</div>
        <div className="text-7xl font-black text-[#f5b82e] md:text-8xl">90%</div>
        <div className="text-2xl font-bold">{t.loanTitle}</div>
        <ul className="mx-auto mt-5 max-w-md space-y-2 text-left">
          {t.loanPoints.map((p, i) => (
            <li key={i} className="rounded-lg bg-white/10 px-4 py-2">✔ {p}</li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-slate-300">{t.loanNote}</p>
      </section>

      <section className="px-5 py-14 text-center">
        <h2 className="mx-auto max-w-2xl text-2xl font-bold text-[#0b1530]">{t.ctaTitle}</h2>
        <p className="mt-2 text-slate-600">{t.ctaSub}</p>
        <a href={WA} target="_blank" rel="noreferrer"
           className="mt-6 inline-block rounded-lg bg-[#f5b82e] px-8 py-4 text-xl font-extrabold text-[#0b1530]">
          9321880004
        </a>
        <p className="mt-4 text-sm text-slate-600">Instagram: @nexvion.properties</p>
      </section>
    </div>
  );
}
