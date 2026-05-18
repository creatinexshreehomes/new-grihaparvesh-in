import { Link } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="bg-navy text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-9 flex justify-between items-center">
          <div className="hidden sm:flex items-center gap-3 opacity-80">
            <Phone className="size-3" />
            <span>+91 84349 45045</span>
            <span className="opacity-40">|</span>
            <span>Patna Helpline | grihaparvesh.in</span>
          </div>
          <div className="flex gap-3 ml-auto">
            <button className="opacity-70 hover:opacity-100 font-hindi">हिन्दी</button>
            <span className="opacity-30">|</span>
            <button className="font-semibold">English</button>
          </div>
        </div>
      </div>

      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex justify-between items-center gap-4">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="size-10 bg-saffron rounded-lg grid place-items-center text-white font-bold text-xl shadow-elegant">
              गृ
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-lg font-bold tracking-tight text-navy">Grihaparvesh</span>
              <span className="text-[10px] font-hindi text-saffron -mt-0.5">Apna Ghar, Apna Bihar</span>
            </div>
          </Link>

          <div className="hidden lg:flex gap-1 text-sm font-medium">
            <Link to="/properties" search={{ category: "buy" }} className="px-3 py-2 rounded-lg hover:bg-muted text-foreground/80 hover:text-saffron transition-colors">Buy</Link>
            <Link to="/properties" search={{ category: "rent" }} className="px-3 py-2 rounded-lg hover:bg-muted text-foreground/80 hover:text-saffron transition-colors">Rent</Link>
            <Link to="/properties" search={{ category: "commercial" }} className="px-3 py-2 rounded-lg hover:bg-muted text-foreground/80 hover:text-saffron transition-colors">Commercial</Link>
            <Link to="/pg-hostels" className="px-3 py-2 rounded-lg hover:bg-muted text-foreground/80 hover:text-saffron transition-colors">PG / Hostels</Link>
            <Link to="/new-projects" className="px-3 py-2 rounded-lg hover:bg-muted text-foreground/80 hover:text-saffron transition-colors">New Projects</Link>
            <Link to="/emi-calculator" className="px-3 py-2 rounded-lg hover:bg-muted text-foreground/80 hover:text-saffron transition-colors">EMI</Link>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link to="/login">Login</Link>
            </Button>
            <Button asChild className="bg-navy hover:bg-navy-light text-white rounded-full">
              <Link to="/post-property">Post Property <span className="ml-1 text-saffron font-bold">FREE</span></Link>
            </Button>
          </div>

          <button className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden border-t bg-background px-4 py-3 flex flex-col gap-1">
            <Link to="/properties" search={{ category: "buy" }} onClick={() => setOpen(false)} className="py-2 px-3 rounded-lg hover:bg-muted">Buy</Link>
            <Link to="/properties" search={{ category: "rent" }} onClick={() => setOpen(false)} className="py-2 px-3 rounded-lg hover:bg-muted">Rent</Link>
            <Link to="/properties" search={{ category: "commercial" }} onClick={() => setOpen(false)} className="py-2 px-3 rounded-lg hover:bg-muted">Commercial</Link>
            <Link to="/pg-hostels" onClick={() => setOpen(false)} className="py-2 px-3 rounded-lg hover:bg-muted">PG / Hostels</Link>
            <Link to="/new-projects" onClick={() => setOpen(false)} className="py-2 px-3 rounded-lg hover:bg-muted">New Projects</Link>
            <Link to="/emi-calculator" onClick={() => setOpen(false)} className="py-2 px-3 rounded-lg hover:bg-muted">EMI Calculator</Link>
            <div className="border-t mt-2 pt-2 flex flex-col gap-2">
              <Button asChild variant="outline"><Link to="/login" onClick={() => setOpen(false)}>Login</Link></Button>
              <Button asChild className="bg-saffron hover:bg-saffron-dark text-white"><Link to="/post-property" onClick={() => setOpen(false)}>Post Property FREE</Link></Button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
