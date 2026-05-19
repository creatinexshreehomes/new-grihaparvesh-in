"use client";

import { Map as MapIcon, SlidersHorizontal, Bell } from "lucide-react";
import { useEffect, useMemo, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PropertyCard } from "@/components/PropertyCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Skeleton } from "@/components/ui/skeleton";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/use-auth";
import { BIHAR_DISTRICTS } from "@/lib/bihar-data";
import type { DBProperty } from "@/lib/property-helpers";

const TYPES = ["flat", "house", "villa", "plot", "shop", "office", "pg", "farm"];
const PER_PAGE = 12;

export default function PropertiesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-paper flex flex-col justify-between">
          <Header />
          <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
            <Skeleton className="h-96 rounded-2xl w-full" />
          </div>
          <Footer />
        </div>
      }
    >
      <PropertiesList />
    </Suspense>
  );
}

function PropertiesList() {
  const searchParams = useSearchParams();
  const search = useMemo(
    () => ({
      city: searchParams.get("city") || undefined,
      type: searchParams.get("type") || undefined,
      budget: searchParams.get("budget") || undefined,
      category: searchParams.get("category") || undefined,
      q: searchParams.get("q") || undefined,
    }),
    [searchParams],
  );

  const { user } = useAuth();
  const [all, setAll] = useState<DBProperty[]>([]);
  const [loading, setLoading] = useState(true);
  const [city, setCity] = useState(search.city || "All");
  const [bhk, setBhk] = useState<number[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200000000]);
  const [propType, setPropType] = useState(search.type || "All");
  const [furnishing, setFurnishing] = useState("All");
  const [posted, setPosted] = useState("All");
  const [sort, setSort] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(1);
  const [q, setQ] = useState(search.q || "");

  // Update localized search states when query params change
  useEffect(() => {
    if (search.city) setCity(search.city);
    if (search.type) setPropType(search.type);
    if (search.q) setQ(search.q);
  }, [search.city, search.type, search.q]);

  useEffect(() => {
    setLoading(true);
    supabase
      .from("properties")
      .select("*")
      .eq("status", "active")
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (error) toast.error(error.message);
        setAll(data || []);
        setLoading(false);
      });
  }, []);

  const filtered = useMemo(() => {
    let result = all.filter((p) => {
      if (search.category === "rent" && p.purpose !== "rent") return false;
      if (search.category === "buy" && p.purpose !== "buy") return false;
      if (search.category === "commercial" && p.purpose !== "commercial") return false;
      if (search.category === "pg" && p.purpose !== "pg") return false;
      if (city !== "All" && p.city !== city && p.district !== city) return false;
      if (bhk.length && (!p.bhk || !bhk.includes(p.bhk))) return false;
      if (propType !== "All" && p.type !== propType) return false;
      if (furnishing !== "All" && p.furnishing !== furnishing) return false;
      if (posted !== "All" && p.posted_by !== posted) return false;
      if (p.price < priceRange[0] || p.price > priceRange[1]) return false;
      if (q) {
        const hay = `${p.title} ${p.locality || ""} ${p.city} ${p.district}`.toLowerCase();
        if (!hay.includes(q.toLowerCase())) return false;
      }
      return true;
    });
    if (sort === "low") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "high") result = [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [all, city, bhk, propType, furnishing, posted, priceRange, sort, search.category, q]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const toggleBhk = (b: number) =>
    setBhk((prev) => (prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b]));

  const saveAlert = async () => {
    if (!user) return toast.error("Please log in to save searches");
    const { error } = await supabase.from("search_alerts").insert({
      user_id: user.id,
      purpose: search.category || null,
      city: city !== "All" ? city : null,
      property_type: propType !== "All" ? propType : null,
      budget_max: priceRange[1],
      bhk: bhk[0] || null,
    });
    if (error) return toast.error(error.message);
    toast.success("You'll be notified when new matching properties are added");
  };

  const filterPanel = (
    <aside className="bg-card border rounded-2xl p-5 space-y-6 lg:sticky lg:top-24 self-start">
      <div>
        <h3 className="font-bold text-navy mb-3">City / District</h3>
        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="w-full px-3 py-2 rounded-lg border bg-background text-sm"
        >
          <option value="All">All Bihar</option>
          {BIHAR_DISTRICTS.map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>
      </div>

      <div>
        <h3 className="font-bold text-navy mb-3">Price Range</h3>
        <Slider
          min={0}
          max={200000000}
          step={500000}
          value={priceRange}
          onValueChange={(v) => setPriceRange(v as [number, number])}
        />
        <div className="flex justify-between text-xs text-muted-foreground mt-2">
          <span>₹{(priceRange[0] / 100000).toFixed(0)}L</span>
          <span>₹{(priceRange[1] / 10000000).toFixed(1)}Cr</span>
        </div>
      </div>

      <div>
        <h3 className="font-bold text-navy mb-3">BHK</h3>
        <div className="flex flex-wrap gap-2">
          {[1, 2, 3, 4, 5].map((b) => (
            <button
              key={b}
              onClick={() => toggleBhk(b)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${bhk.includes(b) ? "bg-saffron text-white border-saffron" : "bg-background hover:border-saffron/50"}`}
            >
              {b} BHK
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-bold text-navy mb-3">Property Type</h3>
        <select
          value={propType}
          onChange={(e) => setPropType(e.target.value)}
          className="w-full px-3 py-2 rounded-lg border bg-background text-sm capitalize"
        >
          <option value="All">All Types</option>
          {TYPES.map((p) => (
            <option key={p} value={p} className="capitalize">
              {p}
            </option>
          ))}
        </select>
      </div>

      <div>
        <h3 className="font-bold text-navy mb-3">Furnishing</h3>
        <select
          value={furnishing}
          onChange={(e) => setFurnishing(e.target.value)}
          className="w-full px-3 py-2 rounded-lg border bg-background text-sm capitalize"
        >
          <option value="All">Any</option>
          <option value="furnished">Furnished</option>
          <option value="semi">Semi-furnished</option>
          <option value="unfurnished">Unfurnished</option>
        </select>
      </div>

      <div>
        <h3 className="font-bold text-navy mb-3">Posted By</h3>
        <div className="flex gap-2">
          {["All", "owner", "agent", "builder"].map((p) => (
            <button
              key={p}
              onClick={() => setPosted(p)}
              className={`flex-1 px-2 py-1.5 rounded-lg text-xs font-semibold border capitalize ${posted === p ? "bg-navy text-white border-navy" : "hover:border-saffron/50"}`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <Button
        variant="outline"
        className="w-full"
        onClick={() => {
          setCity("All");
          setBhk([]);
          setPropType("All");
          setFurnishing("All");
          setPosted("All");
          setPriceRange([0, 200000000]);
          setQ("");
        }}
      >
        Reset filters
      </Button>
      <Button onClick={saveAlert} className="w-full bg-saffron hover:bg-saffron-dark text-white">
        <Bell className="size-4 mr-2" /> Save this Search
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
          <p className="text-muted-foreground text-sm mt-1">
            Showing {filtered.length} {filtered.length === 1 ? "property" : "properties"}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
          <div className="hidden lg:block">{filterPanel}</div>

          <div>
            <div className="flex flex-wrap gap-2 items-center justify-between mb-4 bg-card border rounded-xl p-3">
              <Button
                variant="outline"
                size="sm"
                className="lg:hidden"
                onClick={() => setShowFilters(!showFilters)}
              >
                <SlidersHorizontal className="size-4 mr-2" /> Filters
              </Button>
              <Input
                placeholder="Search by title, locality, city…"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                className="max-w-xs"
              />
              <div className="flex items-center gap-2 ml-auto">
                <span className="text-xs text-muted-foreground">Sort:</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="text-sm bg-background border rounded-lg px-2 py-1.5"
                >
                  <option value="newest">Newest first</option>
                  <option value="low">Price: Low → High</option>
                  <option value="high">Price: High → Low</option>
                </select>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => toast.info("Map view coming soon!")}
                >
                  <MapIcon className="size-4 mr-1" /> Map
                </Button>
              </div>
            </div>

            {showFilters && <div className="lg:hidden mb-4">{filterPanel}</div>}

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {Array.from({ length: 6 }).map((_, i) => (
                  <Skeleton key={i} className="h-96 rounded-2xl" />
                ))}
              </div>
            ) : paged.length === 0 ? (
              <div className="bg-card border rounded-2xl p-12 text-center">
                <p className="font-semibold text-navy">No properties match your filters</p>
                <p className="text-muted-foreground text-sm mt-2">
                  Try widening your price range, switching city, or clearing filters.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {paged.map((p) => (
                  <PropertyCard key={p.id} property={p} />
                ))}
              </div>
            )}

            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-8 flex-wrap">
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i}
                    onClick={() => setPage(i + 1)}
                    className={`size-10 rounded-lg font-semibold text-sm ${page === i + 1 ? "bg-saffron text-white" : "bg-card border hover:border-saffron"}`}
                  >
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
