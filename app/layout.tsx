import type { Metadata } from "next";
import "./globals.css";
import LayoutWrapper from "@/components/layout/LayoutWrapper";

export const metadata: Metadata = {
  title: "ISIC-HELHa Mons | Cercle Étudiant",
  description: "Cercle étudiant de l'Institut Supérieur Industriel Catholique à la HELHa Mons. Découvrez notre histoire, nos comités, nos événements et notre folklore estudiantin.",
  keywords: ["ISIC", "HELHa", "Mons", "cercle étudiant", "folklore", "bleusaille", "penne"],
  authors: [{ name: "ISIC-HELHa Mons" }],
  openGraph: {
    title: "ISIC-HELHa Mons | Cercle Étudiant",
    description: "Cercle étudiant de l'Institut Supérieur Industriel Catholique à la HELHa Mons",
    type: "website",
    locale: "fr_BE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className="antialiased">
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}
