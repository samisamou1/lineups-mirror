import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";
import React from "react";

// export const metadataBase = new URL('https://nextjs-boilerplate-nine-gray-95.vercel.app')

export const metadata = {
    title: "Maps Valorant",
    description: "Liste des cartes de Valorant",
    keywords: ["Valorant", "Maps", "Lineups", "FPS"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" dir="ltr">
      <body>
      <Header />
          <div className="px-6 py-8 min-h-main">
              {children}
          </div>
      <Footer />
      </body>
    </html>
  );
}
