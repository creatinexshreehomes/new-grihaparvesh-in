"use client";

import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone, Twitter } from "lucide-react";
import { motion } from "framer-motion";

const colVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as any } },
};

export function Footer() {
  return (
    <footer className="bg-[oklch(0.15_0.03_257)] text-white pt-16 pb-8 mt-20">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
        className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-5 gap-8"
      >
        <motion.div variants={colVariants} className="col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="size-9 bg-saffron rounded-lg grid place-items-center font-bold">गृ</div>
            <div>
              <div className="font-bold text-lg">Grihaparvesh</div>
              <div className="text-[10px] text-saffron -mt-1">Apna Ghar, Apna Bihar</div>
            </div>
          </div>
          <p className="text-sm text-white/60 leading-relaxed mb-4 max-w-sm">
            Bihar's most trusted real estate portal — grihaparvesh.in. Find verified properties
            across 38 districts, from Patna apartments to Gaya plots.
          </p>
          <div className="flex gap-3">
            {[Facebook, Instagram, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="social"
                className="size-9 rounded-lg bg-white/5 border border-white/10 grid place-items-center hover:bg-saffron hover:border-saffron transition-colors"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div variants={colVariants}>
          <h4 className="font-semibold mb-4 text-sm">Popular Cities</h4>
          <ul className="space-y-2 text-sm text-white/60">
            <li>
              <Link href="/properties?city=Patna" className="hover:text-saffron">
                Patna Properties
              </Link>
            </li>
            <li>
              <Link href="/properties?city=Gaya" className="hover:text-saffron">
                Gaya Real Estate
              </Link>
            </li>
            <li>
              <Link href="/properties?city=Muzaffarpur" className="hover:text-saffron">
                Muzaffarpur Flats
              </Link>
            </li>
            <li>
              <Link href="/properties?city=Bhagalpur" className="hover:text-saffron">
                Bhagalpur Land
              </Link>
            </li>
            <li>
              <Link href="/properties?city=Darbhanga" className="hover:text-saffron">
                Darbhanga Houses
              </Link>
            </li>
          </ul>
        </motion.div>

        <motion.div variants={colVariants}>
          <h4 className="font-semibold mb-4 text-sm">Quick Links</h4>
          <ul className="space-y-2 text-sm text-white/60">
            <li>
              <Link href="/post-property" className="hover:text-saffron">
                Post Property Free
              </Link>
            </li>
            <li>
              <Link href="/pg-hostels" className="hover:text-saffron">
                PG / Hostels
              </Link>
            </li>
            <li>
              <Link href="/new-projects" className="hover:text-saffron">
                New Projects
              </Link>
            </li>
            <li>
              <Link href="/emi-calculator" className="hover:text-saffron">
                EMI Calculator
              </Link>
            </li>
            <li>
              <Link href="/login" className="hover:text-saffron">
                Login / Sign Up
              </Link>
            </li>
          </ul>
        </motion.div>

        <motion.div variants={colVariants}>
          <h4 className="font-semibold mb-4 text-sm">Contact</h4>
          <ul className="space-y-3 text-sm text-white/60">
            <li className="flex items-start gap-2">
              <MapPin className="size-4 mt-0.5 shrink-0 text-saffron" />
              <span>Maurya Lok Complex, Dak Bungalow Rd, Patna 800001</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4 text-saffron" />
              <span>+91 84349 45045</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-4 text-saffron" />
              <span>support@grihaparvesh.in</span>
            </li>
          </ul>
        </motion.div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between text-xs text-white/50 gap-3">
        <p>
          © 2026 Grihaparvesh Properties Pvt Ltd. All rights reserved.{" "}
          <span className="font-hindi">सभी अधिकार सुरक्षित।</span>
        </p>
        <div className="flex gap-5">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}
