"use client";

import { Calculator } from "lucide-react";
import { useMemo, useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Slider } from "@/components/ui/slider";

export default function EMI() {
  const [principal, setPrincipal] = useState(5000000);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);

  const { emi, total, interest } = useMemo(() => {
    const r = rate / 12 / 100;
    const n = years * 12;
    const e = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const t = e * n;
    return { emi: Math.round(e), total: Math.round(t), interest: Math.round(t - principal) };
  }, [principal, rate, years]);

  const fmt = (n: number) => `₹${n.toLocaleString("en-IN")}`;

  return (
    <div className="min-h-screen bg-paper">
      <Header />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <div className="text-center mb-10">
          <div className="inline-flex size-16 rounded-2xl bg-saffron/10 text-saffron items-center justify-center mb-4">
            <Calculator className="size-8" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-navy">Home Loan EMI Calculator</h1>
          <p className="font-hindi text-saffron mt-1">होम लोन ईएमआई कैलकुलेटर</p>
          <p className="text-muted-foreground mt-2">Plan your monthly installments in seconds</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8">
          <div className="bg-card border rounded-2xl p-6 md:p-8 space-y-8">
            <FieldSlider
              label="Loan Amount"
              value={principal}
              onChange={setPrincipal}
              min={500000}
              max={50000000}
              step={100000}
              display={fmt(principal)}
            />
            <FieldSlider
              label="Interest Rate (% p.a.)"
              value={rate}
              onChange={setRate}
              min={6}
              max={15}
              step={0.1}
              display={`${rate.toFixed(1)}%`}
            />
            <FieldSlider
              label="Loan Tenure (years)"
              value={years}
              onChange={setYears}
              min={1}
              max={30}
              step={1}
              display={`${years} years`}
            />
          </div>

          <div className="bg-navy text-white rounded-2xl p-6 md:p-8 self-start">
            <p className="text-white/60 text-sm">Monthly EMI</p>
            <p className="text-4xl font-bold text-saffron mt-1">{fmt(emi)}</p>
            <div className="border-t border-white/10 mt-6 pt-6 space-y-3">
              <Row label="Principal" value={fmt(principal)} />
              <Row label="Total Interest" value={fmt(interest)} />
              <Row label="Total Payable" value={fmt(total)} bold />
            </div>
            <div className="mt-6 h-3 rounded-full bg-white/10 overflow-hidden flex">
              <div
                className="bg-saffron h-full"
                style={{ width: `${(principal / total) * 100}%` }}
              />
              <div
                className="bg-success h-full"
                style={{ width: `${(interest / total) * 100}%` }}
              />
            </div>
            <div className="flex justify-between text-xs mt-2 text-white/70">
              <span>● Principal</span>
              <span>● Interest</span>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

function FieldSlider({
  label,
  value,
  onChange,
  min,
  max,
  step,
  display,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
  display: string;
}) {
  return (
    <div>
      <div className="flex justify-between mb-2">
        <span className="text-sm font-semibold text-navy">{label}</span>
        <span className="text-sm font-bold text-saffron">{display}</span>
      </div>
      <Slider
        min={min}
        max={max}
        step={step}
        value={[value]}
        onValueChange={(v) => onChange(v[0])}
      />
    </div>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-white/70">{label}</span>
      <span className={bold ? "font-bold text-white" : "text-white"}>{value}</span>
    </div>
  );
}
