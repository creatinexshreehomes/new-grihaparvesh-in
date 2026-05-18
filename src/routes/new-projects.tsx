import { createFileRoute } from "@tanstack/react-router";
import { Building2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PropertyCard } from "@/components/PropertyCard";
import { Skeleton } from "@/components/ui/skeleton";
import { supabase } from "@/integrations/supabase/client";
import type { DBProperty } from "@/lib/property-helpers";

export const Route = createFileRoute("/new-projects")({
  head: () => ({ meta: [{ title: "New Projects in Bihar — Grihaparvesh" }, { name: "description", content: "Discover upcoming and ready-to-move builder projects across Bihar." }] }),
  component: NewProjectsPage,
});

function NewProjectsPage() {
  const [items, setItems] = useState<DBProperty[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.from("properties").select("*").eq("status", "active").eq("posted_by", "builder").eq("purpose", "buy")
      .then(({ data }) => { setItems(data || []); setLoading(false); });
  }, []);

  return (
    <div className="min-h-screen bg-paper">
      <Header />
      <section className="bg-saffron text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 bg-white/15 px-3 py-1 rounded-full text-xs font-semibold mb-4"><Building2 className="size-3.5" /> Builder Showcase</div>
          <h1 className="text-3xl md:text-5xl font-bold">New Projects in Bihar</h1>
          <p className="font-hindi text-white/80 mt-2">नई परियोजनाएं</p>
        </div>
      </section>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">{Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-96 rounded-2xl" />)}</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {items.map((p) => (
              <div key={p.id} className="relative">
                {(p.age_years ?? 99) < 1 && <span className="absolute top-3 left-3 z-10 bg-emerald-500 text-white px-2 py-0.5 rounded-full text-[10px] font-bold uppercase">New Launch</span>}
                <PropertyCard property={p} />
                <div className="text-xs text-center mt-2 font-semibold text-navy">{(p.age_years ?? 0) <= 1 ? "Ready to Move" : "Under Construction"}</div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
