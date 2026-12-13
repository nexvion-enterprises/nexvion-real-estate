"use client";

import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LangToggle } from "@/components/lang-toggle";
import { useT } from "@/components/language-provider";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const T = {
  en: {
    title: "Create your Nexvion account",
    desc: "Buy, sell or list property with Nexvion",
    name: "Full name",
    phone: "Mobile number",
    iam: "I am a",
    roles: { buyer: "Buyer", owner: "Owner", agent: "Agent", builder: "Builder" },
    verify: "Agent and Builder accounts are verified by Nexvion before you can list properties.",
    email: "Email",
    pass: "Password",
    repeat: "Repeat password",
    mismatch: "Passwords do not match",
    short: "Password must be at least 6 characters",
    creating: "Creating account...",
    signup: "Sign up",
    have: "Already have an account?",
    login: "Login",
  },
  mr: {
    title: "तुमचं Nexvion खातं तयार करा",
    desc: "Nexvion सोबत प्रॉपर्टी घ्या, विका किंवा लिस्ट करा",
    name: "पूर्ण नाव",
    phone: "मोबाईल नंबर",
    iam: "मी आहे",
    roles: { buyer: "खरेदीदार", owner: "मालक", agent: "एजंट", builder: "बिल्डर" },
    verify: "एजंट आणि बिल्डर खात्यांची Nexvion कडून पडताळणी होते, त्यानंतरच प्रॉपर्टी लिस्ट करता येते.",
    email: "ईमेल",
    pass: "पासवर्ड",
    repeat: "पासवर्ड पुन्हा टाका",
    mismatch: "पासवर्ड जुळत नाहीत",
    short: "पासवर्ड किमान 6 अक्षरांचा हवा",
    creating: "खातं तयार होत आहे...",
    signup: "साइन अप",
    have: "आधीच खातं आहे?",
    login: "लॉगिन",
  },
};

type RoleKey = "buyer" | "owner" | "agent" | "builder";

export function SignUpForm({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  const { lang } = useT();
  const t = T[lang];
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState<RoleKey>("buyer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSignUp = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const supabase = createClient();
    setIsLoading(true);
    setError(null);

    if (password !== repeatPassword) {
      setError(t.mismatch);
      setIsLoading(false);
      return;
    }
    if (password.length < 6) {
      setError(t.short);
      setIsLoading(false);
      return;
    }

    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/protected`,
          data: { full_name: fullName.trim(), phone: phone.trim(), role },
        },
      });
      if (error) throw error;
      router.push("/auth/sign-up-success");
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const roleKeys: RoleKey[] = ["buyer", "owner", "agent", "builder"];

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <div className="flex items-center justify-between">
        <Link href="/" className="font-extrabold tracking-wide text-[#0b1530]">
          NEXVION
        </Link>
        <div className="rounded-full bg-[#0b1530] p-0.5">
          <LangToggle />
        </div>
      </div>
      <Card className="border-2 border-[#f5b82e]/60">
        <CardHeader>
          <CardTitle className="text-2xl text-[#0b1530]">{t.title}</CardTitle>
          <CardDescription>{t.desc}</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSignUp}>
            <div className="flex flex-col gap-5">
              <div className="grid gap-2">
                <Label htmlFor="full-name">{t.name}</Label>
                <Input id="full-name" required value={fullName} onChange={(e) => setFullName(e.target.value)} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="phone">{t.phone}</Label>
                <Input id="phone" type="tel" inputMode="numeric" required value={phone} onChange={(e) => setPhone(e.target.value)} />
              </div>
              <div className="grid gap-2">
                <Label>{t.iam}</Label>
                <div className="grid grid-cols-2 gap-2">
                  {roleKeys.map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setRole(k)}
                      className={cn(
                        "rounded-lg border-2 px-3 py-2 text-sm font-semibold",
                        role === k
                          ? "border-[#f5b82e] bg-[#0b1530] text-white"
                          : "border-slate-200 bg-white text-slate-700",
                      )}
                    >
                      {t.roles[k]}
                    </button>
                  ))}
                </div>
                {(role === "agent" || role === "builder") && (
                  <p className="text-xs text-slate-600">{t.verify}</p>
                )}
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">{t.email}</Label>
                <Input id="email" type="email" placeholder="m@example.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">{t.pass}</Label>
                <Input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="repeat-password">{t.repeat}</Label>
                <Input id="repeat-password" type="password" required value={repeatPassword} onChange={(e) => setRepeatPassword(e.target.value)} />
              </div>
              {error && <p className="text-sm text-red-500">{error}</p>}
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? t.creating : t.signup}
              </Button>
            </div>
            <div className="mt-4 text-center text-sm">
              {t.have}{" "}
              <Link href="/auth/login" className="underline underline-offset-4">
                {t.login}
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
