"use client";

import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Calculator,
  GraduationCap,
  HandshakeIcon,
  MapPin,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import heroImg from "@/assets/hero-patna.jpg";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SearchBar } from "@/components/SearchBar";
import { PropertyCard } from "@/components/PropertyCard";
import { Ticker } from "@/components/motion/Ticker";
import { Reveal, Stagger, StaggerItem, CountUp } from "@/components/motion/primitives";
import { POPULAR_CITIES } from "@/lib/bihar-data";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import type { DBProperty } from "@/lib/property-helpers";

const EASE = [0.25, 0.1, 0.25, 1] as const;

export default function HomePage() {
  const [featured, setFeatured] = useState<DBProperty[]>([]);
  const [recent, setRecent] = useState<DBProperty[]>([]);
  const reduce = useReducedMotion();

  useEffect(() => {
    Promise.all([
      supabase.from("properties").select("*").eq("status", "active").eq("featured", true).limit(6),
      supabase
        .from("properties")
        .select("*")
        .eq("status", "active")
        .order("created_at", { ascending: false })
        .limit(8),
    ]).then(([f, r]) => {
      setFeatured(f.data || []);
      setRecent(r.data || []);
    });
  }, []);

  const ctaRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: ctaScroll } = useScroll({
    target: ctaRef,
    offset: ["start end", "end start"],
  });
  const ctaY = useTransform(ctaScroll, [0, 1], [15, -15]);

  return (
    <div className="min-h-screen bg-paper">
      <Header />

      {/* Hero */}
      <section className="relative min-h-[600px] flex items-center overflow-hidden">
        <motion.img
          src={typeof heroImg === "string" ? heroImg : heroImg.src}
          alt="Patna skyline"
          width={1920}
          height={1080}
          className="absolute inset-0 w-full h-full object-cover"
          initial={reduce ? false : { scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          style={{ willChange: "transform" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/60 to-navy/30" />
        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 py-20 z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="inline-flex items-center gap-2 bg-saffron/15 backdrop-blur border border-saffron/30 px-4 py-1.5 rounded-full text-saffron text-xs font-semibold mb-6"
            >
              <Sparkles className="size-3.5" /> Bihar's #1 Property Portal
            </motion.div>
            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.15 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight"
            >
              Find your <span className="text-saffron">Sapno ka Ghar</span>
              <br />
              in the heart of Bihar
            </motion.h1>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.25 }}
              className="mt-5 text-white/80 text-base sm:text-lg max-w-xl"
            >
              <span className="font-hindi">बिहार का सबसे भरोसेमंद रियल एस्टेट पोर्टल।</span> From
              Patna's luxury apartments to Gaya's residential plots — all verified.
            </motion.p>
          </div>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: EASE, delay: 0.35 }}
            className="mt-10 max-w-5xl"
          >
            <SearchBar />
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-10 relative z-20">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.1, delayChildren: 0.5 } },
          }}
          className="bg-card border rounded-2xl shadow-elegant grid grid-cols-2 md:grid-cols-4 gap-4 p-6 md:p-8"
        >
          {[
            { num: 50000, suffix: "+", label: "Active Listings" },
            { num: 38, suffix: "", label: "Bihar Districts" },
            { num: 100, suffix: "%", label: "Verified" },
            { num: 0, suffix: "", label: "Brokerage", textOverride: "Zero" },
          ].map((s, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 16 },
                show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
              }}
              className={`text-center ${i > 0 ? "md:border-l" : ""}`}
            >
              <div className="text-2xl md:text-3xl font-bold text-navy">
                {s.textOverride ? s.textOverride : <CountUp to={s.num} suffix={s.suffix} />}
              </div>
              <div className="text-[11px] md:text-xs text-muted-foreground uppercase tracking-widest mt-1">
                {s.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Ticker */}
      <div className="mt-10">
        <Ticker />
      </div>

      {/* Featured */}
      <Section
        eyebrow="Featured"
        title="Premium Residencies in Bihar"
        subtitle="Hand-picked listings from top neighborhoods"
        action={
          <Link
            href="/properties"
            className="text-navy font-semibold flex items-center gap-1 hover:text-saffron text-sm"
          >
            View all <ArrowRight className="size-4" />
          </Link>
        }
      >
        <Stagger stagger={0.08} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((p) => (
            <StaggerItem key={p.id}>
              <PropertyCard property={p} />
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* Cities */}
      <section className="bg-navy py-20 mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <Reveal x={-20} y={0} duration={0.4}>
              <span className="text-saffron text-sm font-bold uppercase tracking-widest">
                Popular Localities
              </span>
            </Reveal>
            <Reveal delay={0.1} duration={0.5} y={24}>
              <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
                Explore Bihar's hottest markets
              </h2>
            </Reveal>
            <Reveal delay={0.2} duration={0.4} y={0}>
              <p className="text-white/60 mt-2 font-hindi text-sm">बिहार के लोकप्रिय शहर</p>
            </Reveal>
          </div>
          <Stagger stagger={0.07} className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {POPULAR_CITIES.map((c) => (
              <StaggerItem
                key={c.name}
                variants={{
                  hidden: { opacity: 0, scale: 0.93 },
                  show: { opacity: 1, scale: 1, transition: { duration: 0.45, ease: EASE } },
                }}
              >
                <motion.div
                  whileHover={reduce ? undefined : { scale: 1.03 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="group"
                  style={{ willChange: "transform" }}
                >
                  <Link
                    href={`/properties?city=${c.name}`}
                    className="relative block aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 hover:border-saffron/50 transition-colors"
                  >
                    <motion.img
                      src={typeof c.image === "string" ? c.image : c.image.src}
                      alt={c.name}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover"
                      whileHover={reduce ? undefined : { scale: 1.08 }}
                      transition={{ duration: 0.5, ease: EASE }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent group-hover:from-navy group-hover:via-navy/55 transition-all duration-300" />
                    <motion.div
                      className="absolute bottom-0 inset-x-0 p-4 text-white"
                      whileHover={reduce ? undefined : { y: -3 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="flex items-center gap-1 text-[10px] uppercase tracking-widest opacity-70">
                        <MapPin className="size-3" /> Bihar
                      </div>
                      <h3 className="text-xl font-bold mt-1">{c.name}</h3>
                      <p className="text-[11px] font-hindi text-saffron">{c.nameHi}</p>
                      <p className="text-xs text-white/70 mt-1">
                        {c.count.toLocaleString("en-IN")}+ properties
                      </p>
                    </motion.div>
                  </Link>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Why Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-14">
          <Reveal x={0} y={0} duration={0.4}>
            <span className="text-saffron text-sm font-bold uppercase tracking-widest">
              Why Grihaparvesh?
            </span>
          </Reveal>
          <Reveal delay={0.1} duration={0.5} y={24}>
            <h2 className="text-3xl md:text-4xl font-bold text-navy mt-2">
              Built for Bihar, by locals who know
            </h2>
          </Reveal>
          <Reveal delay={0.2} duration={0.4} y={0}>
            <p className="text-muted-foreground mt-2 font-hindi text-sm">क्यों चुनें गृहप्रवेश?</p>
          </Reveal>
        </div>
        <Stagger stagger={0.1} className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            {
              Icon: ShieldCheck,
              title: "Verified Listings",
              hi: "सत्यापित",
              desc: "Every property checked & verified before listing.",
            },
            {
              Icon: Wallet,
              title: "Zero Brokerage",
              hi: "शून्य दलाली",
              desc: "Direct owner contact. No middlemen, no extra fees.",
            },
            {
              Icon: BadgeCheck,
              title: "Local Experts",
              hi: "स्थानीय विशेषज्ञ",
              desc: "Bihar-specific knowledge of circle rates & laws.",
            },
            {
              Icon: HandshakeIcon,
              title: "Free Posting",
              hi: "मुफ्त पोस्टिंग",
              desc: "List unlimited properties at zero cost, forever.",
            },
          ].map((f) => (
            <StaggerItem
              key={f.title}
              variants={{
                hidden: { opacity: 0, y: 28 },
                show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
              }}
            >
              <motion.div
                whileHover={reduce ? undefined : { y: -5, borderColor: "rgba(255,107,53,0.5)" }}
                transition={{ duration: 0.3, ease: EASE }}
                className="bg-card border rounded-2xl p-6 h-full"
                style={{ willChange: "transform" }}
              >
                <motion.div
                  whileHover={reduce ? undefined : { rotate: 5, scale: 1.1, y: [0, -4, 0] }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="size-12 rounded-xl bg-saffron/10 text-saffron grid place-items-center mb-4"
                >
                  <f.Icon className="size-6" />
                </motion.div>
                <h3 className="font-bold text-navy">{f.title}</h3>
                <p className="text-[11px] font-hindi text-saffron">{f.hi}</p>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{f.desc}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Recent listings */}
      <Section
        eyebrow="Just Posted"
        title="Recent Listings in Bihar"
        subtitle="Fresh properties added this week"
      >
        <Stagger stagger={0.09} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {recent.map((p) => (
            <StaggerItem key={p.id}>
              <PropertyCard property={p} />
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* Quick links */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-10">
        <Stagger stagger={0.1} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StaggerItem>
            <QuickLink
              to="/pg-hostels"
              Icon={GraduationCap}
              title="PG / Hostels"
              hi="पीजी और हॉस्टल"
              desc="Affordable stays for students in Patna"
            />
          </StaggerItem>
          <StaggerItem>
            <QuickLink
              to="/new-projects"
              Icon={Building2}
              title="New Projects"
              hi="नई परियोजनाएं"
              desc="Upcoming builder projects across Bihar"
            />
          </StaggerItem>
          <StaggerItem>
            <QuickLink
              to="/emi-calculator"
              Icon={Calculator}
              title="EMI Calculator"
              hi="ईएमआई कैलकुलेटर"
              desc="Plan your home loan in seconds"
            />
          </StaggerItem>
        </Stagger>
      </section>

      {/* CTA */}
      <section ref={ctaRef} className="max-w-7xl mx-auto px-4 sm:px-6 mt-16">
        <div className="bg-saffron rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
          <motion.div
            style={{ y: ctaY }}
            className="absolute -top-24 -right-24 size-72 rounded-full bg-white/10"
          />
          <motion.div
            style={{ y: ctaY }}
            className="absolute -bottom-16 -left-16 size-56 rounded-full bg-black/10"
          />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <Reveal duration={0.5} y={20}>
              <div>
                <h2 className="text-2xl md:text-4xl font-bold leading-tight">
                  Have a property to sell or rent?
                </h2>
                <p className="font-hindi text-white/90 mt-1">
                  क्या आपके पास बेचने या किराए पर देने के लिए संपत्ति है?
                </p>
                <p className="mt-3 text-white/90 max-w-md">
                  Post your listing in 2 minutes. Reach 5 lakh+ buyers across Bihar. 100% Free.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.2} duration={0.4} y={0} scale={0.95}>
              <motion.div
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2 }}
              >
                <Button
                  asChild
                  size="lg"
                  className="bg-navy hover:bg-navy-light text-white rounded-full px-8 h-14 text-base self-start md:self-center"
                >
                  <Link href="/post-property">
                    Post Property FREE <ArrowRight className="ml-2 size-4" />
                  </Link>
                </Button>
              </motion.div>
            </Reveal>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function Section({
  eyebrow,
  title,
  subtitle,
  action,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
      <div className="flex flex-wrap justify-between items-end gap-4 mb-8">
        <div>
          <Reveal x={-20} y={0} duration={0.4}>
            <span className="text-saffron text-sm font-bold uppercase tracking-widest">
              {eyebrow}
            </span>
          </Reveal>
          <Reveal delay={0.1} duration={0.5} y={24}>
            <h2 className="text-2xl md:text-3xl font-bold text-navy mt-1">{title}</h2>
          </Reveal>
          {subtitle && (
            <Reveal delay={0.2} duration={0.4} y={0}>
              <p className="text-muted-foreground text-sm mt-1">{subtitle}</p>
            </Reveal>
          )}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

function QuickLink({
  to,
  Icon,
  title,
  hi,
  desc,
}: {
  to: string;
  Icon: typeof GraduationCap;
  title: string;
  hi: string;
  desc: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: EASE }}
      style={{ willChange: "transform" }}
    >
      <Link
        href={to}
        className="group bg-card border rounded-2xl p-6 hover:shadow-elegant hover:border-saffron/30 transition-all flex items-start gap-4"
      >
        <div className="size-12 rounded-xl bg-navy text-white grid place-items-center group-hover:bg-saffron transition-colors shrink-0">
          <Icon className="size-6" />
        </div>
        <div>
          <h3 className="font-bold text-navy">{title}</h3>
          <p className="text-[11px] font-hindi text-saffron">{hi}</p>
          <p className="text-sm text-muted-foreground mt-1">{desc}</p>
        </div>
      </Link>
    </motion.div>
  );
}
