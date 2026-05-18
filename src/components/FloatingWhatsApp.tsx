export function FloatingWhatsApp() {
  const url = `https://wa.me/918434945045?text=${encodeURIComponent("Hello Grihaparvesh, I need help finding a property")}`;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 size-14 rounded-full grid place-items-center shadow-elegant hover:scale-110 transition-transform animate-pulse"
      style={{ background: "#25D366" }}
    >
      <svg viewBox="0 0 24 24" className="size-7 text-white" fill="currentColor">
        <path d="M17.6 6.3A7.85 7.85 0 0 0 12.05 4a7.95 7.95 0 0 0-6.78 12.07L4 21l5.05-1.32a7.95 7.95 0 0 0 3.8.97h.01a7.95 7.95 0 0 0 7.95-7.94 7.9 7.9 0 0 0-3.21-6.4Zm-5.55 12.21h-.01a6.6 6.6 0 0 1-3.36-.92l-.24-.14-2.99.78.8-2.92-.16-.25a6.6 6.6 0 0 1 10.24-8.13 6.55 6.55 0 0 1 1.93 4.66 6.6 6.6 0 0 1-6.61 6.6Z" />
      </svg>
    </a>
  );
}
