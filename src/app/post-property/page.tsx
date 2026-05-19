"use client";

import { useRouter } from "next/navigation";
import { Building2, Camera, Check, Home, MapPin, Phone, Upload } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { BHK_OPTIONS, BIHAR_DISTRICTS, FURNISHING, PROPERTY_TYPES } from "@/lib/bihar-data";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/use-auth";

const STEPS = [
  { id: 1, label: "Property Type", hi: "प्रकार", Icon: Home },
  { id: 2, label: "Location", hi: "स्थान", Icon: MapPin },
  { id: 3, label: "Details", hi: "विवरण", Icon: Building2 },
  { id: 4, label: "Photos", hi: "तस्वीरें", Icon: Camera },
  { id: 5, label: "Contact", hi: "संपर्क", Icon: Phone },
];

export default function PostPropertyPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [data, setData] = useState({
    category: "Residential",
    type: "Flat / Apartment",
    purpose: "Sell",
    district: "Patna",
    city: "Patna",
    locality: "",
    pincode: "",
    price: "",
    area: "",
    bhk: "2 BHK",
    floor: "",
    furnishing: "Unfurnished",
    description: "",
    photos: [] as string[],
    name: "",
    phone: "",
    email: "",
  });
  const set = (k: string, v: string) => setData({ ...data, [k]: v });

  const next = () => setStep((s) => Math.min(5, s + 1));
  const prev = () => setStep((s) => Math.max(1, s - 1));
  const submit = async () => {
    if (!data.name || !data.phone) return toast.error("Name and phone required");
    if (!user) {
      toast.error("Please log in to post a property");
      router.push("/login");
      return;
    }
    setSubmitting(true);
    const typeMap: Record<string, string> = {
      "Flat / Apartment": "flat",
      "Independent House": "house",
      Villa: "villa",
      "Plot / Land": "plot",
      "Commercial Shop": "shop",
      "Office Space": "office",
      "PG / Hostel": "pg",
      "Agricultural Land": "farm",
    };
    const purposeMap: Record<string, string> = { Sell: "buy", Rent: "rent", PG: "pg" };
    const furnMap: Record<string, string> = {
      Unfurnished: "unfurnished",
      "Semi-furnished": "semi",
      "Fully Furnished": "furnished",
    };
    const bhkNum = parseInt(data.bhk) || null;
    const { data: ins, error } = await supabase
      .from("properties")
      .insert({
        user_id: user.id,
        title: `${data.bhk} ${data.type} in ${data.locality || data.city}`,
        description: data.description || null,
        purpose: purposeMap[data.purpose] || "buy",
        type: typeMap[data.type] || "flat",
        district: data.district,
        city: data.city,
        locality: data.locality || null,
        pincode: data.pincode || null,
        price: Number(data.price) || 0,
        area_sqft: Number(data.area) || null,
        bhk: bhkNum,
        furnishing: furnMap[data.furnishing] || "unfurnished",
        contact_name: data.name,
        contact_phone: data.phone,
        posted_by: "owner",
      })
      .select("id")
      .single();
    setSubmitting(false);
    if (error) return toast.error(error.message);
    toast.success("Property listed successfully!");
    if (ins?.id) router.push(`/property/${ins.id}`);
    else router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-paper">
      <Header />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-navy">Post Your Property</h1>
          <p className="text-muted-foreground mt-1">
            Free forever · 5 lakh+ buyers · <span className="font-hindi">मुफ्त लिस्टिंग</span>
          </p>
        </div>

        {/* Progress */}
        <div className="bg-card border rounded-2xl p-4 mb-8">
          <div className="flex items-center justify-between mb-3 overflow-x-auto">
            {STEPS.map((s, i) => (
              <div key={s.id} className="flex items-center shrink-0">
                <div
                  className={`size-10 rounded-full grid place-items-center font-bold text-sm transition-colors ${step >= s.id ? "bg-saffron text-white" : "bg-muted text-muted-foreground"}`}
                >
                  {step > s.id ? <Check className="size-4" /> : s.id}
                </div>
                <div className="ml-2 hidden sm:block">
                  <div
                    className={`text-xs font-semibold ${step >= s.id ? "text-navy" : "text-muted-foreground"}`}
                  >
                    {s.label}
                  </div>
                  <div className="text-[10px] font-hindi text-saffron">{s.hi}</div>
                </div>
                {i < STEPS.length - 1 && (
                  <div
                    className={`w-6 sm:w-12 h-0.5 mx-2 ${step > s.id ? "bg-saffron" : "bg-muted"}`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-saffron transition-all"
              style={{ width: `${(step / 5) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-card border rounded-2xl p-6 md:p-8">
          {step === 1 && (
            <Step title="What are you listing?" hi="आप क्या सूचीबद्ध कर रहे हैं?">
              <Label>I want to</Label>
              <div className="grid grid-cols-3 gap-2 mt-2">
                {["Sell", "Rent", "PG"].map((p) => (
                  <button
                    key={p}
                    onClick={() => set("purpose", p)}
                    className={`py-3 rounded-lg border font-semibold text-sm ${data.purpose === p ? "bg-saffron text-white border-saffron" : "hover:border-saffron/40"}`}
                  >
                    {p}
                  </button>
                ))}
              </div>
              <Label className="mt-6 block">Category</Label>
              <div className="grid grid-cols-3 gap-2 mt-2">
                {["Residential", "Commercial", "Land"].map((c) => (
                  <button
                    key={c}
                    onClick={() => set("category", c)}
                    className={`py-3 rounded-lg border font-semibold text-sm ${data.category === c ? "bg-navy text-white border-navy" : "hover:border-navy/40"}`}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <Label className="mt-6 block">Property Type</Label>
              <select
                value={data.type}
                onChange={(e) => set("type", e.target.value)}
                className="w-full mt-2 px-3 py-2.5 rounded-lg border bg-background"
              >
                {PROPERTY_TYPES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </Step>
          )}

          {step === 2 && (
            <Step title="Where is the property?" hi="संपत्ति कहाँ है?">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>District</Label>
                  <select
                    value={data.district}
                    onChange={(e) => set("district", e.target.value)}
                    className="w-full mt-2 px-3 py-2.5 rounded-lg border bg-background"
                  >
                    {BIHAR_DISTRICTS.map((d) => (
                      <option key={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label>City</Label>
                  <Input
                    value={data.city}
                    onChange={(e) => set("city", e.target.value)}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label>Locality / Area</Label>
                  <Input
                    value={data.locality}
                    onChange={(e) => set("locality", e.target.value)}
                    placeholder="e.g. Boring Road"
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label>Pincode</Label>
                  <Input
                    value={data.pincode}
                    onChange={(e) => set("pincode", e.target.value)}
                    placeholder="800001"
                    className="mt-2"
                  />
                </div>
              </div>
            </Step>
          )}

          {step === 3 && (
            <Step title="Property Details" hi="संपत्ति का विवरण">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Price (₹)</Label>
                  <Input
                    type="number"
                    value={data.price}
                    onChange={(e) => set("price", e.target.value)}
                    placeholder="e.g. 4500000"
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label>Area (sqft)</Label>
                  <Input
                    type="number"
                    value={data.area}
                    onChange={(e) => set("area", e.target.value)}
                    placeholder="e.g. 1200"
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label>Configuration</Label>
                  <select
                    value={data.bhk}
                    onChange={(e) => set("bhk", e.target.value)}
                    className="w-full mt-2 px-3 py-2.5 rounded-lg border bg-background"
                  >
                    {BHK_OPTIONS.map((b) => (
                      <option key={b}>{b}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label>Floor</Label>
                  <Input
                    value={data.floor}
                    onChange={(e) => set("floor", e.target.value)}
                    placeholder="e.g. 3rd of 5"
                    className="mt-2"
                  />
                </div>
                <div className="md:col-span-2">
                  <Label>Furnishing</Label>
                  <div className="grid grid-cols-3 gap-2 mt-2">
                    {FURNISHING.map((f) => (
                      <button
                        key={f}
                        onClick={() => set("furnishing", f)}
                        className={`py-2.5 rounded-lg border text-sm font-semibold ${data.furnishing === f ? "bg-saffron text-white border-saffron" : ""}`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="md:col-span-2">
                  <Label>Description</Label>
                  <Textarea
                    value={data.description}
                    onChange={(e) => set("description", e.target.value)}
                    rows={4}
                    placeholder="Describe your property..."
                    className="mt-2"
                  />
                </div>
              </div>
            </Step>
          )}

          {step === 4 && (
            <Step title="Upload Photos" hi="तस्वीरें अपलोड करें">
              <div className="border-2 border-dashed rounded-2xl p-12 text-center bg-muted/30">
                <Upload className="size-10 mx-auto text-saffron mb-3" />
                <p className="font-semibold text-navy">Drag & drop photos or click to upload</p>
                <p className="text-xs text-muted-foreground mt-1">
                  JPG, PNG up to 5MB each. Max 10 photos.
                </p>
                <Button className="mt-4 bg-saffron hover:bg-saffron-dark">Choose Files</Button>
              </div>
              <p className="text-xs text-muted-foreground mt-3">
                📸 Tip: Listings with 5+ photos get 3x more inquiries.
              </p>
            </Step>
          )}

          {step === 5 && (
            <Step title="Your Contact Details" hi="आपका संपर्क">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <Label>Full Name *</Label>
                  <Input
                    value={data.name}
                    onChange={(e) => set("name", e.target.value)}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label>Phone Number *</Label>
                  <Input
                    value={data.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    placeholder="+91"
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label>Email</Label>
                  <Input
                    type="email"
                    value={data.email}
                    onChange={(e) => set("email", e.target.value)}
                    className="mt-2"
                  />
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                By submitting you agree to our Terms & Privacy Policy.
              </p>
            </Step>
          )}

          <div className="flex justify-between mt-8 pt-6 border-t">
            <Button variant="outline" onClick={prev} disabled={step === 1}>
              Back
            </Button>
            {step < 5 ? (
              <Button onClick={next} className="bg-saffron hover:bg-saffron-dark text-white">
                Continue
              </Button>
            ) : (
              <Button
                onClick={submit}
                disabled={submitting}
                className="bg-success hover:bg-success/90 text-white"
              >
                {submitting ? "Submitting…" : "Submit Listing"}
              </Button>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

function Step({ title, hi, children }: { title: string; hi: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-navy">{title}</h2>
      <p className="text-sm font-hindi text-saffron mb-6">{hi}</p>
      {children}
    </div>
  );
}
