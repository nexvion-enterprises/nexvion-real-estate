import { Suspense } from "react";
import { SiteNav } from "@/components/site-nav";
import { PropertyList, type Property } from "@/components/property-list";
import { createClient } from "@/lib/supabase/server";

async function PropertyData() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("properties")
    .select("id,title,description,property_type,listing_type,price,city,location,bedrooms,bathrooms,area_sqft,property_images(file_path)")
    .eq("status", "approved")
    .order("created_at", { ascending: false });
  return <PropertyList items={(data ?? []) as Property[]} failed={!!error} />;
}

export default function PropertiesPage() {
  return (
    <main className="min-h-screen">
      <SiteNav />
      <Suspense fallback={<p className="p-10 text-center text-slate-600">Loading...</p>}>
        <PropertyData />
      </Suspense>
    </main>
  );
}
