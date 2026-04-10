'use client';
import {useState, useEffect} from 'react';
import Link from 'next/link';
import {motion, AnimatePresence} from 'motion/react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[200] h-20 flex items-center transition-all duration-300 ${
        scrolled ? 'bg-[var(--color-surface-overlay)] backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-[var(--color-secondary)]">
          ACL Líder
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="/sobre"
            className="text-sm font-semibold text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
          >
            Sobre
          </Link>
          <Link
            href="/servicos"
            className="text-sm font-semibold text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
          >
            Serviços
          </Link>
          <Link
            href="/contato"
            className="text-sm font-semibold text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
          >
            Contato
          </Link>
          <Link
            href="/contato"
            className="px-6 py-3 bg-[var(--color-secondary)] text-[var(--color-text-inverse)] font-bold rounded-md hover:bg-[var(--color-secondary-hover)] transition-all shadow-glow-yellow"
          >
            Cotação
          </Link>
        </nav>
      </div>
    </header>
  );
}
