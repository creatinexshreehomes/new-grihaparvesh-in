import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, BedDouble, Calendar, Car, ChevronLeft, ChevronRight, Compass, Dumbbell, Layers, MapPin, Maximize, ShieldCheck, Trees, Wifi, Zap } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PropertyCard } from "@/components/PropertyCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PROPERTIES } from "@/lib/bihar-data";

export const Route = createFileRoute("/property/$id")({
  loader: ({ params }) => {
    const property = PROPERTIES.find((p) => p.id === params.id);
    if (!property) throw notFound();
    return { property };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.property.title} — BiharGhar` : "Property Details" },
      { name: "description", content: loaderData?.property.description || "" },
      { property: "og:image", content: loaderData?.property.image },
    ],
  }),
  component: PropertyPage,
  notFoundComponent: () => (
    <div className="min-h-screen grid place-items-center"><p>Property not found.</p></div>
  ),
});

const AMENITY_ICONS: Record<string, typeof Zap> = {
  "Power Backup": Zap, "Lift": Layers, "Gym": Dumbbell, "Garden": Trees, "Park": Trees,
  "WiFi": Wifi, "24x7 Security": ShieldCheck, "Bore Water": Zap, "Water Supply": Zap,
};

function PropertyPage() {
  const { property } = Route.useLoaderData();
  const [imgIdx, setImgIdx] = useState(0);
  const [contact, setContact] = useState({ name: "", phone: "", message: `I'm interested in ${property.title}` });

  const similar = PROPERTIES.filter((p) => p.id !== property.id && p.city === property.city).slice(0, 3);
  const waText = encodeURIComponent(contact.message);
  const waUrl = `https://wa.me/${property.contactPhone.replace(/\D/g, "")}?text=${waText}`;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact.name || !contact.phone) return toast.error("Name and phone are required");
    toast.success("Inquiry sent! The owner will contact you shortly.");
  };

  return (
    <div className="min-h-screen bg-paper">
      <Header />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <Link to="/properties" search={{}} className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-saffron mb-4">
          <ArrowLeft className="size-4" /> Back to listings
        </Link>

        {/* Gallery */}
        <div className="relative rounded-2xl overflow-hidden bg-navy aspect-[16/9] md:aspect-[21/9] mb-6">
          <img src={property.gallery[imgIdx]} alt={property.title} className="w-full h-full object-cover" />
          {property.gallery.length > 1 && (
            <>
              <button onClick={() => setImgIdx((i) => (i - 1 + property.gallery.length) % property.gallery.length)}
                aria-label="Previous" className="absolute left-3 top-1/2 -translate-y-1/2 size-10 rounded-full bg-white/90 grid place-items-center hover:bg-white">
                <ChevronLeft className="size-5" />
              </button>
              <button onClick={() => setImgIdx((i) => (i + 1) % property.gallery.length)}
                aria-label="Next" className="absolute right-3 top-1/2 -translate-y-1/2 size-10 rounded-full bg-white/90 grid place-items-center hover:bg-white">
                <ChevronRight className="size-5" />
              </button>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                {property.gallery.map((_: string, i: number) => (
                  <button key={i} onClick={() => setImgIdx(i)}
                    className={`h-1.5 rounded-full transition-all ${i === imgIdx ? "w-8 bg-saffron" : "w-2 bg-white/60"}`} />
                ))}
              </div>
            </>
          )}
          {property.verified && (
            <span className="absolute top-4 left-4 bg-success text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1">
              <ShieldCheck className="size-3.5" /> Verified
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8">
          <div className="space-y-8">
            {/* Header */}
            <div>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-navy">{property.title}</h1>
                  {property.titleHi && <p className="font-hindi text-muted-foreground mt-1">{property.titleHi}</p>}
                  <p className="flex items-center gap-1 text-sm text-muted-foreground mt-2">
                    <MapPin className="size-4" /> {property.locality}, {property.city}, Bihar — {property.pincode}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-3xl md:text-4xl font-bold text-saffron">{property.priceLabel}</div>
                  <div className="text-xs text-muted-foreground">₹{Math.round(property.price / property.area).toLocaleString("en-IN")} / sqft</div>
                </div>
              </div>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <Stat icon={BedDouble} label="Configuration" value={property.bhk} />
              <Stat icon={Maximize} label="Built-up Area" value={`${property.area} sqft`} />
              <Stat icon={Layers} label="Floor" value={property.floor || "—"} />
              <Stat icon={Compass} label="Facing" value={property.facing || "—"} />
              <Stat icon={Calendar} label="Age" value={property.age || "—"} />
              <Stat icon={Car} label="Parking" value={property.parking || "—"} />
              <Stat icon={ShieldCheck} label="Furnishing" value={property.furnishing} />
              <Stat icon={MapPin} label="Posted By" value={property.postedBy} />
            </div>

            {/* Description */}
            <Section title="About this property">
              <p className="text-muted-foreground leading-relaxed">{property.description}</p>
            </Section>

            {/* Amenities */}
            <Section title="Amenities">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {property.amenities.map((a: string) => {
                  const Icon = AMENITY_ICONS[a] || ShieldCheck;
                  return (
                    <div key={a} className="flex items-center gap-3 bg-card border rounded-xl p-3">
                      <div className="size-9 rounded-lg bg-saffron/10 text-saffron grid place-items-center"><Icon className="size-4" /></div>
                      <span className="text-sm font-medium">{a}</span>
                    </div>
                  );
                })}
              </div>
            </Section>

            {/* Map placeholder */}
            <Section title="Location">
              <div className="aspect-video bg-muted rounded-xl border grid place-items-center text-muted-foreground text-sm">
                <div className="text-center">
                  <MapPin className="size-8 mx-auto mb-2 text-saffron" />
                  <p>{property.locality}, {property.city}, Bihar {property.pincode}</p>
                  <p className="text-xs mt-1">Google Maps integration</p>
                </div>
              </div>
            </Section>
          </div>

          {/* Contact */}
          <div className="space-y-4 lg:sticky lg:top-24 self-start">
            <div className="bg-card border rounded-2xl p-6 shadow-card">
              <div className="flex items-center gap-3 pb-4 border-b">
                <div className="size-12 rounded-full bg-saffron/15 text-saffron grid place-items-center font-bold text-lg">
                  {property.contactName[0]}
                </div>
                <div>
                  <p className="font-bold text-navy">{property.contactName}</p>
                  <p className="text-xs text-muted-foreground">{property.postedBy} · Verified</p>
                </div>
              </div>
              <form onSubmit={submit} className="mt-4 space-y-3">
                <Input placeholder="Your name" value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} />
                <Input placeholder="Phone number" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} />
                <Textarea rows={3} value={contact.message} onChange={(e) => setContact({ ...contact, message: e.target.value })} />
                <Button type="submit" className="w-full bg-saffron hover:bg-saffron-dark text-white">Send Inquiry</Button>
                <Button asChild variant="outline" className="w-full border-success text-success hover:bg-success hover:text-white">
                  <a href={waUrl} target="_blank" rel="noopener">
                    <svg viewBox="0 0 24 24" className="size-4 mr-2" fill="currentColor"><path d="M17.6 6.3A7.85 7.85 0 0 0 12.05 4a7.95 7.95 0 0 0-6.78 12.07L4 21l5.05-1.32a7.95 7.95 0 0 0 3.8.97h.01a7.95 7.95 0 0 0 7.95-7.94 7.9 7.9 0 0 0-3.21-6.4Z"/></svg>
                    WhatsApp Owner
                  </a>
                </Button>
              </form>
            </div>
          </div>
        </div>

        {/* Similar */}
        {similar.length > 0 && (
          <Section title={`More in ${property.city}`}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {similar.map((p) => <PropertyCard key={p.id} property={p} />)}
            </div>
          </Section>
        )}
      </div>
      <Footer />
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="text-xl font-bold text-navy mb-4">{title}</h2>
      {children}
    </section>
  );
}

function Stat({ icon: Icon, label, value }: { icon: typeof BedDouble; label: string; value: string }) {
  return (
    <div className="bg-card border rounded-xl p-3">
      <div className="flex items-center gap-2 text-xs text-muted-foreground"><Icon className="size-3.5 text-saffron" />{label}</div>
      <div className="font-bold text-navy mt-1">{value}</div>
    </div>
  );
}
