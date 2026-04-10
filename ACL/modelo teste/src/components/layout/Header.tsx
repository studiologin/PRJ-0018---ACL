"use client";

import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "../ui/Button";

export function Header() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const navLinks = [
    { name: "Início", href: "/" },
    { name: "Serviços", href: "/servicos" },
    { name: "Sobre Nós", href: "/sobre" },
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? "py-3 bg-[rgba(6,1,54,0.8)] backdrop-blur-xl border-b border-[rgba(255,255,255,0.08)] shadow-2xl" 
          : "py-8 bg-transparent"
      }`}
    >
      <div className="container-custom flex justify-between items-center">
        <Link href="/" className="group flex items-center gap-3 outline-none">
          <div className="w-11 h-11 bg-[var(--color-secondary)] rounded-[2px] flex items-center justify-center font-extrabold text-[var(--color-primary)] text-xl leading-none transition-transform group-hover:scale-105 active:scale-95 shadow-[var(--shadow-glow-yellow)]">
            AC
          </div>
          <span className="text-[var(--color-text-primary)] font-extrabold text-2xl tracking-tighter hidden sm:block">
            ACL<span className="text-[var(--color-secondary)]">.</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => {
            const isActive = pathname === link.href || (link.href !== '/' && pathname?.startsWith(link.href));
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative text-[13px] font-bold tracking-[0.15em] uppercase transition-colors hover:text-[var(--color-secondary)] ${
                  isActive ? "text-[var(--color-secondary)]" : "text-[var(--color-text-primary)]"
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[var(--color-secondary)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-6">
          <Link href="/area-associado" className="hidden md:block text-[13px] font-bold tracking-[0.1em] uppercase text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">
            Portal
          </Link>
          <Button 
            variant="primary" 
            size="md"
            className="rounded-[2px] h-[48px] px-8"
            onClick={() => router.push('/contato')}
          >
            Cotação Rápida
          </Button>
        </div>
      </div>
    </motion.header>
  );
}
