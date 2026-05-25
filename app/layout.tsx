import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abderrahmane Elyes — Développeur Full Stack JS",
  description:
    "Portfolio de Abderrahmane Elyes, Développeur Full Stack JS et Ingénieur Informatique à la BDL, Alger.",
  keywords: [
    "développeur",
    "full stack",
    "javascript",
    "react",
    "nextjs",
    "alger",
    "algérie",
    "portfolio",
  ],
  authors: [{ name: "Abderrahmane Elyes" }],
  openGraph: {
    title: "Abderrahmane Elyes — Développeur Full Stack JS",
    description:
      "Portfolio professionnel · Master IA · Ingénieur BDL · Alger",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className="bg-[#0a0c0f] text-[#e8eaf0] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
