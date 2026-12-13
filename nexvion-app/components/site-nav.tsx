import Link from "next/link";
import { Suspense } from "react";
import { AuthButton } from "@/components/auth-button";
import { EnvVarWarning } from "@/components/env-var-warning";
import { LangToggle } from "@/components/lang-toggle";
import { hasEnvVars } from "@/lib/utils";

export function SiteNav() {
  return (
    <nav className="w-full bg-[#0b1530] text-white">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 text-sm">
        <div className="flex items-center gap-5">
          <Link href="/" className="leading-tight">
            <div className="text-xl font-extrabold tracking-wide">NEXVION</div>
            <div className="text-[10px] text-slate-300">ENTERPRISES PVT. LTD. | REAL ESTATE</div>
          </Link>
          <Link href="/properties" className="font-semibold text-[#f5b82e]">
            Properties | प्रॉपर्टी
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <LangToggle />
          {!hasEnvVars ? (
            <EnvVarWarning />
          ) : (
            <Suspense>
              <AuthButton />
            </Suspense>
          )}
        </div>
      </div>
    </nav>
  );
}
