import { useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useState } from "react";
import { BIHAR_DISTRICTS, BUDGET_RANGES, PROPERTY_TYPES } from "@/lib/bihar-data";
import { Button } from "@/components/ui/button";

const TABS = [
  { id: "buy", label: "Buy", hi: "खरीदें" },
  { id: "rent", label: "Rent", hi: "किराया" },
  { id: "commercial", label: "Commercial", hi: "व्यापारिक" },
] as const;

export function SearchBar() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("buy");
  const [city, setCity] = useState("Patna");
  const [type, setType] = useState(PROPERTY_TYPES[0]);
  const [budget, setBudget] = useState(BUDGET_RANGES[1]);

  return (
    <div className="bg-white rounded-2xl shadow-2xl ring-1 ring-black/5 p-2">
      <div className="flex gap-1 mb-2 border-b">
        {TABS.map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`px-5 py-3 text-sm font-bold transition-colors relative ${tab === t.id ? "text-saffron" : "text-muted-foreground hover:text-foreground"}`}>
            {t.label}
            <span className="hidden sm:inline ml-1 text-xs opacity-60 font-hindi font-normal">{t.hi}</span>
            {tab === t.id && <span className="absolute -bottom-px inset-x-2 h-0.5 bg-saffron rounded-full" />}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_1fr_auto] gap-2 p-2">
        <Field label="City">
          <select value={city} onChange={(e) => setCity(e.target.value)} className="w-full bg-transparent text-sm font-semibold text-navy outline-none">
            {BIHAR_DISTRICTS.map((d) => <option key={d}>{d}</option>)}
          </select>
        </Field>
        <Field label="Property Type">
          <select value={type} onChange={(e) => setType(e.target.value)} className="w-full bg-transparent text-sm font-semibold text-navy outline-none">
            {PROPERTY_TYPES.map((p) => <option key={p}>{p}</option>)}
          </select>
        </Field>
        <Field label="Budget">
          <select value={budget} onChange={(e) => setBudget(e.target.value)} className="w-full bg-transparent text-sm font-semibold text-navy outline-none">
            {BUDGET_RANGES.map((b) => <option key={b}>{b}</option>)}
          </select>
        </Field>
        <Button size="lg" onClick={() => navigate({ to: "/properties", search: { category: tab, city, type, budget } })}
          className="bg-saffron hover:bg-saffron-dark text-white px-8 h-full min-h-12 rounded-xl font-bold">
          <Search className="size-4 mr-2" /> Search
        </Button>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="px-4 py-2 bg-muted/40 rounded-xl border border-transparent focus-within:border-saffron/30 transition-colors">
      <label className="block text-[10px] uppercase tracking-wider text-muted-foreground font-bold">{label}</label>
      <div className="mt-0.5">{children}</div>
    </div>
  );
}
