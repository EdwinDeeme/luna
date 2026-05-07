import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_URL ?? "http://localhost:3000"),
  title: {
    default: "Luna Terapias & Spa — Bienestar Integral",
    template: "%s | Luna Terapias & Spa",
  },
  description:
    "Descubre el equilibrio entre cuerpo y mente en Luna Terapias & Spa. Masajes, tratamientos faciales, spa de pies, terapias reductivas y mucho más.",
  keywords: [
    "spa", "masajes", "bienestar", "relajación", "facial", "terapias",
    "radiofrecuencia", "cavitación", "maderoterapia",
  ],
  openGraph: {
    type: "website",
    locale: "es_CR",
    siteName: "Luna Terapias & Spa",
    title: "Luna Terapias & Spa — Bienestar Integral",
    description: "Tu espacio de relajación y bienestar integral.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${cormorant.variable} ${inter.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
