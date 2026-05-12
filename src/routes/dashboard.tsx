import { createFileRoute, Link } from "@tanstack/react-router";
import { BadgeCheck, Heart, Home, MessageSquare, Plus, User } from "lucide-react";
import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PropertyCard } from "@/components/PropertyCard";
import { Button } from "@/components/ui/button";
import { PROPERTIES } from "@/lib/bihar-data";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — BiharGhar" }] }),
  component: Dashboard,
});

const TABS = [
  { id: "listings", label: "My Listings", Icon: Home },
  { id: "saved", label: "Saved", Icon: Heart },
  { id: "messages", label: "Messages", Icon: MessageSquare },
  { id: "profile", label: "Profile", Icon: User },
] as const;

function Dashboard() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("listings");
  const myListings = PROPERTIES.slice(0, 3);
  const saved = PROPERTIES.slice(3, 6);

  return (
    <div className="min-h-screen bg-paper">
      <Header />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-navy to-navy-light rounded-2xl p-6 md:p-8 text-white flex flex-wrap items-center gap-6">
          <div className="size-20 rounded-full bg-saffron grid place-items-center text-3xl font-bold">R</div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold">Rajeev Kumar</h1>
              <BadgeCheck className="size-5 text-saffron" />
              <span className="bg-saffron/20 text-saffron text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Verified Owner</span>
            </div>
            <p className="text-white/70 text-sm mt-1">rajeev@example.com · +91 98765 43210</p>
            <p className="text-xs text-white/50 mt-1">Member since 2024 · Patna, Bihar</p>
          </div>
          <Button asChild className="bg-saffron hover:bg-saffron-dark text-white">
            <Link to="/post-property"><Plus className="size-4 mr-1" /> Post Property</Link>
          </Button>
        </div>

        {/* Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6 mt-8">
          <aside className="bg-card border rounded-2xl p-3 self-start">
            {TABS.map((t) => (
              <button key={t.id} onClick={() => setTab(t.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${tab === t.id ? "bg-saffron text-white" : "hover:bg-muted"}`}>
                <t.Icon className="size-4" /> {t.label}
              </button>
            ))}
          </aside>

          <div>
            {tab === "listings" && (
              <Section title="My Listings" count={myListings.length}>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {myListings.map((p) => <PropertyCard key={p.id} property={p} />)}
                </div>
              </Section>
            )}
            {tab === "saved" && (
              <Section title="Saved Properties" count={saved.length}>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {saved.map((p) => <PropertyCard key={p.id} property={p} />)}
                </div>
              </Section>
            )}
            {tab === "messages" && (
              <Section title="Messages" count={2}>
                <div className="space-y-3">
                  {[1, 2].map((i) => (
                    <div key={i} className="bg-card border rounded-xl p-4 flex gap-4">
                      <div className="size-12 rounded-full bg-saffron/15 text-saffron grid place-items-center font-bold">A</div>
                      <div className="flex-1">
                        <div className="flex justify-between"><p className="font-bold text-navy">Anita Sharma</p><span className="text-xs text-muted-foreground">2h ago</span></div>
                        <p className="text-sm text-muted-foreground mt-1">Hi, is the property at Boring Road still available?</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Section>
            )}
            {tab === "profile" && (
              <Section title="Profile Settings">
                <div className="bg-card border rounded-2xl p-6 space-y-4">
                  <p className="text-muted-foreground text-sm">Update your contact info, preferences and notification settings here.</p>
                  <Button className="bg-saffron hover:bg-saffron-dark text-white">Edit Profile</Button>
                </div>
              </Section>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

function Section({ title, count, children }: { title: string; count?: number; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-xl font-bold text-navy mb-4">
        {title}{count !== undefined && <span className="text-sm font-normal text-muted-foreground ml-2">({count})</span>}
      </h2>
      {children}
    </div>
  );
}
