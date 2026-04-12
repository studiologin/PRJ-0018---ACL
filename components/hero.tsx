'use client';
import {motion} from 'motion/react';
import Link from 'next/link';
import { ShieldCheck, Clock, MapPin, ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=2075&auto=format&fit=crop')] bg-cover bg-[position:80%_center] md:bg-[position:70%_center]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#060136] via-[#060136]/95 to-[#060136]/20 md:to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{opacity: 0, y: 30}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.8, ease: "easeOut"}}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[#faeb37] font-medium text-sm mb-6 backdrop-blur-md">
              <ShieldCheck className="w-4 h-4" />
              A Proteção Veicular Nº 1 dos Caminhoneiros
            </span>
          </motion.div>

          <motion.h1 
            initial={{opacity: 0, y: 30}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.8, delay: 0.1, ease: "easeOut"}}
            className="text-4xl md:text-7xl font-extrabold text-white leading-[1.1] mb-6 tracking-tight"
          >
            A estrada é imprevisível. <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#faeb37] to-[#ffc107]">
              Sua segurança não.
            </span>
          </motion.h1>

          <motion.p 
            initial={{opacity: 0, y: 30}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.8, delay: 0.2, ease: "easeOut"}}
            className="text-lg md:text-xl text-[#7b79a8] mb-10 leading-relaxed max-w-2xl"
          >
            Cobertura completa contra roubo, furto e colisão, com assistência 24h em todo o território nacional. Foque no seu destino, a ACL Líder cuida do trajeto.
          </motion.p>

          <motion.div 
            initial={{opacity: 0, y: 30}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.8, delay: 0.3, ease: "easeOut"}}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              href="#cotacao"
              className="px-8 py-4 bg-[#faeb37] text-[#060136] font-bold rounded-xl hover:bg-white transition-all shadow-[0_0_30px_rgba(250,235,55,0.3)] hover:shadow-[0_0_40px_rgba(250,235,55,0.5)] flex items-center justify-center gap-2 text-lg"
            >
              Fazer Cotação Gratuita
            </Link>
            <Link
              href="#beneficios"
              className="px-8 py-4 bg-white/5 text-white font-bold rounded-xl hover:bg-white/10 transition-all border border-white/10 backdrop-blur-sm flex items-center justify-center text-lg"
            >
              Ver Coberturas
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        transition={{duration: 1, delay: 1}}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-[#7b79a8]"
      >
        <span className="text-xs font-medium uppercase tracking-widest">Role para descobrir</span>
        <motion.div
          animate={{y: [0, 10, 0]}}
          transition={{repeat: Infinity, duration: 2, ease: "easeInOut"}}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
