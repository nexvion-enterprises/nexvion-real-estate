"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export type AdminProperty = {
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
  status: string | null;
  seller_id: string;
  property_images: { file_path: string }[] | null;
};

export type Seller = { full_name: string | null; phone: string | null };

const TABS = ["pending", "approved", "rejected", "all"] as const;

export function AdminList({
  items,
  sellers,
}: {
  items: AdminProperty[];
  sellers: Record<string, Seller>;
}) {
  const [list, setList] = useState(items);
  const [tab, setTab] = useState<(typeof TABS)[number]>("pending");
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const base = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/property-images/`;

  async function setStatus(id: string, status: string) {
    setBusy(id);
    setError("");
    const supabase = createClient();
    const { data, error: err } = await supabase
      .from("properties")
      .update({ status })
      .eq("id", id)
      .select("id");
    if (err || !data || data.length === 0) {
      setError(err?.message ?? "Not updated (no permission?)");
    } else {
      setList((p) => p.map((x) => (x.id === id ? { ...x, status } : x)));
    }
    setBusy("");
  }

  const shown = list.filter((x) => tab === "all" || x.status === tab);
  const count = (t: string) => list.filter((x) => t === "all" || x.status === t).length;

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-full border px-4 py-1.5 text-sm font-semibold ${
              tab === t ? "border-[#f5b82e] bg-[#0b1530] text-[#f5b82e]" : "border-slate-300 bg-white"
            }`}
          >
            {t} ({count(t)})
          </button>
        ))}
      </div>
      {error && <p className="mb-3 rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      {shown.length === 0 && <p className="text-slate-600">Nothing here.</p>}
      <div className="grid gap-4">
        {shown.map((p) => {
          const s = sellers[p.seller_id];
          return (
            <div key={p.id} className="rounded-xl border bg-white p-4 shadow-sm">
              {p.property_images && p.property_images.length > 0 && (
                <div className="mb-3 flex gap-2 overflow-x-auto">
                  {p.property_images.map((im) => (
                    <img key={im.file_path} src={base + im.file_path} alt="" className="h-32 w-auto rounded-md object-cover" />
                  ))}
                </div>
              )}
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="rounded-full bg-[#0b1530] px-3 py-1 text-white">{p.property_type}</span>
                <span className="rounded-full bg-[#f5b82e] px-3 py-1 text-[#0b1530]">{p.listing_type}</span>
                <span className="rounded-full bg-slate-200 px-3 py-1">{p.status}</span>
              </div>
              <h2 className="mt-2 text-lg font-bold text-[#0b1530]">{p.title}</h2>
              <p className="text-sm text-slate-600">{[p.location, p.city].filter(Boolean).join(", ")}</p>
              <p className="mt-1 text-sm">
                {p.bedrooms ?? "-"} bed, {p.bathrooms ?? "-"} bath, {p.area_sqft ?? "-"} sq.ft
              </p>
              <p className="mt-1 text-lg font-extrabold text-[#0b1530]">₹ {Number(p.price).toLocaleString("en-IN")}</p>
              {p.description && <p className="mt-1 text-sm text-slate-700">{p.description}</p>}
              <p className="mt-2 text-sm">
                Seller: {s?.full_name ?? "?"}{" "}
                {s?.phone && (
                  <a href={`tel:${s.phone}`} className="font-semibold underline">
                    {s.phone}
                  </a>
                )}
              </p>
              <div className="mt-3 flex gap-2">
                <button
                  disabled={busy === p.id || p.status === "approved"}
                  onClick={() => setStatus(p.id, "approved")}
                  className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-bold text-white disabled:opacity-40"
                >
                  Approve
                </button>
                <button
                  disabled={busy === p.id || p.status === "rejected"}
                  onClick={() => setStatus(p.id, "rejected")}
                  className="rounded-md bg-red-600 px-4 py-2 text-sm font-bold text-white disabled:opacity-40"
                >
                  Reject
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}