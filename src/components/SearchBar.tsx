"use client";

import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import { BIHAR_DISTRICTS, BUDGET_RANGES, PROPERTY_TYPES } from "@/lib/bihar-data";
import { Button } from "@/components/ui/button";

const TABS = [
  { id: "buy", label: "Buy", hi: "खरीदें" },
  { id: "rent", label: "Rent", hi: "किराया" },
  { id: "commercial", label: "Commercial", hi: "व्यापारिक" },
] as const;

export function SearchBar() {
  const router = useRouter();
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("buy");
  const [city, setCity] = useState("Patna");
  const [type, setType] = useState(PROPERTY_TYPES[0]);
  const [budget, setBudget] = useState(BUDGET_RANGES[1]);
  const [focused, setFocused] = useState(false);

  const handleSearch = () => {
    const params = new URLSearchParams({
      category: tab,
      city,
      type,
      budget,
    });
    router.push(`/properties?${params.toString()}`);
  };

  return (
    <motion.div
      animate={{
        scale: focused ? 1.01 : 1,
        boxShadow: focused ? "0 30px 70px rgba(0,0,0,0.18)" : "0 25px 50px rgba(0,0,0,0.12)",
      }}
      transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      className="bg-white rounded-2xl ring-1 ring-black/5 p-2"
      style={{ willChange: "transform" }}
    >
      <div className="flex gap-1 mb-2 border-b">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-5 py-3 text-sm font-bold transition-colors relative ${tab === t.id ? "text-saffron" : "text-muted-foreground hover:text-foreground"}`}
          >
            {t.label}
            <span className="hidden sm:inline ml-1 text-xs opacity-60 font-hindi font-normal">
              {t.hi}
            </span>
            {tab === t.id && (
              <motion.span
                layoutId="search-active-tab"
                className="absolute -bottom-px inset-x-2 h-0.5 bg-saffron rounded-full"
                transition={{ type: "spring", stiffness: 500, damping: 35 }}
              />
            )}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_1fr_auto] gap-2 p-2">
        <Field label="City">
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full bg-transparent text-sm font-semibold text-navy outline-none"
          >
            {BIHAR_DISTRICTS.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </Field>
        <Field label="Property Type">
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full bg-transparent text-sm font-semibold text-navy outline-none"
          >
            {PROPERTY_TYPES.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </Field>
        <Field label="Budget">
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full bg-transparent text-sm font-semibold text-navy outline-none"
          >
            {BUDGET_RANGES.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </Field>
        <motion.div
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.15 }}
        >
          <Button
            size="lg"
            onClick={handleSearch}
            className="relative overflow-hidden bg-saffron hover:bg-saffron-dark text-white px-8 h-full min-h-12 w-full rounded-xl font-bold group"
          >
            <span className="relative z-10 inline-flex items-center">
              <Search className="size-4 mr-2" /> Search
            </span>
            <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="px-4 py-2 bg-muted/40 rounded-xl border border-transparent focus-within:border-saffron/30 transition-colors">
      <label className="block text-[10px] uppercase tracking-wider text-muted-foreground font-bold">
        {label}
      </label>
      <div className="mt-0.5">{children}</div>
    </div>
  );
}
