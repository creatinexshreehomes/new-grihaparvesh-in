import { motion, useReducedMotion } from "framer-motion";

export function FloatingWhatsApp() {
  const url = `https://wa.me/918434945045?text=${encodeURIComponent("Hello Grihaparvesh, I need help finding a property")}`;
  const reduce = useReducedMotion();
  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      initial={reduce ? false : { y: 80, opacity: 0, scale: 0.6 }}
      animate={reduce ? {} : { y: 0, opacity: 1, scale: 1 }}
      transition={{ delay: 1.5, type: "spring", stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      className="fixed bottom-5 right-5 z-50 size-14 rounded-full grid place-items-center shadow-elegant"
      style={{ background: "#25D366", willChange: "transform" }}
    >
      {!reduce && (
        <>
          <span
            className="absolute inset-0 rounded-full"
            style={{ background: "#25D366", animation: "wa-ring 2s ease-out infinite" }}
          />
          <span
            className="absolute inset-0 rounded-full"
            style={{ background: "#25D366", animation: "wa-ring 2s ease-out 1s infinite" }}
          />
        </>
      )}
      <svg viewBox="0 0 24 24" className="size-7 text-white relative z-10" fill="currentColor">
        <path d="M17.6 6.3A7.85 7.85 0 0 0 12.05 4a7.95 7.95 0 0 0-6.78 12.07L4 21l5.05-1.32a7.95 7.95 0 0 0 3.8.97h.01a7.95 7.95 0 0 0 7.95-7.94 7.9 7.9 0 0 0-3.21-6.4Zm-5.55 12.21h-.01a6.6 6.6 0 0 1-3.36-.92l-.24-.14-2.99.78.8-2.92-.16-.25a6.6 6.6 0 0 1 10.24-8.13 6.55 6.55 0 0 1 1.93 4.66 6.6 6.6 0 0 1-6.61 6.6Z" />
      </svg>
      <style>{`@keyframes wa-ring { 0% { transform: scale(1); opacity: 0.6; } 100% { transform: scale(1.7); opacity: 0; } }`}</style>
    </motion.a>
  );
}
