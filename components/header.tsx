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

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[210] md:hidden"
            />
            
            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[280px] bg-[#060136] z-[220] md:hidden shadow-2xl border-l border-white/10"
            >
              <div className="flex flex-col h-full bg-[radial-gradient(circle_at_top_right,rgba(250,235,55,0.05),transparent)]">
                {/* Drawer Header */}
                <div className="h-20 flex items-center justify-between px-6 border-b border-white/5">
                  <span className="font-bold text-[#faeb37]">Menu</span>
                  <button 
                    onClick={() => setIsMenuOpen(false)}
                    className="p-2 text-white/70 hover:text-white"
                  >
                    <X size={24} />
                  </button>
                </div>

                {/* Nav Links */}
                <nav className="flex flex-col p-6 gap-2">
                  {navLinks.map((link, i) => (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * i }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsMenuOpen(false)}
                        className="block py-4 text-lg font-medium text-white/80 hover:text-[#faeb37] border-b border-white/5 transition-colors"
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  ))}
                </nav>

                {/* Footer Drawer */}
                <div className="mt-auto p-6">
                  <Link
                    href="/contato"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-center w-full py-4 bg-[#faeb37] text-[#060136] font-bold rounded-xl shadow-glow-yellow hover:scale-[1.02] transition-transform"
                  >
                    Solicitar Cotação
                  </Link>
                  <p className="text-center text-[#7b79a8] text-xs mt-6 opacity-50">
                    © 2026 ACL Líder
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
