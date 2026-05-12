import { Link } from "@tanstack/react-router";
import { BedDouble, Heart, MapPin, Maximize, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Property } from "@/lib/bihar-data";

export function PropertyCard({ property }: { property: Property }) {
  const waText = encodeURIComponent(`Hi, I'm interested in your property: ${property.title} (BiharGhar listing #${property.id})`);
  const waUrl = `https://wa.me/${property.contactPhone.replace(/\D/g, "")}?text=${waText}`;
  return (
    <article className="group bg-card rounded-2xl overflow-hidden border hover:shadow-elegant transition-all duration-300 flex flex-col">
      <Link to="/property/$id" params={{ id: property.id }} className="relative block">
        <img src={property.image} alt={property.title} loading="lazy" className="w-full aspect-[4/3] object-cover group-hover:scale-[1.02] transition-transform duration-500" />
        <div className="absolute top-3 left-3 flex gap-2">
          {property.verified && (
            <span className="bg-white/95 backdrop-blur px-2.5 py-1 rounded-full text-[10px] font-bold text-success uppercase tracking-wider shadow-sm flex items-center gap-1">
              <ShieldCheck className="size-3" /> Verified
            </span>
          )}
          {property.featured && (
            <span className="bg-saffron text-white px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm">Featured</span>
          )}
        </div>
        <button onClick={(e) => e.preventDefault()} aria-label="Save" className="absolute top-3 right-3 size-9 rounded-full bg-white/90 backdrop-blur grid place-items-center hover:bg-white transition-colors">
          <Heart className="size-4 text-navy" />
        </button>
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 to-transparent p-4">
          <div className="text-2xl font-bold text-white drop-shadow">{property.priceLabel}</div>
          <div className="text-[10px] uppercase tracking-wider text-white/70">Posted by {property.postedBy} · {property.postedAt}</div>
        </div>
      </Link>

      <div className="p-5 flex flex-col flex-1">
        <Link to="/property/$id" params={{ id: property.id }}>
          <h3 className="text-base font-bold text-navy line-clamp-1 group-hover:text-saffron transition-colors">{property.title}</h3>
        </Link>
        <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
          <MapPin className="size-3" /> {property.locality}, {property.city}
        </p>

        <div className="flex gap-4 border-t mt-3 pt-3 text-xs">
          <div className="flex items-center gap-1.5"><BedDouble className="size-3.5 text-saffron" /><span className="font-semibold">{property.bhk}</span></div>
          <div className="flex items-center gap-1.5"><Maximize className="size-3.5 text-saffron" /><span className="font-semibold">{property.area} sqft</span></div>
          <div className="ml-auto text-muted-foreground">{property.type.split(" ")[0]}</div>
        </div>

        <div className="mt-4 flex gap-2 mt-auto pt-4">
          <Button asChild className="flex-1 bg-navy hover:bg-navy-light text-white">
            <Link to="/property/$id" params={{ id: property.id }}>Contact {property.postedBy}</Link>
          </Button>
          <a href={waUrl} target="_blank" rel="noopener" aria-label="WhatsApp" className="size-10 grid place-items-center rounded-md bg-success/10 hover:bg-success/20 text-success transition-colors">
            <svg viewBox="0 0 24 24" className="size-5" fill="currentColor"><path d="M17.6 6.3A7.85 7.85 0 0 0 12.05 4a7.95 7.95 0 0 0-6.78 12.07L4 21l5.05-1.32a7.95 7.95 0 0 0 3.8.97h.01a7.95 7.95 0 0 0 7.95-7.94 7.9 7.9 0 0 0-3.21-6.4Zm-5.55 12.21h-.01a6.6 6.6 0 0 1-3.36-.92l-.24-.14-2.99.78.8-2.92-.16-.25a6.6 6.6 0 0 1 10.24-8.13 6.55 6.55 0 0 1 1.93 4.66 6.6 6.6 0 0 1-6.61 6.6Z"/></svg>
          </a>
        </div>
      </div>
    </article>
  );
}
