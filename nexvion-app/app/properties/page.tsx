import { Suspense } from "react";
import { SiteNav } from "@/components/site-nav";
import { PropertyList, type Property } from "@/components/property-list";
import { createClient } from "@/lib/supabase/server";

const TYPE_MAP: Record<string, string[]> = {
  flat: ["flat"],
  home: ["house", "villa"],
  plot: ["plot"],
  commercial: ["commercial"],
};

async function PropertyData({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  const types = type ? TYPE_MAP[type] : undefined;
  const supabase = await createClient();
  let q = supabase
    .from("properties")
    .select(
      "id,title,description,property_type,listing_type,price,city,location,bedrooms,bathrooms,area_sqft,video_url,property_images(file_path)"
    )
    .eq("status", "approved");
  if (types) q = q.in("property_type", types);
  const { data, error } = await q.order("created_at", { ascending: false });
  return <PropertyList items={(data ?? []) as Property[]} failed={!!error} active={type ?? "all"} />;
}

export default function PropertiesPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  return (
    <main className="min-h-screen">
      <SiteNav />
      <Suspense fallback={<p className="p-10 text-center text-slate-600">Loading...</p>}>
        <PropertyData searchParams={searchParams} />
      </Suspense>
    </main>
  );
}