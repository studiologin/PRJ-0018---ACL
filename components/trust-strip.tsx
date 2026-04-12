'use client';
import { ShieldCheck, Clock, MapPin } from 'lucide-react';
import { FadeIn } from './fade-in';

export default function TrustStrip() {
  const items = [
    { icon: ShieldCheck, title: '100% FIPE', desc: 'Garantia de Indenização' },
    { icon: Clock, title: 'Assistência 24h', desc: 'Atendimento Imediato' },
    { icon: MapPin, title: 'Nacional', desc: 'Cobertura em todo Brasil' },
  ];

  return (
    <div className="bg-[#060136] border-b border-white/5 relative z-20">
      <div className="max-w-7xl mx-auto px-6 py-10 md:py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 md:divide-x divide-white/10">
          {items.map((item, index) => (
            <FadeIn 
              key={index}
              direction="up" 
              delay={0.1 * (index + 1)} 
              className="flex items-center gap-5 p-5 md:p-0 md:justify-center bg-white/5 md:bg-transparent rounded-2xl border border-white/5 md:border-none"
            >
              <div className="w-14 h-14 rounded-full bg-[#151060] flex items-center justify-center text-[#faeb37] shadow-[0_0_15px_rgba(250,235,55,0.1)] shrink-0 border border-white/10">
                <item.icon className="w-7 h-7" />
              </div>
              <div>
                <p className="text-white font-bold text-lg leading-tight mb-1">{item.title}</p>
                <p className="text-[#7b79a8] text-sm md:text-xs lg:text-sm">{item.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}
