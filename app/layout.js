import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";
import React from "react";

export const metadataBase = new URL(process.env.NEXT_PUBLIC_SITE_URL);

export const metadata = {
    metadataBase,
    title: "Maps Valorant",
    description: "Liste des cartes de Valorant",
    keywords: ["Valorant", "Maps", "Lineups", "FPS"],
    openGraph: {
        title: "Maps Valorant",
        description: "Liste des lineups Valorant",
        images: [
            {
                url: "/images/valorant-banner.png",
                width: 1200,
                height: 630,
                alt: "Valorant maps banner",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        images: ["/images/valorant-banner.png"],
    },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" dir="ltr">
      <body>
      <Header />
          <main className="px-6 py-8 min-h-main">
              {children}
          </main>
      <Footer />
      </body>
    </html>
  );
}
