import { createFileRoute } from "@tanstack/react-router";
import { Building2 } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PropertyCard } from "@/components/PropertyCard";
import { PROPERTIES } from "@/lib/bihar-data";

export const Route = createFileRoute("/new-projects")({
  head: () => ({ meta: [{ title: "New Projects in Bihar — Builder Listings | BiharGhar" }, { name: "description", content: "Discover upcoming and ready-to-move builder projects across Patna, Gaya, Muzaffarpur and Bihar." }] }),
  component: NewProjectsPage,
});

function NewProjectsPage() {
  const projects = PROPERTIES.filter((p) => p.postedBy === "Builder");
  return (
    <div className="min-h-screen bg-paper">
      <Header />
      <section className="bg-saffron text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 bg-white/15 border border-white/20 px-3 py-1 rounded-full text-xs font-semibold mb-4">
            <Building2 className="size-3.5" /> Builder Projects
          </div>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight">New Projects in Bihar</h1>
          <p className="font-hindi text-white/80 mt-2">नई परियोजनाएं</p>
          <p className="mt-4 text-white/90 max-w-xl">Premium upcoming and ready-to-move developments from Bihar's top builders.</p>
        </div>
      </section>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p) => <PropertyCard key={p.id} property={p} />)}
        </div>
      </div>
      <Footer />
    </div>
  );
}
