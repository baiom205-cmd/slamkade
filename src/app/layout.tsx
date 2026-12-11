import type { Metadata, Viewport } from "next";
import { Chakra_Petch, Press_Start_2P } from "next/font/google";
import "./globals.css";

const chakra = Chakra_Petch({
  variable: "--font-chakra",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const pressStart = Press_Start_2P({
  variable: "--font-press-start",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: {
    default: "SlamKade — Premi Start",
    template: "%s | SlamKade",
  },
  description:
    "SlamKade è la sala giochi arcade anni '80 nel tuo browser. Sparatutto, picchiaduro, corse e puzzle: gioca subito su smartphone, tablet e desktop. Zero download, 100% gratis.",
  keywords: ["SlamKade", "sala giochi", "arcade", "giochi retro", "browser games", "anni 80"],
  applicationName: "SlamKade",
};

export const viewport: Viewport = {
  themeColor: "#0a0e1f",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className="bg-background">
      <body className={`${chakra.variable} ${pressStart.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
