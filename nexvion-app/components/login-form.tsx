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
    title: "Login to Nexvion",
    desc: "Enter your email and password",
    email: "Email",
    pass: "Password",
    forgot: "Forgot your password?",
    loggingIn: "Logging in...",
    login: "Login",
    noAccount: "Don't have an account?",
    signup: "Sign up",
    invalid: "Wrong email or password",
    unconfirmed: "Please confirm your email first",
  },
  mr: {
    title: "Nexvion मध्ये लॉगिन करा",
    desc: "तुमचा ईमेल आणि पासवर्ड टाका",
    email: "ईमेल",
    pass: "पासवर्ड",
    forgot: "पासवर्ड विसरलात?",
    loggingIn: "लॉगिन होत आहे...",
    login: "लॉगिन",
    noAccount: "खातं नाही?",
    signup: "साइन अप",
    invalid: "ईमेल किंवा पासवर्ड चुकीचा आहे",
    unconfirmed: "आधी तुमचा ईमेल कन्फर्म करा",
  },
};

export function LoginForm({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  const { lang } = useT();
  const t = T[lang];
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const supabase = createClient();
    setIsLoading(true);
    setError(null);

    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      window.location.href = "/properties";
    } catch (error: unknown) {
      const m = error instanceof Error ? error.message : "An error occurred";
      if (m.includes("Invalid login credentials")) setError(t.invalid);
      else if (m.includes("Email not confirmed")) setError(t.unconfirmed);
      else setError(m);
    } finally {
      setIsLoading(false);
    }
  };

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
          <form onSubmit={handleLogin}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">{t.email}</Label>
                <Input id="email" type="email" placeholder="m@example.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">{t.pass}</Label>
                  <Link href="/auth/forgot-password" className="ml-auto inline-block text-sm underline-offset-4 hover:underline">
                    {t.forgot}
                  </Link>
                </div>
                <Input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
              {error && <p className="text-sm text-red-500">{error}</p>}
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? t.loggingIn : t.login}
              </Button>
            </div>
            <div className="mt-4 text-center text-sm">
              {t.noAccount}{" "}
              <Link href="/auth/sign-up" className="underline underline-offset-4">
                {t.signup}
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
