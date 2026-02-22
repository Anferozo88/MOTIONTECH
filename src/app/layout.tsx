import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppWidget from "@/components/WhatsAppWidget";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MOTIONTECH Business Group | Diagnóstico, Codificación y Repuestos Premium",
  description:
    "Especialistas en diagnóstico, codificación y distribución de componentes de alta precisión para vehículos premium: Mercedes-Benz, BMW, Audi. Medellín, Colombia.",
  keywords: [
    "diagnóstico automotriz premium",
    "codificación vehículos",
    "repuestos Mercedes-Benz Colombia",
    "BMW repuestos Medellín",
    "Audi diagnóstico Colombia",
    "MOTIONTECH",
    "taller premium Medellín",
  ],
  openGraph: {
    title: "MOTIONTECH Business Group | Vehículos Premium Colombia",
    description:
      "Diagnosticamos, Codificamos y Cotizamos. Especialistas en vehículos de alta gama en Medellín, Colombia.",
    url: "https://www.mtbusinessgroup.com",
    siteName: "MOTIONTECH Business Group",
    locale: "es_CO",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-CO" className={`${montserrat.variable} ${inter.variable}`}>
      <body className="font-body antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppWidget />
      </body>
    </html>
  );
}
