import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Login — BiharGhar" }] }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<"signup" | "login">("login");
  const [mode, setMode] = useState<"email" | "phone">("email");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(`${tab === "login" ? "Logged in" : "Account created"} successfully!`);
    setTimeout(() => navigate({ to: "/dashboard" }), 800);
  };

  return (
    <div className="min-h-screen bg-paper flex flex-col">
      <Header />
      <div className="flex-1 grid place-items-center px-4 py-12">
        <div className="w-full max-w-md bg-card border rounded-2xl p-8 shadow-elegant">
          <div className="text-center mb-6">
            <div className="size-12 rounded-xl bg-saffron grid place-items-center text-white font-bold text-xl mx-auto">ब</div>
            <h1 className="text-2xl font-bold text-navy mt-3">{tab === "login" ? "Welcome back" : "Create your account"}</h1>
            <p className="text-sm font-hindi text-saffron mt-1">{tab === "login" ? "स्वागत है" : "नया खाता बनाएं"}</p>
          </div>

          <div className="grid grid-cols-2 bg-muted rounded-lg p-1 mb-6">
            <button onClick={() => setTab("login")} className={`py-2 rounded-md text-sm font-semibold ${tab === "login" ? "bg-card shadow-sm" : ""}`}>Login</button>
            <button onClick={() => setTab("signup")} className={`py-2 rounded-md text-sm font-semibold ${tab === "signup" ? "bg-card shadow-sm" : ""}`}>Sign Up</button>
          </div>

          <div className="grid grid-cols-2 gap-2 mb-4">
            <button onClick={() => setMode("email")} className={`py-2 rounded-lg border text-xs font-semibold ${mode === "email" ? "bg-saffron text-white border-saffron" : ""}`}>Email</button>
            <button onClick={() => setMode("phone")} className={`py-2 rounded-lg border text-xs font-semibold ${mode === "phone" ? "bg-saffron text-white border-saffron" : ""}`}>Phone OTP</button>
          </div>

          <form onSubmit={submit} className="space-y-4">
            {tab === "signup" && (<div><Label>Full Name</Label><Input className="mt-1.5" required /></div>)}
            {mode === "email" ? (
              <>
                <div><Label>Email</Label><Input type="email" className="mt-1.5" required /></div>
                <div><Label>Password</Label><Input type="password" className="mt-1.5" required /></div>
              </>
            ) : (
              <>
                <div><Label>Phone Number</Label><Input type="tel" placeholder="+91" className="mt-1.5" required /></div>
                <Button type="button" variant="outline" className="w-full">Send OTP</Button>
                <div><Label>Enter OTP</Label><Input className="mt-1.5" placeholder="6-digit code" /></div>
              </>
            )}
            <Button type="submit" className="w-full bg-saffron hover:bg-saffron-dark text-white h-11">{tab === "login" ? "Login" : "Create Account"}</Button>
          </form>

          <p className="text-center text-xs text-muted-foreground mt-6">
            By continuing you agree to our <Link to="/" className="text-saffron">Terms</Link> & <Link to="/" className="text-saffron">Privacy Policy</Link>.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
