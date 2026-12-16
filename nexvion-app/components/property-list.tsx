"use client";
import { useT } from "@/components/language-provider";

export type Property = {
  id: string;
  title: string | null;
  description: string | null;
  property_type: string | null;
  listing_type: string | null;
  price: number | null;
  city: string | null;
  location: string | null;
  bedrooms: number | null;
  bathrooms: number | null;
  area_sqft: number | null;
  property_images?: { file_path: string }[] | null;
  video_url?: string | null;
};

const FILTERS = [
  ["all", "All", "सर्व"],
  ["flat", "Flats", "फ्लॅट"],
  ["home", "Homes & Villas", "घर / व्हिला"],
  ["plot", "Plots & Land", "प्लॉट / जमीन"],
  ["commercial", "Shops", "दुकान"],
] as const;

const L = {
  en: {
    title: "Available properties",
    empty: "New properties are being added. Tell us your requirement on WhatsApp.",
    error: "Could not load properties. Please try again.",
    ask: "Ask for price",
    bed: "Bed",
    bath: "Bath",
    sqft: "sq.ft",
    enquire: "Enquire on WhatsApp",
    msg: "Hi Nexvion, I am interested in",
  },
  mr: {
    title: "उपलब्ध प्रॉपर्टी",
    empty: "नवीन प्रॉपर्टी लवकरच जोडल्या जात आहेत. तुमची गरज WhatsApp वर सांगा.",
    error: "प्रॉपर्टी लोड होऊ शकल्या नाहीत. पुन्हा प्रयत्न करा.",
    ask: "किंमत विचारा",
    bed: "बेड",
    bath: "बाथ",
    sqft: "चौ.फूट",
    enquire: "WhatsApp वर चौकशी करा",
    msg: "नमस्कार Nexvion, मला या प्रॉपर्टीबद्दल माहिती हवी आहे",
  },
};

export function PropertyList({
  items,
  failed,
  active,
}: {
  items: Property[];
  failed: boolean;
  active: string;
}) {
  const { lang } = useT();
  const l = L[lang];
  return (
    <section className="mx-auto max-w-5xl px-5 py-10">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-[#0b1530]">{l.title}</h1>
        <a
          href="/properties/new"
          className="rounded-lg bg-[#0b1530] px-4 py-2 text-sm font-bold text-[#f5b82e]"
        >
          + {lang === "mr" ? "प्रॉपर्टी जोडा" : "Add property"}
        </a>
      </div>
      <div className="mb-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <a
            key={f[0]}
            href={f[0] === "all" ? "/properties" : "/properties?type=" + f[0]}
            className={`rounded-full border px-4 py-1.5 text-sm font-semibold ${
              active === f[0]
                ? "border-[#f5b82e] bg-[#0b1530] text-[#f5b82e]"
                : "border-slate-300 bg-white"
            }`}
          >
            {lang === "mr" ? f[2] : f[1]}
          </a>
        ))}
      </div>
      {failed && <p className="text-red-600">{l.error}</p>}
      {!failed && items.length === 0 && (
        <div className="rounded-xl border-2 border-[#f5b82e]/60 bg-white p-8 text-center">
          <p className="text-slate-700">{l.empty}</p>
          <a
            href="https://wa.me/919321880004"
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-block rounded-lg bg-[#f5b82e] px-6 py-3 font-bold text-[#0b1530]"
          >
            WhatsApp 9321880004
          </a>
        </div>
      )}
      <div className="grid gap-5 md:grid-cols-2">
        {items.map((p) => {
          const wa =
            "https://wa.me/919321880004?text=" +
            encodeURIComponent(`${l.msg}: ${p.title ?? ""} (ID ${p.id.slice(0, 8)})`);
          return (
            <div key={p.id} className="rounded-xl border bg-white p-5 shadow-sm">
              {p.property_images?.[0] ? (                <img
                  src={`${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/property-images/${p.property_images[0].file_path}`}
                  alt={p.title ?? ""}
                  className="mb-3 h-48 w-full rounded-lg object-cover"
                />
              ) : null}
              <div className="flex flex-wrap gap-2 text-xs font-semibold">
                {p.property_type && (
                  <span className="rounded-full bg-[#0b1530] px-3 py-1 text-white">{p.property_type}</span>
                )}
                {p.listing_type && (
                  <span className="rounded-full bg-[#f5b82e] px-3 py-1 text-[#0b1530]">{p.listing_type}</span>
                )}
              </div>
              <h2 className="mt-3 text-lg font-bold text-[#0b1530]">{p.title}</h2>
              <p className="text-sm text-slate-600">{[p.location, p.city].filter(Boolean).join(", ")}</p>
              <p className="mt-2 text-sm text-slate-700">
                {p.bedrooms != null && `${p.bedrooms} ${l.bed}  `}
                {p.bathrooms != null && `${p.bathrooms} ${l.bath}  `}
                {p.area_sqft != null && `${p.area_sqft} ${l.sqft}`}
              </p>
              <p className="mt-3 text-xl font-extrabold text-[#0b1530]">
                {p.price != null && Number(p.price) > 0 ? `₹ ${Number(p.price).toLocaleString("en-IN")}` : l.ask}
              </p>
              {p.video_url && p.video_url.startsWith("http") && (<a href={p.video_url} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-bold text-[#0b1530] underline">▶ व्हिडिओ पहा · Watch video</a>)}
              <a
                href={wa}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block rounded-lg bg-[#f5b82e] px-5 py-2 font-bold text-[#0b1530]"
              >
                {l.enquire}
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}
