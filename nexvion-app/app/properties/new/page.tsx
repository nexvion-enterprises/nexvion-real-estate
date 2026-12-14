import { Suspense } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { SiteNav } from "@/components/site-nav";
import { AddPropertyForm } from "@/components/add-property-form";

async function Gate() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;
  if (!userId) redirect("/auth/login");
  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", userId)
    .maybeSingle();
  const role = profile?.role ?? "buyer";
  if (!["owner", "agent", "builder", "admin"].includes(role)) {
    return (
      <div className="rounded-lg border border-amber-300 bg-amber-50 p-5 text-sm">
        <p>प्रॉपर्टी टाकण्यासाठी Owner, Agent किंवा Builder खाते हवे. WhatsApp वर संपर्क करा.</p>
        <p className="mt-1">Only Owner, Agent or Builder accounts can list properties. Message us on WhatsApp.</p>
        <a href="https://wa.me/919321880004" className="mt-3 inline-block font-semibold underline">WhatsApp 9321880004</a>
      </div>
    );
  }
  return <AddPropertyForm userId={userId} />;
}

export default function Page() {
  return (
    <>
      <SiteNav />
      <main className="mx-auto max-w-2xl px-5 py-8">
        <h1 className="mb-5 text-2xl font-extrabold text-[#0b1530]">Add property | प्रॉपर्टी जोडा</h1>
        <Suspense fallback={<p>Loading...</p>}>
          <Gate />
        </Suspense>
      </main>
    </>
  );
}