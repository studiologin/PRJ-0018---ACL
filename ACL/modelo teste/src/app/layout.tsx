import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const outfit = Outfit({
  variable: "--font-primary",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ACL | Associação Caminhoneiros & Logística",
  description: "Proteção veicular de alta performance e serviços logísticos inteligentes para quem move o país.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={outfit.variable}>
      <body className="antialiased bg-[var(--color-bg-base)] text-[var(--color-text-primary)]">
        <div className="flex flex-col min-h-screen relative">
          <Header />
          <main className="flex-grow pt-20 lg:pt-0">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
