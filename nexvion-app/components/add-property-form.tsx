"use client";

import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import { useT } from "@/components/language-provider";

const TYPES = [
  ["flat", "Flat", "फ्लॅट"],
  ["house", "House", "घर"],
  ["villa", "Villa", "व्हिला"],
  ["plot", "Plot / Land", "प्लॉट / जमीन"],
  ["commercial", "Shop / Commercial", "दुकान / व्यावसायिक"],
] as const;

const inp = "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm";

async function shrink(file: File): Promise<Blob> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const w = Math.round(bmp.width * scale);
  const h = Math.round(bmp.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  canvas.getContext("2d")!.drawImage(bmp, 0, 0, w, h);
  return await new Promise<Blob>((res, rej) =>
    canvas.toBlob((b) => (b ? res(b) : rej(new Error("photo error"))), "image/jpeg", 0.82)
  );
}

export function AddPropertyForm({ userId }: { userId: string }) {
  const { lang } = useT();
  const mr = lang === "mr";
  const [f, setF] = useState({
    title: "", listing_type: "sale", property_type: "flat", price: "",
    city: "Neral", location: "", bedrooms: "", bathrooms: "", area_sqft: "", description: "", video_url: "",
  });
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const set = (k: string, v: string) => setF((p) => ({ ...p, [k]: v }));

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    const price = Number(f.price);
    if (!f.title.trim() || !f.city.trim() || !f.location.trim()) {
      setError(mr ? "नाव, शहर आणि जागा भरा." : "Please fill title, city and location.");
      return;
    }
    if (!(price > 0)) {
      setError(mr ? "किंमत ० पेक्षा जास्त हवी." : "Price must be more than 0.");
      return;
    }
    setBusy(true);
    try {
      const supabase = createClient();
      const id = crypto.randomUUID();
      const r1 = await supabase.from("properties").insert({
        id,
        seller_id: userId,
        title: f.title.trim(),
        description: f.description.trim() || null, video_url: f.video_url.trim() || null,
        property_type: f.property_type,
        listing_type: f.listing_type,
        price,
        city: f.city.trim(),
        location: f.location.trim(),
        bedrooms: f.bedrooms ? Number(f.bedrooms) : null,
        bathrooms: f.bathrooms ? Number(f.bathrooms) : null,
        area_sqft: f.area_sqft ? Number(f.area_sqft) : null,
      });
      if (r1.error) throw new Error(r1.error.message);
      for (let i = 0; i < files.length; i++) {
        const blob = await shrink(files[i]);
        const path = `${userId}/${id}/${Date.now()}-${i}.jpg`;
        const up = await supabase.storage
          .from("property-images")
          .upload(path, blob, { contentType: "image/jpeg" });
        if (up.error) throw new Error(up.error.message);
        const ins = await supabase.from("property_images").insert({ property_id: id, file_path: path });
        if (ins.error) throw new Error(ins.error.message);
      }
      setDone(true);
    } catch (err) {
      setError((mr ? "सेव्ह झाले नाही: " : "Could not save: ") + (err instanceof Error ? err.message : "error"));
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-5 text-sm">
        <p className="font-semibold">
          {mr ? "प्रॉपर्टी पाठवली! Nexvion तपासून लवकरच साईटवर टाकेल." : "Property submitted! Nexvion will review it and publish it soon."}
        </p>
        <a href="/properties" className="mt-3 inline-block font-semibold text-[#0b1530] underline">
          {mr ? "प्रॉपर्टी पेजवर जा" : "Go to properties"}
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      <div className="flex gap-2">
        {(["sale", "rent"] as const).map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => set("listing_type", v)}
            className={`flex-1 rounded-md border px-3 py-2 text-sm font-semibold ${
              f.listing_type === v ? "border-[#f5b82e] bg-[#0b1530] text-[#f5b82e]" : "border-slate-300 bg-white"
            }`}
          >
            {v === "sale" ? (mr ? "विक्री" : "For sale") : mr ? "भाड्याने" : "For rent"}
          </button>
        ))}
      </div>
      <select className={inp} value={f.property_type} onChange={(e) => set("property_type", e.target.value)}>
        {TYPES.map((t) => (
          <option key={t[0]} value={t[0]}>{mr ? t[2] : t[1]}</option>
        ))}
      </select>
      <input className={inp} placeholder={mr ? "शीर्षक (उदा. 1 BHK फ्लॅट नेरळ)" : "Title (e.g. 1 BHK flat in Neral)"} value={f.title} onChange={(e) => set("title", e.target.value)} />
      <input className={inp} type="number" inputMode="numeric" placeholder={mr ? "किंमत (₹)" : "Price (₹)"} value={f.price} onChange={(e) => set("price", e.target.value)} />
      <div className="grid grid-cols-2 gap-2">
        <input className={inp} placeholder={mr ? "शहर" : "City"} value={f.city} onChange={(e) => set("city", e.target.value)} />
        <input className={inp} placeholder={mr ? "जागा / परिसर" : "Location / area"} value={f.location} onChange={(e) => set("location", e.target.value)} />
      </div>
      <div className="grid grid-cols-3 gap-2">
        <input className={inp} type="number" inputMode="numeric" placeholder={mr ? "बेडरूम" : "Beds"} value={f.bedrooms} onChange={(e) => set("bedrooms", e.target.value)} />
        <input className={inp} type="number" inputMode="numeric" placeholder={mr ? "बाथरूम" : "Baths"} value={f.bathrooms} onChange={(e) => set("bathrooms", e.target.value)} />
        <input className={inp} type="number" inputMode="numeric" placeholder={mr ? "चौ. फूट" : "Area sqft"} value={f.area_sqft} onChange={(e) => set("area_sqft", e.target.value)} />
      </div>
      <textarea className={inp} rows={4} placeholder={mr ? "माहिती (ऐच्छिक)" : "Description (optional)"} value={f.description} onChange={(e) => set("description", e.target.value)} />
      <input className={inp} placeholder={mr ? "व्हिडिओ लिंक (Instagram / YouTube, ऐच्छिक)" : "Video link (Instagram / YouTube, optional)"} value={f.video_url} onChange={(e) => set("video_url", e.target.value)} />
      <div>
        <label className="mb-1 block text-sm font-semibold">{mr ? "फोटो (जास्तीत जास्त ६)" : "Photos (up to 6)"}</label>
        <input type="file" accept="image/*" multiple onChange={(e) => setFiles(Array.from(e.target.files ?? []).slice(0, 6))} />
        {files.length > 0 && <p className="mt-1 text-xs text-slate-600">{files.length} {mr ? "फोटो निवडले" : "photo(s) selected"}</p>}
      </div>
      {error && <p className="rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <button disabled={busy} className="rounded-md bg-[#0b1530] px-4 py-3 text-sm font-bold text-[#f5b82e] disabled:opacity-60">
        {busy ? (mr ? "पाठवत आहे..." : "Submitting...") : mr ? "प्रॉपर्टी पाठवा" : "Submit property"}
      </button>
    </form>
  );
}
