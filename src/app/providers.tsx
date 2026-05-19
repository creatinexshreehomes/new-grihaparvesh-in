"use client";

import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AnimatePresence } from "framer-motion";
import { Toaster } from "sonner";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { ScrollProgress, PageTransition } from "@/components/motion/primitives";
import { usePathname } from "next/navigation";

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
          },
        },
      }),
  );
  const pathname = usePathname();

  return (
    <QueryClientProvider client={queryClient}>
      <ScrollProgress />
      <AnimatePresence mode="wait">
        <PageTransition key={pathname}>{children}</PageTransition>
      </AnimatePresence>
      <FloatingWhatsApp />
      <Toaster richColors position="top-right" />
    </QueryClientProvider>
  );
}
