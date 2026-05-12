import { createFileRoute } from "@tanstack/react-router";
import { Map, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PropertyCard } from "@/components/PropertyCard";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { BHK_OPTIONS, BIHAR_DISTRICTS, FURNISHING, POSTED_BY, PROPERTIES, PROPERTY_TYPES } from "@/lib/bihar-data";

type Search = { city?: string; type?: string; budget?: string; category?: string };

export const Route = createFileRoute("/properties")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    city: typeof s.city === "string" ? s.city : undefined,
    type: typeof s.type === "string" ? s.type : undefined,
    budget: typeof s.budget === "string" ? s.budget : undefined,
    category: typeof s.category === "string" ? s.category : undefined,
  }),
  head: () => ({ meta: [{ title: "Properties in Bihar — Buy, Rent, Commercial | BiharGhar" }, { name: "description", content: "Browse all verified property listings across Bihar — flats, houses, villas, plots and commercial spaces." }] }),
  component: PropertiesPage,
});

function PropertiesPage() {
  const search = Route.useSearch();
  const [city, setCity] = useState(search.city || "All");
  const [bhk, setBhk] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200000000]);
  const [propType, setPropType] = useState(search.type || "All");
  const [furnishing, setFurnishing] = useState("All");
  const [posted, setPosted] = useState("All");
  const [sort, setSort] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(1);
  const PER_PAGE = 9;

  const filtered = useMemo(() => {
    let result = PROPERTIES.filter((p) => {
      if (city !== "All" && p.city !== city) return false;
      if (bhk.length && !bhk.includes(p.bhk)) return false;
      if (propType !== "All" && p.type !== propType) return false;
      if (furnishing !== "All" && p.furnishing !== furnishing) return false;
      if (posted !== "All" && p.postedBy !== posted) return false;
      if (p.price < priceRange[0] || p.price > priceRange[1]) return false;
      if (search.category === "rent" && !p.forRent) return false;
      if (search.category === "commercial" && !["Office Space", "Commercial Shop"].includes(p.type)) return false;
      return true;
    });
    if (sort === "low") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "high") result = [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [city, bhk, propType, furnishing, posted, priceRange, sort, search.category]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const toggleBhk = (b: string) => setBhk((prev) => prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b]);

  const filterPanel = (
    <aside className="bg-card border rounded-2xl p-5 space-y-6 lg:sticky lg:top-24 self-start">
      <div>
        <h3 className="font-bold text-navy mb-3">City</h3>
        <select value={city} onChange={(e) => setCity(e.target.value)} className="w-full px-3 py-2 rounded-lg border bg-background text-sm">
          <option value="All">All Bihar</option>
          {BIHAR_DISTRICTS.map((d) => <option key={d}>{d}</option>)}
        </select>
      </div>

      <div>
        <h3 className="font-bold text-navy mb-3">Price Range</h3>
        <Slider min={0} max={200000000} step={500000} value={priceRange} onValueChange={(v) => setPriceRange(v as [number, number])} />
        <div className="flex justify-between text-xs text-muted-foreground mt-2">
          <span>₹{(priceRange[0] / 100000).toFixed(0)}L</span>
          <span>₹{(priceRange[1] / 10000000).toFixed(1)}Cr</span>
        </div>
      </div>

      <div>
        <h3 className="font-bold text-navy mb-3">BHK Type</h3>
        <div className="flex flex-wrap gap-2">
          {BHK_OPTIONS.map((b) => (
            <button key={b} onClick={() => toggleBhk(b)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${bhk.includes(b) ? "bg-saffron text-white border-saffron" : "bg-background hover:border-saffron/50"}`}>
              {b}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-bold text-navy mb-3">Property Type</h3>
        <select value={propType} onChange={(e) => setPropType(e.target.value)} className="w-full px-3 py-2 rounded-lg border bg-background text-sm">
          <option value="All">All Types</option>
          {PROPERTY_TYPES.map((p) => <option key={p}>{p}</option>)}
        </select>
      </div>

      <div>
        <h3 className="font-bold text-navy mb-3">Furnishing</h3>
        <select value={furnishing} onChange={(e) => setFurnishing(e.target.value)} className="w-full px-3 py-2 rounded-lg border bg-background text-sm">
          <option value="All">Any</option>
          {FURNISHING.map((f) => <option key={f}>{f}</option>)}
        </select>
      </div>

      <div>
        <h3 className="font-bold text-navy mb-3">Posted By</h3>
        <div className="flex gap-2">
          {["All", ...POSTED_BY].map((p) => (
            <button key={p} onClick={() => setPosted(p)}
              className={`flex-1 px-3 py-1.5 rounded-lg text-xs font-semibold border ${posted === p ? "bg-navy text-white border-navy" : "hover:border-saffron/50"}`}>
              {p}
            </button>
          ))}
        </div>
      </div>

      <Button variant="outline" className="w-full" onClick={() => { setCity("All"); setBhk([]); setPropType("All"); setFurnishing("All"); setPosted("All"); setPriceRange([0, 200000000]); }}>
        Reset filters
      </Button>
    </aside>
  );

  return (
    <div className="min-h-screen bg-paper">
      <Header />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-navy">
            Properties {city !== "All" ? `in ${city}` : "in Bihar"}
          </h1>
          <p className="text-muted-foreground text-sm mt-1">{filtered.length} properties found</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
          <div className="hidden lg:block">{filterPanel}</div>

          <div>
            <div className="flex flex-wrap gap-2 items-center justify-between mb-4 bg-card border rounded-xl p-3">
              <Button variant="outline" size="sm" className="lg:hidden" onClick={() => setShowFilters(!showFilters)}>
                <SlidersHorizontal className="size-4 mr-2" /> Filters
              </Button>
              <div className="flex items-center gap-2 ml-auto">
                <span className="text-xs text-muted-foreground">Sort:</span>
                <select value={sort} onChange={(e) => setSort(e.target.value)} className="text-sm bg-background border rounded-lg px-2 py-1.5">
                  <option value="newest">Newest first</option>
                  <option value="low">Price: Low → High</option>
                  <option value="high">Price: High → Low</option>
                </select>
                <Button variant="outline" size="sm"><Map className="size-4 mr-1" /> Map</Button>
              </div>
            </div>

            {showFilters && <div className="lg:hidden mb-4">{filterPanel}</div>}

            {paged.length === 0 ? (
              <div className="bg-card border rounded-2xl p-12 text-center">
                <p className="text-muted-foreground">No properties match your filters.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {paged.map((p) => <PropertyCard key={p.id} property={p} />)}
              </div>
            )}

            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                {Array.from({ length: totalPages }, (_, i) => (
                  <button key={i} onClick={() => setPage(i + 1)}
                    className={`size-10 rounded-lg font-semibold text-sm ${page === i + 1 ? "bg-saffron text-white" : "bg-card border hover:border-saffron"}`}>
                    {i + 1}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
