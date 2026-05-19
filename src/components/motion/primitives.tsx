import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useInView,
  type Variants,
} from "framer-motion";
import { useEffect, useRef } from "react";

const EASE = [0.25, 0.1, 0.25, 1] as const;
const EASE_IO = [0.4, 0, 0.2, 1] as const;

export function Reveal({
  children,
  delay = 0,
  y = 24,
  x = 0,
  scale,
  duration = 0.5,
  className,
  once = true,
  as: As = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  scale?: number;
  duration?: number;
  className?: string;
  once?: boolean;
  as?: any;
}) {
  const reduce = useReducedMotion();
  const MotionComp = (motion as any)[typeof As === "string" ? As : "div"];
  if (reduce) return <As className={className}>{children}</As>;
  return (
    <MotionComp
      className={className}
      style={{ willChange: "transform, opacity" }}
      initial={{ opacity: 0, y, x, scale: scale ?? 1 }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once, margin: "-80px" }}
      transition={{ duration, ease: EASE, delay }}
    >
      {children}
    </MotionComp>
  );
}

export function Stagger({
  children,
  className,
  stagger = 0.08,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {children}
    </motion.div>
  );
}

export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: EASE } },
};

export function StaggerItem({
  children,
  className,
  variants = itemVariants,
}: {
  children: React.ReactNode;
  className?: string;
  variants?: Variants;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      variants={variants}
      style={{ willChange: "transform, opacity" }}
    >
      {children}
    </motion.div>
  );
}

export function CountUp({
  to,
  duration = 1.5,
  suffix = "",
  prefix = "",
  format,
}: {
  to: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  format?: (n: number) => string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { duration: duration * 1000, bounce: 0 });

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      if (ref.current)
        ref.current.textContent = (format ? format(to) : to.toLocaleString("en-IN")) + suffix;
      return;
    }
    mv.set(to);
  }, [inView, to, reduce, mv, format, suffix]);

  useEffect(() => {
    return spring.on("change", (v) => {
      if (ref.current)
        ref.current.textContent =
          prefix +
          (format ? format(Math.round(v)) : Math.round(v).toLocaleString("en-IN")) +
          suffix;
    });
  }, [spring, suffix, prefix, format]);

  return (
    <span ref={ref}>
      {prefix}0{suffix}
    </span>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, mass: 0.2 });
  return (
    <motion.div
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="fixed top-0 left-0 right-0 h-[3px] z-[9999] pointer-events-none"
      aria-hidden
    >
      <div
        className="h-full w-full"
        style={{ background: "linear-gradient(90deg, #C2522A, #D4A444)" }}
      />
    </motion.div>
  );
}

export function PageTransition({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: EASE_IO }}
    >
      {children}
    </motion.div>
  );
}

export { EASE, EASE_IO };
