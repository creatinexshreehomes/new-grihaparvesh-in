"use client";

import { GraduationCap, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PropertyCard } from "@/components/PropertyCard";
import { Skeleton } from "@/components/ui/skeleton";
import { supabase } from "@/integrations/supabase/client";
import type { DBProperty } from "@/lib/property-helpers";

export default function PgPage() {
  const [pgs, setPgs] = useState<DBProperty[]>([]);
  const [loading, setLoading] = useState(true);
  const [acFilter, setAcFilter] = useState<"all" | "ac" | "non-ac">("all");
  const [meals, setMeals] = useState(false);

  useEffect(() => {
    supabase
      .from("properties")
      .select("*")
      .eq("status", "active")
      .or("type.eq.pg,purpose.eq.pg")
      .then(({ data }) => {
        setPgs(data || []);
        setLoading(false);
      });
  }, []);

  const filtered = pgs.filter((p) => {
    const am = (p.amenities || []).map((a) => a.toLowerCase());
    if (acFilter === "ac" && !am.includes("ac")) return false;
    if (acFilter === "non-ac" && am.includes("ac")) return false;
    if (meals && !am.includes("meals")) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-paper">
      <Header />
      <section className="bg-navy text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 bg-saffron/15 border border-saffron/30 px-3 py-1 rounded-full text-saffron text-xs font-semibold mb-4">
            <GraduationCap className="size-3.5" /> Student Friendly
          </div>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight">PG & Hostels in Bihar</h1>
          <p className="font-hindi text-white/70 mt-2">पीजी और हॉस्टल</p>
          <p className="mt-4 text-white/80 max-w-xl">
            Affordable, verified accommodations near Patna University, NIT Patna, BIT Mesra and
            other top institutes.
          </p>
        </div>
      </section>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <Sparkles className="size-5 text-saffron" />
          <h2 className="text-2xl font-bold text-navy">{filtered.length} PG accommodations</h2>
          <div className="ml-auto flex flex-wrap gap-2 text-xs">
            {(["all", "ac", "non-ac"] as const).map((v) => (
              <button
                key={v}
                onClick={() => setAcFilter(v)}
                className={`px-3 py-1.5 rounded-full border font-semibold uppercase ${acFilter === v ? "bg-saffron text-white border-saffron" : ""}`}
              >
                {v}
              </button>
            ))}
            <button
              onClick={() => setMeals(!meals)}
              className={`px-3 py-1.5 rounded-full border font-semibold ${meals ? "bg-navy text-white border-navy" : ""}`}
            >
              Meals included
            </button>
          </div>
        </div>
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-96 rounded-2xl" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <p className="text-center text-muted-foreground py-12">
            No PG accommodations match your filters.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
