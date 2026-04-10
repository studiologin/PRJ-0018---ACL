import type {Metadata} from 'next';
import {Inter} from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'Caminhão Seguro',
  description: 'Site institucional focado em serviços para caminhoneiros, associação de proteção veicular e logística operacional.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body className="font-sans bg-[var(--color-bg-base)] text-[var(--color-text-primary)]" suppressHydrationWarning>{children}</body>
    </html>
  );
}
