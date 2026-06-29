import React from 'react';
import { Section, FadeIn, CTAButton } from './ui';

export function ParceirosSection() {
  return (
    <Section className="bg-brand-black text-white text-center py-40">
      <FadeIn>
        <h2 className="text-4xl md:text-6xl font-black mb-16 leading-none tracking-tighter">
          Quem já parou de sofrer e <br />
          <span className="text-brand-magenta italic">começou a crescer:</span>
        </h2>
      </FadeIn>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 md:gap-12 mb-24">
        {[
          "https://i.ibb.co/21WN2V8T/Logo-Cliente-Z-Registra.jpg",
          "https://i.ibb.co/rRVywrWR/Logo-Cliente-Percom.png",
          "https://i.ibb.co/MDW0Rnd2/Logo-Cliente-Okubo.png",
          "https://i.ibb.co/XZDWH7dH/Logo-Cliente-MF-Rural.png",
          "https://i.ibb.co/TDBLzBSM/Logo-Cliente-MF-Leil-es.jpg",
          "https://i.ibb.co/Zzv3x4m8/Logo-Cliente-Met-Life.png",
          "https://i.ibb.co/4gZc2rKw/Logo-Cliente-LLopes.jpg",
          "https://i.ibb.co/LDcrks2s/Logo-Cliente-Kampo-de-Ervas.jpg",
          "https://i.ibb.co/XrSqKnPM/Logo-Cliente-Hovam.jpg",
          "https://i.ibb.co/N6HhGpLn/Logo-Cliente-Monoex.png"
        ].map((src, i) => (
          <div key={i} className="flex items-center justify-center p-6 bg-white/5 rounded-2xl md:rounded-[2rem] border border-white/10 hover:bg-white/10 transition-colors opacity-70 hover:opacity-100 grayscale hover:grayscale-0 duration-300 cursor-pointer" onClick={(e) => { e.currentTarget.classList.toggle('grayscale'); e.currentTarget.classList.toggle('opacity-70'); }}>
            <img 
              src={src} 
              alt={`Logo Cliente ${i + 1}`} 
              className="max-h-16 md:max-h-24 w-auto object-contain mix-blend-screen"
              referrerPolicy="no-referrer"
            />
          </div>
        ))}
      </div>

      <FadeIn>
        <CTAButton 
          variant="primary"
          message="Olá, vi os clientes que vocês atendem e quero saber se minha empresa pode ser a próxima a evoluir as vendas."
        >
          Quero ser o próximo case de sucesso
        </CTAButton>
      </FadeIn>
    </Section>
  );
}
