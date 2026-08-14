import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Arctis Advisory | Cabinet de Conseil en Stratégie & Finance",
  description: "Arctis Advisory accompagne les dirigeants, fonds d'investissement et grands groupes dans leur stratégie de croissance, ingénierie financière et transformation d'entreprise.",
  keywords: ["Conseil en stratégie", "Ingénierie financière", "M&A", "Transformation digitale", "Cabinet de conseil Paris", "Arctis Advisory"],
  authors: [{ name: "Arctis Advisory" }],
  openGraph: {
    title: "Arctis Advisory | Conseil en Stratégie & Finance",
    description: "Cabinet indépendant de conseil stratégique et financier de premier plan.",
    url: "https://arctis-advisory.com",
    siteName: "Arctis Advisory",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark scroll-smooth">
      <body className="bg-arctis-dark text-slate-100 antialiased selection:bg-cyan-500 selection:text-slate-950 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
