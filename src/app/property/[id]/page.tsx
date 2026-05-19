"use client";

import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import {
  ArrowLeft,
  BedDouble,
  CheckCircle2,
  MapPin,
  Maximize,
  Phone,
  Share2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/use-auth";
import {
  bhkLabel,
  floodBadge,
  formatPrice,
  typeLabel,
  waLink,
  type DBProperty,
} from "@/lib/property-helpers";

const FALLBACK = "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200";

export default function PropertyDetail() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuth();
  const [property, setProperty] = useState<DBProperty | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    supabase
      .from("properties")
      .select("*")
      .eq("id", id)
      .maybeSingle()
      .then(({ data, error }) => {
        if (error) toast.error(error.message);
        setProperty(data);
        setLoading(false);
        if (data) {
          supabase.rpc("increment_views", { prop_id: id });
          // Recently viewed
          try {
            const recent = JSON.parse(localStorage.getItem("recently_viewed") || "[]") as string[];
            const next = [id, ...recent.filter((x) => x !== id)].slice(0, 5);
            localStorage.setItem("recently_viewed", JSON.stringify(next));
          } catch {
            /* ignore */
          }
        }
      });
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-paper">
        <Header />
        <div className="max-w-7xl mx-auto px-4 py-8 space-y-4">
          <Skeleton className="h-96 w-full rounded-2xl" />
          <Skeleton className="h-12 w-2/3" />
          <Skeleton className="h-40 w-full" />
        </div>
        <Footer />
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-paper">
        <Header />
        <div className="max-w-2xl mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold text-navy">Property not found</h1>
          <Button
            className="mt-6 bg-saffron hover:bg-saffron-dark text-white"
            onClick={() => router.push("/properties")}
          >
            <ArrowLeft className="size-4 mr-2" /> Back to listings
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  const images = property.images && property.images.length > 0 ? property.images : [FALLBACK];
  const flood = floodBadge(property.flood_risk);

  return (
    <div className="min-h-screen bg-paper">
      <Header />

      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 text-xs text-muted-foreground">
        <Link href="/" className="hover:text-saffron">
          Home
        </Link>{" "}
        ›{" "}
        <Link href={`/properties?city=${property.city}`} className="hover:text-saffron">
          {property.city}
        </Link>{" "}
        › <span className="capitalize">{property.purpose}</span> ›{" "}
        <span className="text-navy font-semibold">{property.title}</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8">
        <div>
          {/* Gallery */}
          <div className="rounded-2xl overflow-hidden bg-card border">
            <img
              src={images[activeImg]}
              alt={property.title}
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = FALLBACK;
              }}
              className="w-full aspect-[16/10] object-cover"
            />
            {images.length > 1 && (
              <div className="flex gap-2 p-3 overflow-x-auto">
                {images.map((src, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`shrink-0 size-20 rounded-lg overflow-hidden border-2 ${activeImg === i ? "border-saffron" : "border-transparent"}`}
                  >
                    <img src={src} alt="" className="size-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Title + Price */}
          <div className="bg-card border rounded-2xl p-6 mt-4">
            <div className="flex flex-wrap gap-2 mb-2">
              {property.verified && (
                <span className="bg-success/10 text-success px-2.5 py-1 rounded-full text-[10px] font-bold uppercase flex items-center gap-1">
                  <ShieldCheck className="size-3" /> Verified
                </span>
              )}
              {property.featured && (
                <span className="bg-saffron text-white px-2.5 py-1 rounded-full text-[10px] font-bold uppercase">
                  Featured
                </span>
              )}
              <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold ${flood.cls}`}>
                {flood.label}
              </span>
              {property.vastu_score && property.vastu_score >= 8 && (
                <span className="text-[10px] px-2.5 py-1 rounded-full font-bold bg-saffron/15 text-saffron flex items-center gap-1">
                  <Sparkles className="size-3" /> Vastu Score {property.vastu_score}/10
                </span>
              )}
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-navy">{property.title}</h1>
            <p className="text-muted-foreground flex items-center gap-1 mt-1">
              <MapPin className="size-4" /> {property.locality}, {property.city},{" "}
              {property.district}
              {property.pincode ? ` - ${property.pincode}` : ""}
            </p>

            <div className="flex flex-wrap items-end gap-6 mt-4 pt-4 border-t">
              <div>
                <div className="text-3xl font-bold text-saffron">{formatPrice(property)}</div>
                <div className="text-xs text-muted-foreground">
                  {property.area_sqft
                    ? `₹${Math.round(property.price / property.area_sqft)}/sqft`
                    : ""}
                </div>
              </div>
              <div className="flex gap-6 ml-auto">
                <Stat label="BHK" value={bhkLabel(property)} Icon={BedDouble} />
                {property.area_sqft && (
                  <Stat label="Area" value={`${property.area_sqft} sqft`} Icon={Maximize} />
                )}
                <Stat label="Type" value={typeLabel(property.type)} Icon={ShieldCheck} />
              </div>
            </div>
          </div>

          {/* Flood warning banner */}
          {(property.flood_risk === "high" || property.flood_risk === "medium") && (
            <div
              className={`mt-4 rounded-2xl p-4 border-2 ${property.flood_risk === "high" ? "bg-red-50 border-red-300 text-red-900" : "bg-amber-50 border-amber-300 text-amber-900"}`}
            >
              <p className="font-bold">⚠️ Flood Risk Notice</p>
              <p className="text-sm mt-1">
                This area has a {property.flood_risk} historical flood risk. Consider checking
                elevation, drainage, and monsoon-season records before finalizing.
              </p>
            </div>
          )}

          {/* Specs */}
          <div className="bg-card border rounded-2xl p-6 mt-4">
            <h2 className="text-xl font-bold text-navy mb-4">Property Details</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
              <Spec label="Furnishing" value={property.furnishing} />
              <Spec
                label="Floor"
                value={
                  property.floor_no != null
                    ? `${property.floor_no} of ${property.total_floors ?? "—"}`
                    : null
                }
              />
              <Spec label="Facing" value={property.facing} />
              <Spec
                label="Age"
                value={property.age_years != null ? `${property.age_years} years` : null}
              />
              <Spec label="Parking" value={property.parking ? "Yes" : "No"} />
              <Spec label="RERA" value={property.rera_number} />
              <Spec label="Posted by" value={property.posted_by} />
              <Spec label="Views" value={String(property.views ?? 0)} />
            </div>
          </div>

          {/* Description */}
          {property.description && (
            <div className="bg-card border rounded-2xl p-6 mt-4">
              <h2 className="text-xl font-bold text-navy mb-3">Description</h2>
              <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                {property.description}
              </p>
            </div>
          )}

          {/* Amenities */}
          {property.amenities && property.amenities.length > 0 && (
            <div className="bg-card border rounded-2xl p-6 mt-4">
              <h2 className="text-xl font-bold text-navy mb-4">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {property.amenities.map((a) => (
                  <div key={a} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="size-4 text-success" /> <span>{a}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Share */}
          <div className="bg-card border rounded-2xl p-6 mt-4 flex items-center gap-3">
            <span className="font-semibold text-navy">Share:</span>
            <a
              href={waLink(
                property.contact_phone,
                `Check out this property on Grihaparvesh: ${property.title}`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-success/10 text-success text-sm font-semibold"
            >
              WhatsApp
            </a>
            <button
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                toast.success("Link copied!");
              }}
              className="px-3 py-1.5 rounded-lg bg-muted text-foreground text-sm font-semibold inline-flex items-center gap-1"
            >
              <Share2 className="size-3.5" /> Copy Link
            </button>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4 lg:sticky lg:top-24 self-start">
          <ContactForm property={property} />
          <SiteVisitForm property={property} />
          <SaveButton propertyId={property.id} userId={user?.id} />
        </div>
      </div>

      <Footer />
    </div>
  );
}

function Stat({ label, value, Icon }: { label: string; value: string; Icon: typeof BedDouble }) {
  return (
    <div className="flex items-center gap-2">
      <Icon className="size-5 text-saffron" />
      <div>
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className="font-bold text-navy text-sm">{value}</div>
      </div>
    </div>
  );
}

function Spec({ label, value }: { label: string; value: string | null | undefined }) {
  return (
    <div>
      <div className="text-xs text-muted-foreground uppercase tracking-wider">{label}</div>
      <div className="font-semibold text-navy capitalize">{value || "—"}</div>
    </div>
  );
}

function ContactForm({ property }: { property: DBProperty }) {
  const [data, setData] = useState({
    name: "",
    phone: "",
    email: "",
    message: `I'm interested in ${property.title}`,
  });
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!data.name || !data.phone) return toast.error("Name and phone required");
    setSubmitting(true);
    const { error } = await supabase.from("leads").insert({
      property_id: property.id,
      buyer_name: data.name,
      buyer_phone: data.phone,
      buyer_email: data.email || null,
      message: data.message,
    });
    setSubmitting(false);
    if (error) return toast.error(error.message);
    toast.success("Enquiry sent! The owner will contact you shortly.");
    setData({ ...data, name: "", phone: "", email: "", message: "" });
  };

  return (
    <form onSubmit={submit} className="bg-card border rounded-2xl p-5">
      <h3 className="font-bold text-navy">Contact {property.posted_by}</h3>
      <p className="text-xs text-muted-foreground">{property.contact_name}</p>
      <div className="space-y-3 mt-4">
        <Input
          placeholder="Your name *"
          value={data.name}
          onChange={(e) => setData({ ...data, name: e.target.value })}
        />
        <Input
          placeholder="Phone *"
          value={data.phone}
          onChange={(e) => setData({ ...data, phone: e.target.value })}
        />
        <Input
          type="email"
          placeholder="Email (optional)"
          value={data.email}
          onChange={(e) => setData({ ...data, email: e.target.value })}
        />
        <Textarea
          rows={3}
          placeholder="Message"
          value={data.message}
          onChange={(e) => setData({ ...data, message: e.target.value })}
        />
        <Button
          type="submit"
          disabled={submitting}
          className="w-full bg-saffron hover:bg-saffron-dark text-white"
        >
          {submitting ? "Sending…" : "Send Enquiry"}
        </Button>
        {property.contact_phone && (
          <a
            href={`tel:${property.contact_phone}`}
            className="block text-center w-full py-2.5 rounded-md border font-semibold text-sm hover:bg-muted"
          >
            <Phone className="inline size-3.5 mr-1" /> Call {property.contact_phone}
          </a>
        )}
      </div>
    </form>
  );
}

