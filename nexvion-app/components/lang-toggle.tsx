"use client";
import { useT } from "@/components/language-provider";

export function LangToggle() {
  const { lang, setLang, t } = useT();
  return (
    <button
      onClick={() => setLang(lang === "mr" ? "en" : "mr")}
      className="rounded-full border border-[#f5b82e] px-3 py-1 text-sm font-semibold text-[#f5b82e] hover:bg-[#f5b82e] hover:text-[#0b1530]"
    >
      {t.toggle}
    </button>
  );
}
