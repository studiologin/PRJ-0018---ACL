'use client';
import {useState, useEffect} from 'react';
import Link from 'next/link';
import {motion, AnimatePresence} from 'motion/react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Sobre', href: '/sobre' },
    { name: 'Serviços', href: '/servicos' },
    { name: 'Contato', href: '/contato' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[200] h-20 flex items-center transition-all duration-300 ${
        scrolled || isMenuOpen ? 'bg-[var(--color-surface-overlay)] backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-[var(--color-secondary)]">
          ACL Líder
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-semibold text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/contato"
            className="px-6 py-3 bg-[var(--color-secondary)] text-[var(--color-text-inverse)] font-bold rounded-md hover:bg-[var(--color-secondary-hover)] transition-all shadow-glow-yellow"
          >
            Cotação
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Menu"
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed inset-0 top-20 bg-[#060136] z-[190] md:hidden overflow-hidden"
          >
            <nav className="flex flex-col items-center justify-center h-full gap-8 p-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-2xl font-bold text-white hover:text-[var(--color-secondary)] transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/contato"
                onClick={() => setIsMenuOpen(false)}
                className="w-full text-center px-6 py-4 bg-[var(--color-secondary)] text-[var(--color-text-inverse)] font-bold rounded-xl text-xl"
              >
                Solicitar Cotação
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
