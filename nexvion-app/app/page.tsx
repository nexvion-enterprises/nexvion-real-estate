import { SiteNav } from "@/components/site-nav";
import { HomeContent } from "@/components/home-content";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center">
      <SiteNav />
      <HomeContent />
      <footer className="w-full border-t py-8 text-center text-xs text-slate-600">
        © Nexvion Enterprises Pvt. Ltd. | WhatsApp / Call: 9321880004
      </footer>
    </main>
  );
}
