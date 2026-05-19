import type { Metadata, Viewport } from "next";
import { Outfit, Noto_Sans_Devanagari } from "next/font/google";
import { Providers } from "./providers";
import "@/styles.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const hindiFont = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-hindi",
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Grihaparvesh — Bihar's Most Trusted Property Portal",
  description:
    "Bihar's #1 verified property portal. Buy, sell, rent flats, plots, commercial spaces across Patna, Gaya, Muzaffarpur and 38 districts.",
  authors: [{ name: "Grihaparvesh Properties Pvt Ltd" }],
  openGraph: {
    title: "Grihaparvesh — Apna Ghar, Apna Bihar",
    description:
      "Bihar's #1 verified property portal. Buy, sell, rent flats, plots, commercial spaces across 38 districts.",
    type: "website",
    siteName: "Grihaparvesh",
    images: [
      {
        url: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/ea99c610-5529-4615-9201-dd19288588de/id-preview-892e9017--685328c4-527f-492f-8512-a222b59e83e6.lovable.app-1778581403092.png",
        width: 1200,
        height: 630,
        alt: "Grihaparvesh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@grihaparvesh",
    title: "Grihaparvesh — Apna Ghar, Apna Bihar",
    description: "Bihar's #1 verified property portal.",
    images: [
      "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/ea99c610-5529-4615-9201-dd19288588de/id-preview-892e9017--685328c4-527f-492f-8512-a222b59e83e6.lovable.app-1778581403092.png",
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${hindiFont.variable}`}>
      <body className="antialiased bg-background text-foreground">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
