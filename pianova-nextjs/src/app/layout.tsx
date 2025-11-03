
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pianova — Apprendre le piano avec l'IA",
  description: "Apprentissage du piano type Flowkey : détection micro/MIDI, partitions interactives, et IA.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
