import { createFileRoute } from "@tanstack/react-router";
import { GraduationCap, Sparkles } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PropertyCard } from "@/components/PropertyCard";
import { PROPERTIES } from "@/lib/bihar-data";

export const Route = createFileRoute("/pg-hostels")({
  head: () => ({ meta: [{ title: "PG & Hostels in Bihar — BiharGhar" }, { name: "description", content: "Affordable PG accommodations and hostels for students and professionals in Patna, Gaya and across Bihar." }] }),
  component: PgPage,
});

function PgPage() {
  // include the dedicated PG plus rentals as PG-style listings
  const pgs = PROPERTIES.filter((p) => p.type === "PG / Hostel" || (p.forRent && p.bhk === "1 BHK"));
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
          <p className="mt-4 text-white/80 max-w-xl">Affordable, verified accommodations near Patna University, NIT Patna, BIT Mesra and other top institutes.</p>
        </div>
      </section>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex items-center gap-2 mb-6">
          <Sparkles className="size-5 text-saffron" />
          <h2 className="text-2xl font-bold text-navy">{pgs.length} PG accommodations available</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {pgs.map((p) => <PropertyCard key={p.id} property={p} />)}
        </div>
      </div>
      <Footer />
    </div>
  );
}