function SiteVisitForm({ property }: { property: DBProperty }) {
  const [data, setData] = useState({ name: "", phone: "", date: "", time: "10:00 AM" });
  const [open, setOpen] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!data.name || !data.phone || !data.date) return toast.error("All fields required");
    const { error } = await supabase.from("site_visits").insert({
      property_id: property.id,
      visitor_name: data.name,
      visitor_phone: data.phone,
      scheduled_date: data.date,
      scheduled_time: data.time,
    });
    if (error) return toast.error(error.message);
    toast.success("Site visit requested! You'll get a confirmation soon.");
    setOpen(false);
  };

  if (!open)
    return (
      <Button onClick={() => setOpen(true)} variant="outline" className="w-full h-11">
        📅 Schedule Site Visit
      </Button>
    );

  return (
    <form onSubmit={submit} className="bg-card border rounded-2xl p-5 space-y-3">
      <h3 className="font-bold text-navy">Schedule Site Visit</h3>
      <Input
        placeholder="Your name"
        value={data.name}
        onChange={(e) => setData({ ...data, name: e.target.value })}
      />
      <Input
        placeholder="Phone"
        value={data.phone}
        onChange={(e) => setData({ ...data, phone: e.target.value })}
      />
      <div className="grid grid-cols-2 gap-2">
        <div>
          <Label className="text-xs">Date</Label>
          <Input
            type="date"
            value={data.date}
            onChange={(e) => setData({ ...data, date: e.target.value })}
          />
        </div>
        <div>
          <Label className="text-xs">Time</Label>
          <select
            value={data.time}
            onChange={(e) => setData({ ...data, time: e.target.value })}
            className="w-full h-9 px-2 border rounded-md bg-background text-sm"
          >
            {["10:00 AM", "12:00 PM", "2:00 PM", "4:00 PM", "6:00 PM"].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="flex gap-2">
        <Button type="submit" className="flex-1 bg-navy hover:bg-navy-light text-white">
          Confirm Visit
        </Button>
        <Button type="button" variant="outline" onClick={() => setOpen(false)}>
          Cancel
        </Button>
      </div>
    </form>
  );
}

function SaveButton({ propertyId, userId }: { propertyId: string; userId: string | undefined }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!userId) return;
    supabase
      .from("saved_properties")
      .select("property_id")
      .eq("user_id", userId)
      .eq("property_id", propertyId)
      .maybeSingle()
      .then(({ data }) => setSaved(!!data));
  }, [userId, propertyId]);

  const toggle = async () => {
    if (!userId) return toast.error("Please log in to save properties");
    if (saved) {
      await supabase
        .from("saved_properties")
        .delete()
        .eq("user_id", userId)
        .eq("property_id", propertyId);
      setSaved(false);
      toast.success("Removed from saved");
    } else {
      const { error } = await supabase
        .from("saved_properties")
        .insert({ user_id: userId, property_id: propertyId });
      if (error) return toast.error(error.message);
      setSaved(true);
      toast.success("Saved!");
    }
  };

  return (
    <Button onClick={toggle} variant="outline" className="w-full h-11">
      {saved ? "❤️ Saved" : "🤍 Save Property"}
    </Button>
  );
}
