"use client";

import Link from "next/link";
import { BedDouble, Heart, MapPin, Maximize, ShieldCheck, Sparkles } from "lucide-react";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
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

const FALLBACK_IMG = "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800";

export function PropertyCard({ property }: { property: DBProperty }) {
  const { user } = useAuth();
  const [saved, setSaved] = useState(false);
  const [heartPop, setHeartPop] = useState(0);
  const reduce = useReducedMotion();
  const img = property.images?.[0] || FALLBACK_IMG;
  const wa = waLink(
    property.contact_phone,
    `Hi, I'm interested in your property: ${property.title} (Grihaparvesh listing #${property.id.slice(0, 8)})`,
  );
  const flood = floodBadge(property.flood_risk);

  const toggleSave = async (e: React.MouseEvent) => {
    e.preventDefault();
    setHeartPop((n) => n + 1);
    if (!user) {
      toast.error("Please log in to save properties");
      return;
    }
    if (saved) {
      await supabase
        .from("saved_properties")
        .delete()
        .eq("user_id", user.id)
        .eq("property_id", property.id);
      setSaved(false);
      toast.success("Removed from saved");
    } else {
      const { error } = await supabase
        .from("saved_properties")
        .insert({ user_id: user.id, property_id: property.id });
      if (error) return toast.error(error.message);
      setSaved(true);
      toast.success("Saved to your wishlist");
    }
  };

  return (
    <motion.article
      whileHover={reduce ? undefined : { y: -6, boxShadow: "0 20px 48px rgba(30, 58, 47, 0.14)" }}
      transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
      style={{ willChange: "transform" }}
      className="group bg-card rounded-2xl overflow-hidden border flex flex-col"
    >
      <Link href={`/property/${property.id}`} className="relative block overflow-hidden">
        <motion.img
          src={img}
          alt={property.title}
          loading="lazy"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = FALLBACK_IMG;
          }}
          whileHover={reduce ? undefined : { scale: 1.06 }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="w-full aspect-[4/3] object-cover"
          style={{ willChange: "transform" }}
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {property.verified && (
            <span className="bg-white/95 backdrop-blur px-2 py-0.5 rounded-full text-[10px] font-bold text-success uppercase tracking-wider shadow-sm flex items-center gap-1">
              <ShieldCheck className="size-3" /> Verified
            </span>
          )}
          {property.featured && (
            <span className="bg-saffron text-white px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm">
              Featured
            </span>
          )}
        </div>
        <motion.button
          onClick={toggleSave}
          aria-label="Save"
          key={heartPop}
          animate={reduce ? undefined : { scale: heartPop ? [1, 1.4, 1] : 1 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
          className="absolute top-3 right-3 size-9 rounded-full bg-white/90 backdrop-blur grid place-items-center hover:bg-white transition-colors"
        >
          <Heart
            className={`size-4 transition-colors ${saved ? "fill-red-500 text-red-500" : "text-navy"}`}
          />
        </motion.button>
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 to-transparent p-4">
          <div className="text-2xl font-bold text-white drop-shadow">{formatPrice(property)}</div>
          <div className="text-[10px] uppercase tracking-wider text-white/70">
            Posted by {property.posted_by}
          </div>
        </div>
      </Link>

      <div className="p-5 flex flex-col flex-1">
        <Link href={`/property/${property.id}`}>
          <h3 className="text-base font-bold text-navy line-clamp-1 group-hover:text-saffron transition-colors">
            {property.title}
          </h3>
        </Link>
        <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
          <MapPin className="size-3" /> {property.locality ? `${property.locality}, ` : ""}
          {property.city}
        </p>

        <div className="flex flex-wrap gap-1.5 mt-2">
          <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${flood.cls}`}>
            {flood.label}
          </span>
          {property.vastu_score && property.vastu_score >= 8 && (
            <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold bg-saffron/15 text-saffron flex items-center gap-1">
              <Sparkles className="size-2.5" /> Vastu ✓ {property.vastu_score}/10
            </span>
          )}
        </div>

        <div className="flex gap-4 border-t mt-3 pt-3 text-xs">
          <div className="flex items-center gap-1.5">
            <BedDouble className="size-3.5 text-saffron" />
            <span className="font-semibold">{bhkLabel(property)}</span>
          </div>
          {property.area_sqft && (
            <div className="flex items-center gap-1.5">
              <Maximize className="size-3.5 text-saffron" />
              <span className="font-semibold">{property.area_sqft} sqft</span>
            </div>
          )}
          <div className="ml-auto text-muted-foreground">
            {typeLabel(property.type).split(" ")[0]}
          </div>
        </div>

        <div className="mt-4 flex gap-2 mt-auto pt-4">
          <Button asChild className="flex-1 bg-navy hover:bg-navy-light text-white">
            <Link href={`/property/${property.id}`}>Contact</Link>
          </Button>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="size-10 grid place-items-center rounded-md bg-success/10 hover:bg-success/20 text-success transition-colors"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="currentColor">
              <path d="M17.6 6.3A7.85 7.85 0 0 0 12.05 4a7.95 7.95 0 0 0-6.78 12.07L4 21l5.05-1.32a7.95 7.95 0 0 0 3.8.97h.01a7.95 7.95 0 0 0 7.95-7.94 7.9 7.9 0 0 0-3.21-6.4Zm-5.55 12.21h-.01a6.6 6.6 0 0 1-3.36-.92l-.24-.14-2.99.78.8-2.92-.16-.25a6.6 6.6 0 0 1 10.24-8.13 6.55 6.55 0 0 1 1.93 4.66 6.6 6.6 0 0 1-6.61 6.6Z" />
            </svg>
          </a>
        </div>
      </div>
    </motion.article>
  );
}
