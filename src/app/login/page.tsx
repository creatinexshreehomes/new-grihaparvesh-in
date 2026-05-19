"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [tab, setTab] = useState<"signup" | "login">("login");
  const [data, setData] = useState({ name: "", email: "", password: "", phone: "", role: "buyer" });
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (tab === "signup") {
        const { error } = await supabase.auth.signUp({
          email: data.email,
          password: data.password,
          options: {
            emailRedirectTo: `${window.location.origin}/dashboard`,
            data: { name: data.name, phone: data.phone, role: data.role },
          },
        });
        if (error) throw error;
        toast.success("Account created! Check your email to confirm, then log in.");
        setTab("login");
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: data.email,
          password: data.password,
        });
        if (error) throw error;
        toast.success("Welcome back!");
        router.push("/dashboard");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-paper flex flex-col">
      <Header />
      <div className="flex-1 grid place-items-center px-4 py-12">
        <div className="w-full max-w-md bg-card border rounded-2xl p-8 shadow-elegant">
          <div className="text-center mb-6">
            <div className="size-12 rounded-xl bg-saffron grid place-items-center text-white font-bold text-xl mx-auto">
              ब
            </div>
            <h1 className="text-2xl font-bold text-navy mt-3">
              {tab === "login" ? "Welcome back" : "Create your account"}
            </h1>
            <p className="text-sm font-hindi text-saffron mt-1">
              {tab === "login" ? "स्वागत है" : "नया खाता बनाएं"}
            </p>
          </div>

          <div className="grid grid-cols-2 bg-muted rounded-lg p-1 mb-6">
            <button
              onClick={() => setTab("login")}
              className={`py-2 rounded-md text-sm font-semibold ${tab === "login" ? "bg-card shadow-sm" : ""}`}
            >
              Login
            </button>
            <button
              onClick={() => setTab("signup")}
              className={`py-2 rounded-md text-sm font-semibold ${tab === "signup" ? "bg-card shadow-sm" : ""}`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={submit} className="space-y-4">
            {tab === "signup" && (
              <>
                <div>
                  <Label>Full Name</Label>
                  <Input
                    className="mt-1.5"
                    required
                    value={data.name}
                    onChange={(e) => setData({ ...data, name: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Phone</Label>
                  <Input
                    className="mt-1.5"
                    placeholder="+91"
                    value={data.phone}
                    onChange={(e) => setData({ ...data, phone: e.target.value })}
                  />
                </div>
                <div>
                  <Label>I am a</Label>
                  <select
                    value={data.role}
                    onChange={(e) => setData({ ...data, role: e.target.value })}
                    className="w-full mt-1.5 px-3 py-2 rounded-md border bg-background"
                  >
                    <option value="buyer">Buyer</option>
                    <option value="seller">Seller / Owner</option>
                    <option value="agent">Agent</option>
                    <option value="builder">Builder</option>
                  </select>
                </div>
              </>
            )}
            <div>
              <Label>Email</Label>
              <Input
                type="email"
                className="mt-1.5"
                required
                value={data.email}
                onChange={(e) => setData({ ...data, email: e.target.value })}
              />
            </div>
            <div>
              <Label>Password</Label>
              <Input
                type="password"
                className="mt-1.5"
                required
                minLength={6}
                value={data.password}
                onChange={(e) => setData({ ...data, password: e.target.value })}
              />
            </div>
            <Button
              type="submit"
              disabled={busy}
              className="w-full bg-saffron hover:bg-saffron-dark text-white h-11"
            >
              {busy ? "Please wait…" : tab === "login" ? "Login" : "Create Account"}
            </Button>
          </form>

          <p className="text-center text-xs text-muted-foreground mt-6">
            By continuing you agree to our{" "}
            <Link href="/" className="text-saffron">
              Terms
            </Link>{" "}
            &{" "}
            <Link href="/" className="text-saffron">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
