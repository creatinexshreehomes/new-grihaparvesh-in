"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, Home, MessageSquare, Plus, User as UserIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PropertyCard } from "@/components/PropertyCard";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/use-auth";
import type { DBProperty } from "@/lib/property-helpers";

const TABS = [
  { id: "listings", label: "My Listings", Icon: Home },
  { id: "saved", label: "Saved", Icon: Heart },
  { id: "leads", label: "Leads", Icon: MessageSquare },
  { id: "profile", label: "Profile", Icon: UserIcon },
] as const;

export default function Dashboard() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("listings");
  const [myListings, setMyListings] = useState<DBProperty[]>([]);
  const [saved, setSaved] = useState<DBProperty[]>([]);
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      router.push("/login");
      return;
    }
    setLoading(true);
    Promise.all([
      supabase
        .from("properties")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false }),
      supabase.from("saved_properties").select("property_id, properties(*)").eq("user_id", user.id),
      supabase
        .from("leads")
        .select("*, properties(title)")
        .order("created_at", { ascending: false }),
    ]).then(([m, s, l]) => {
      setMyListings(m.data || []);
      setSaved((s.data || []).map((r: any) => r.properties).filter(Boolean));
      setLeads(l.data || []);
      setLoading(false);
    });
  }, [user, authLoading, router]);

  const removeSaved = async (id: string) => {
    if (!user) return;
    await supabase.from("saved_properties").delete().eq("user_id", user.id).eq("property_id", id);
    setSaved((prev) => prev.filter((p) => p.id !== id));
    toast.success("Removed");
  };

  const deleteListing = async (id: string) => {
    if (!confirm("Delete this listing?")) return;
    await supabase.from("properties").delete().eq("id", id);
    setMyListings((prev) => prev.filter((p) => p.id !== id));
    toast.success("Listing deleted");
  };

  return (
    <div className="min-h-screen bg-paper">
      <Header />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-navy">My Dashboard</h1>
            <p className="text-sm text-muted-foreground">{user?.email}</p>
          </div>
          <div className="flex gap-2">
            <Button asChild className="bg-saffron hover:bg-saffron-dark text-white">
              <Link href="/post-property">
                <Plus className="size-4 mr-1" /> Post Property
              </Link>
            </Button>
            <Button
              variant="outline"
              onClick={async () => {
                await supabase.auth.signOut();
                router.push("/");
              }}
            >
              Logout
            </Button>
          </div>
        </div>

        <div className="bg-card border rounded-2xl p-2 inline-flex gap-1 mb-6 flex-wrap">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 ${
                tab === t.id ? "bg-saffron text-white" : "hover:bg-muted"
              }`}
            >
              <t.Icon className="size-4" /> {t.label}
            </button>
          ))}
        </div>

        {loading ? (
          <Skeleton className="h-96 rounded-2xl" />
        ) : tab === "listings" ? (
          myListings.length === 0 ? (
            <Empty msg="No listings yet. Post your first property!" />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {myListings.map((p) => (
                <div key={p.id}>
                  <PropertyCard property={p} />
                  <div className="flex gap-2 mt-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1"
                      onClick={() => router.push(`/property/${p.id}`)}
                    >
                      View · {p.views ?? 0} views
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-destructive"
                      onClick={() => deleteListing(p.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : tab === "saved" ? (
          saved.length === 0 ? (
            <Empty msg="No saved properties yet." />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {saved.map((p) => (
                <div key={p.id}>
                  <PropertyCard property={p} />
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full mt-2"
                    onClick={() => removeSaved(p.id)}
                  >
                    Remove from saved
                  </Button>
                </div>
              ))}
            </div>
          )
        ) : tab === "leads" ? (
          leads.length === 0 ? (
            <Empty msg="No leads yet for your listings." />
          ) : (
            <div className="bg-card border rounded-2xl divide-y">
              {leads.map((l) => (
                <div key={l.id} className="p-4 flex flex-wrap gap-4 items-center">
                  <div className="flex-1 min-w-[200px]">
                    <div className="font-bold text-navy">{l.buyer_name}</div>
                    <div className="text-sm text-muted-foreground">
                      {l.buyer_phone} {l.buyer_email && `· ${l.buyer_email}`}
                    </div>
                    <div className="text-xs mt-1">For: {l.properties?.title}</div>
                    {l.message && <p className="text-sm mt-1 italic">"{l.message}"</p>}
                  </div>
                  <span
                    className={`text-xs px-2 py-1 rounded-full font-semibold uppercase ${
                      l.status === "new" ? "bg-saffron/15 text-saffron" : "bg-muted"
                    }`}
                  >
                    {l.status}
                  </span>
                </div>
              ))}
            </div>
          )
        ) : (
          <div className="bg-card border rounded-2xl p-6">
            <h3 className="font-bold text-navy mb-4">Profile</h3>
            <p className="text-sm">Email: {user?.email}</p>
            <p className="text-sm">
              User ID: <code className="text-xs">{user?.id}</code>
            </p>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

function Empty({ msg }: { msg: string }) {
  return (
    <div className="bg-card border rounded-2xl p-12 text-center text-muted-foreground">{msg}</div>
  );
}
