"use client";

import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLink =
    "group relative px-3 py-2 rounded-lg text-foreground/80 hover:text-saffron transition-colors";
  const underline =
    "absolute left-3 right-3 -bottom-0.5 h-0.5 bg-saffron origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200";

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

      <motion.nav
        initial={reduce ? false : { y: -68 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
        className={`sticky top-0 z-50 backdrop-blur-md border-b transition-colors duration-300 ${scrolled ? "bg-background shadow-sm" : "bg-background/85"}`}
        style={{ willChange: "transform" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex justify-between items-center gap-4">
          <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <div className="size-10 bg-saffron rounded-lg grid place-items-center text-white font-bold text-xl shadow-elegant">
                गृ
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-lg font-bold tracking-tight text-navy">Grihaparvesh</span>
                <span className="text-[10px] font-hindi text-saffron -mt-0.5">
                  Apna Ghar, Apna Bihar
                </span>
              </div>
            </Link>
          </motion.div>

          <div className="hidden lg:flex gap-1 text-sm font-medium">
            <Link href="/properties?category=buy" className={navLink}>
              Buy
              <span className={underline} />
            </Link>
            <Link href="/properties?category=rent" className={navLink}>
              Rent
              <span className={underline} />
            </Link>
            <Link href="/properties?category=commercial" className={navLink}>
              Commercial
              <span className={underline} />
            </Link>
            <Link href="/pg-hostels" className={navLink}>
              PG / Hostels
              <span className={underline} />
            </Link>
            <Link href="/new-projects" className={navLink}>
              New Projects
              <span className={underline} />
            </Link>
            <Link href="/emi-calculator" className={navLink}>
              EMI
              <span className={underline} />
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link href="/login">Login</Link>
            </Button>
            <motion.div
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2 }}
            >
              <Button asChild className="bg-navy hover:bg-navy-light text-white rounded-full">
                <Link href="/post-property">
                  Post Property <span className="ml-1 text-saffron font-bold">FREE</span>
                </Link>
              </Button>
            </motion.div>
          </div>

          <button className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
              className="lg:hidden border-t bg-background px-4 py-3 flex flex-col gap-1"
            >
              <Link
                href="/properties?category=buy"
                onClick={() => setOpen(false)}
                className="py-2 px-3 rounded-lg hover:bg-muted"
              >
                Buy
              </Link>
              <Link
                href="/properties?category=rent"
                onClick={() => setOpen(false)}
                className="py-2 px-3 rounded-lg hover:bg-muted"
              >
                Rent
              </Link>
              <Link
                href="/properties?category=commercial"
                onClick={() => setOpen(false)}
                className="py-2 px-3 rounded-lg hover:bg-muted"
              >
                Commercial
              </Link>
              <Link
                href="/pg-hostels"
                onClick={() => setOpen(false)}
                className="py-2 px-3 rounded-lg hover:bg-muted"
              >
                PG / Hostels
              </Link>
              <Link
                href="/new-projects"
                onClick={() => setOpen(false)}
                className="py-2 px-3 rounded-lg hover:bg-muted"
              >
                New Projects
              </Link>
              <Link
                href="/emi-calculator"
                onClick={() => setOpen(false)}
                className="py-2 px-3 rounded-lg hover:bg-muted"
              >
                EMI Calculator
              </Link>
              <div className="border-t mt-2 pt-2 flex flex-col gap-2">
                <Button asChild variant="outline">
                  <Link href="/login" onClick={() => setOpen(false)}>
                    Login
                  </Link>
                </Button>
                <Button asChild className="bg-saffron hover:bg-saffron-dark text-white">
                  <Link href="/post-property" onClick={() => setOpen(false)}>
                    Post Property FREE
                  </Link>
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
