import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SupabaseAuthProvider } from "@/components/SupabaseAuthProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SLAMKADE — Old School Games. No Ordinary Rules.",
  description:
    "Portale indipendente di videogiochi originali. Arcade, black humor, violenza caricaturale e contenuti per adulti. Entra e gioca subito, senza registrazione obbligatoria.",
  keywords: ["arcade", "browser games", "indie games", "slamkade", "flash games revival"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <SupabaseAuthProvider>
          <div className="relative z-10 flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </SupabaseAuthProvider>
      </body>
    </html>
  );
}
