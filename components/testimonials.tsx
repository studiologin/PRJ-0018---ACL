'use client';
import { FadeIn } from './fade-in';
import { Star, Quote } from 'lucide-react';
import Image from 'next/image';

const testimonials = [
  {
    name: 'Roberto Carlos',
    role: 'Caminhoneiro Autônomo',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop',
    text: 'Tive um problema com o motor no interior de Minas Gerais. A assistência da ACL chegou em menos de 40 minutos. O atendimento foi nota 10, resolveram tudo sem dor de cabeça.',
  },
  {
    name: 'Carlos Almeida',
    role: 'Dono de Frota',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop',
    text: 'Mudei toda a minha frota para a ACL Líder no ano passado. A economia foi significativa e a plataforma digital facilita muito a gestão. Não troco por nada.',
  },
  {
    name: 'Antônio Silva',
    role: 'Motorista Carreteiro',
    image: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?q=80&w=100&auto=format&fit=crop',
    text: 'Fui roubado na Dutra e a ACL me pagou 100% da FIPE em tempo recorde. É nessas horas que a gente vê quem realmente cumpre o que promete. Recomendo a todos os colegas.',
  }
];

export default function Testimonials() {
  return (
    <section className="py-32 bg-[#060136] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <FadeIn direction="up">
            <span className="text-[#faeb37] font-bold tracking-widest uppercase text-sm mb-4 block">
              Depoimentos
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
              A voz de quem confia na ACL
            </h2>
            <p className="text-[#7b79a8] text-lg">
              Não acredite apenas nas nossas palavras. Veja o que os caminhoneiros que rodam o Brasil todos os dias têm a dizer sobre a nossa proteção.
            </p>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <FadeIn 
              key={index} 
              direction="up" 
              delay={index * 0.15}
              className="bg-[#0d0a4a] border border-white/5 rounded-3xl p-8 relative group hover:-translate-y-2 transition-transform duration-300"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-white/5 group-hover:text-[#faeb37]/10 transition-colors" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#faeb37] text-[#faeb37]" />
                ))}
              </div>
              
              <p className="text-[#7b79a8] leading-relaxed mb-8 italic">
                &quot;{testimonial.text}&quot;
              </p>
              
              <div className="flex items-center gap-4 mt-auto">
                <Image 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  width={48}
                  height={48}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#faeb37]/20"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-white font-bold">{testimonial.name}</h4>
                  <p className="text-[#7b79a8] text-sm">{testimonial.role}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
