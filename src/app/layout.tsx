import type { Metadata } from "next";
import "./globals.css";
import { publicEnv } from "@/lib/env";

export const metadata: Metadata = {
  metadataBase: new URL(publicEnv.NEXT_PUBLIC_SITE_URL),
  title: {
    default: "JIGIYA COULIBALY GROUP — Solutions • Services • Innovation",
    template: "%s | JIGIYA COULIBALY GROUP",
  },
  description:
    "Groupe entrepreneurial multisectoriel au Mali : Fournitures & Commerce, Technologie & Numérique, Logistique & Services, Projets & Solutions.",
  openGraph: {
    type: "website",
    siteName: "JIGIYA COULIBALY GROUP",
    title: "JIGIYA COULIBALY GROUP — Solutions • Services • Innovation",
    description:
      "Vous avez un besoin ? Nous recherchons les solutions adaptées. Fournitures, Technologie, Logistique et Projets au Mali.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        {children}
      </body>
    </html>
  );
}
