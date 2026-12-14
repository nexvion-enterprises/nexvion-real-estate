import { Suspense } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { SiteNav } from "@/components/site-nav";
import { AdminList, type AdminProperty, type Seller } from "@/components/admin-list";

async function Gate() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;
  if (!userId) redirect("/auth/login");
  const { data: me } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", userId)
    .maybeSingle();
  if (me?.role !== "admin") {
    return <p className="rounded-lg border border-amber-300 bg-amber-50 p-5 text-sm">Admin only.</p>;
  }
  const { data: props, error } = await supabase
    .from("properties")
    .select(
      "id,title,description,property_type,listing_type,price,city,location,bedrooms,bathrooms,area_sqft,status,seller_id,property_images(file_path)"
    )
    .order("created_at", { ascending: false });
  if (error) return <p className="text-red-600">{error.message}</p>;
  const items = (props ?? []) as AdminProperty[];
  const ids = Array.from(new Set(items.map((p) => p.seller_id)));
  const sellers: Record<string, Seller> = {};
  if (ids.length > 0) {
    const { data: profs } = await supabase
      .from("profiles")
      .select("id,full_name,phone")
      .in("id", ids);
    for (const pr of profs ?? []) {
      sellers[pr.id] = { full_name: pr.full_name, phone: pr.phone };
    }
  }
  return <AdminList items={items} sellers={sellers} />;
}

export default function Page() {
  return (
    <>
      <SiteNav />
      <main className="mx-auto max-w-3xl px-5 py-8">
        <h1 className="mb-5 text-2xl font-extrabold text-[#0b1530]">Admin | Nexvion</h1>
        <Suspense fallback={<p>Loading...</p>}>
          <Gate />
        </Suspense>
      </main>
    </>
  );
}