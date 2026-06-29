import React from 'react';
import { Target, Zap, CheckCircle2, ChevronRight, GraduationCap, TrendingUp, Mail, Linkedin, Instagram, Phone, ShieldCheck, MessageCircle } from 'lucide-react';
import { Section, FadeIn, CTAButton } from '../components/ui';

export default function Especialista() {
  const scrollToBio = () => {
    document.getElementById('bio-completa')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* HERO */}
      <Section className="pt-20 md:pt-32 pb-16 md:pb-24 relative overflow-hidden bg-brand-white">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-brand-magenta/10 text-brand-magenta font-black text-[10px] md:text-xs tracking-[0.2em] uppercase rounded-full mb-6 md:mb-8">
              <Zap className="w-3 h-3 md:w-4 md:h-4 fill-current" />
              SÓCIO-DIRETOR ROSSIN
            </div>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black leading-[0.9] tracking-tighter mb-4 text-brand-black">
              Renan Rossin.
            </h1>
            <h2 className="text-2xl sm:text-3xl md:text-4xl text-gray-500 font-medium tracking-tight mb-6 md:mb-10">
              O seu Especialista Comercial
            </h2>
            <p className="text-lg sm:text-xl text-gray-700 mb-8 md:mb-12 leading-relaxed font-medium max-w-xl">
              Engenheiro por formação, vendedor por vocação. Fundador do projeto <strong>B2Bons</strong>, Renan tem como missão profissionalizar a visão de vendas como uma área de domínio técnico e evolutivo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <CTAButton 
                variant="whatsapp"
                message="Olá! Gostaria de falar com o Renan Rossin."
                className="w-full sm:w-auto"
              >
                Falar com Renan
              </CTAButton>
              <button 
                onClick={scrollToBio}
                className="inline-flex items-center justify-center px-8 py-4 rounded-full font-bold transition-all duration-300 border-2 border-brand-black text-brand-black hover:bg-brand-black hover:text-white"
              >
                Ver Bio Completa
              </button>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <div className="relative group mt-8 lg:mt-0">
              <div className="absolute -inset-4 bg-brand-magenta/20 blur-2xl md:blur-3xl rounded-full opacity-50 group-hover:opacity-100 transition-opacity" />
              <div className="relative aspect-[9/16] w-full max-w-sm mx-auto lg:max-w-md bg-brand-black rounded-2xl md:rounded-[2.5rem] shadow-[0_0_100px_rgba(0,0,0,0.1)] overflow-hidden border-4 md:border-[12px] border-brand-black group">
                <img 
                  src="https://i.ibb.co/QFrQTDtV/Foto-individual-0002.jpg" 
                  alt="Renan Rossin" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 cursor-pointer"
                  onClick={(e) => e.currentTarget.classList.toggle('grayscale')}
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-brand-black via-brand-black/80 to-transparent">
                  <p className="text-white font-bold text-lg md:text-xl">
                    Renan Rossin / <span className="text-brand-magenta">Especialista Comercial Agro & Industrial</span>
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* STATS */}
      <Section className="bg-brand-black py-16 border-y border-white/10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center divide-x-0 md:divide-x divide-white/10">
          <FadeIn delay={0.1}>
            <div className="text-4xl md:text-5xl font-black text-white mb-2">+11 Anos</div>
            <div className="text-xs md:text-sm font-bold text-gray-400 tracking-[0.2em] uppercase">Consultoria em Vendas</div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="text-4xl md:text-5xl font-black text-white mb-2">+20 Mi</div>
            <div className="text-xs md:text-sm font-bold text-gray-400 tracking-[0.2em] uppercase">Transacionados</div>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className="text-4xl md:text-5xl font-black text-white mb-2">+30</div>
            <div className="text-xs md:text-sm font-bold text-gray-400 tracking-[0.2em] uppercase">Empresas Impactadas</div>
          </FadeIn>
          <FadeIn delay={0.4}>
            <div className="text-4xl md:text-5xl font-black text-white mb-2">+7 Anos</div>
            <div className="text-xs md:text-sm font-bold text-gray-400 tracking-[0.2em] uppercase">Como Gestor Comercial</div>
          </FadeIn>
        </div>
      </Section>

      {/* BIO COMPLETA */}
      <Section id="bio-completa" className="bg-brand-white py-24 md:py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <FadeIn>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter mb-10 leading-[1.1] text-brand-black">
              Da Engenharia para as Vendas.
            </h2>
            
            <div className="space-y-6 text-gray-700 text-lg md:text-xl leading-relaxed font-medium mb-12">
              <p>
                Com uma base sólida em Engenharia Civil e Gestão de Projetos, Renan traz para o mundo comercial o rigor dos processos e a clareza dos números, sem esquecer o fator humano essencial em qualquer negociação.
              </p>
              <p>
                Sua trajetória passa pela gestão de grandes obras e vai para a gestão comercial de grandes e pequenas empresas, culminando na fundação da Rossin, estruturação do método de Gestão de Crescimento junto aos Fundadores Thiago Reis e Neto Parada e criação do projeto <strong>B2Bons</strong>.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-brand-magenta/10 rounded-xl flex items-center justify-center text-brand-magenta">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <h3 className="text-2xl font-black text-brand-black">Formação Acadêmica</h3>
              </div>
              <div className="space-y-5">
                <div className="flex flex-col border-l-2 border-brand-magenta/20 pl-4">
                  <span className="font-bold text-brand-black text-lg md:text-xl">Engenharia Civil</span>
                  <span className="text-sm md:text-base text-gray-500 font-bold tracking-widest uppercase mt-1">2008 - 2013</span>
                </div>
                <div className="flex flex-col border-l-2 border-brand-magenta/20 pl-4">
                  <span className="font-bold text-brand-black text-lg md:text-xl">Marketing</span>
                  <span className="text-sm md:text-base text-gray-500 font-bold tracking-widest uppercase mt-1">2014 - 2017</span>
                </div>
                <div className="flex flex-col border-l-2 border-brand-magenta/20 pl-4">
                  <span className="font-bold text-brand-black text-lg md:text-xl">MBA Gestão de Projetos</span>
                  <span className="text-sm md:text-base text-gray-500 font-bold tracking-widest uppercase mt-1">2015 - 2017</span>
                </div>
                <div className="flex flex-col border-l-2 border-brand-magenta/20 pl-4">
                  <span className="font-bold text-brand-black text-lg md:text-xl">MBA Gestão Comercial</span>
                  <span className="text-sm md:text-base text-gray-500 font-bold tracking-widest uppercase mt-1">2018 - 2020</span>
                </div>
              </div>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.2} className="lg:mt-32">
            <div className="bg-white border border-gray-100 shadow-2xl shadow-gray-200/50 rounded-[2rem] p-8 md:p-12 mb-8">
              <div className="aspect-video rounded-xl mb-8 overflow-hidden border border-gray-100 relative shadow-inner">
                <iframe 
                  className="absolute top-0 left-0 w-full h-full"
                  src="https://www.youtube.com/embed/StCpPQYQgZ0" 
                  title="O que é o Projeto B2Bons?" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                  referrerPolicy="strict-origin-when-cross-origin" 
                  allowFullScreen
                />
              </div>
              <div className="flex items-start gap-4">
                <TrendingUp className="w-8 h-8 text-brand-magenta shrink-0 mt-1" />
                <div>
                  <h4 className="font-black text-brand-black text-2xl mb-3">Projeto B2Bons</h4>
                  <p className="text-gray-600 font-medium leading-relaxed text-lg">
                    "Profissionalizar a visão de vendas como uma área de domínio técnico e evolutivo, principalmente em vendas complexas."
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* QUOTE */}
      <Section className="bg-brand-black text-white py-24 md:py-32 text-center border-b border-white/10">
        <FadeIn>
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-brand-magenta/10 text-brand-magenta mb-10">
            <Target className="w-10 h-10" />
          </div>
          <blockquote className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tighter leading-tight mb-16 max-w-5xl mx-auto">
            "Não existe mágica em vendas. Existe método, processo e pessoas treinadas."
          </blockquote>
          <div className="flex items-center justify-center gap-5">
            <div className="w-[90px] h-[90px] md:w-24 md:h-24 rounded-full border-2 border-white/20 overflow-hidden bg-brand-magenta/10 shrink-0">
               <img src="https://i.ibb.co/ynVRKxLx/Renan.png" alt="Renan Rossin" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 cursor-pointer" onClick={(e) => e.currentTarget.classList.toggle('grayscale')} />
            </div>
            <div className="text-left">
              <div className="font-black text-white text-xl">Renan Rossin</div>
              <div className="text-brand-magenta font-bold tracking-widest text-xs uppercase mt-1">Sócio Diretor Rossin</div>
            </div>
          </div>
        </FadeIn>
      </Section>

      {/* CONTATO DIRETO */}
      <Section className="bg-brand-white py-24 md:py-32 text-center">
        <FadeIn>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter mb-6 text-brand-black">
            Fale diretamente com o Renan
          </h2>
          <p className="text-lg md:text-2xl text-gray-700 mb-16 font-medium max-w-3xl mx-auto">
            Sem intermediários. Acesso direto para discutir o futuro da sua empresa.
          </p>

          <a 
            href="https://wa.me/5516992296316"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-col items-center justify-center bg-[#25D366] text-white px-12 md:px-16 py-8 rounded-[2rem] hover:bg-[#1ebd5b] hover:-translate-y-2 transition-all duration-300 shadow-2xl shadow-[#25D366]/30 mb-20 group"
          >
            <span className="text-sm font-black tracking-[0.2em] uppercase opacity-90 mb-2">CANAL PESSOAL</span>
            <span className="flex items-center gap-4 text-3xl md:text-4xl font-black">
              <MessageCircle className="w-10 h-10 fill-current" />
              Chamar Renan no WhatsApp
            </span>
          </a>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-16">
            <a href="mailto:rossin@rossinvendas.com" className="flex flex-col items-center justify-center bg-white border border-gray-100 shadow-lg shadow-gray-200/40 rounded-[2rem] p-10 hover:border-brand-magenta/30 hover:shadow-xl hover:-translate-y-1 transition-all group">
              <div className="w-16 h-16 rounded-2xl bg-brand-magenta/10 flex items-center justify-center mb-6 group-hover:bg-brand-magenta transition-colors duration-300">
                <Mail className="w-7 h-7 text-brand-magenta group-hover:text-white transition-colors duration-300" />
              </div>
              <div className="font-black text-brand-black text-xl mb-2">E-mail</div>
              <div className="text-base text-gray-500 font-medium">rossin@rossinvendas.com</div>
            </a>
            <a href="https://linkedin.com/in/renanrossin" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center bg-white border border-gray-100 shadow-lg shadow-gray-200/40 rounded-[2rem] p-10 hover:border-brand-magenta/30 hover:shadow-xl hover:-translate-y-1 transition-all group">
              <div className="w-16 h-16 rounded-2xl bg-brand-magenta/10 flex items-center justify-center mb-6 group-hover:bg-brand-magenta transition-colors duration-300">
                <Linkedin className="w-7 h-7 text-brand-magenta group-hover:text-white transition-colors duration-300" />
              </div>
              <div className="font-black text-brand-black text-xl mb-2">LinkedIn</div>
              <div className="text-base text-gray-500 font-medium">/in/renanrossin</div>
            </a>
            <a href="https://instagram.com/rossin.renan" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center bg-white border border-gray-100 shadow-lg shadow-gray-200/40 rounded-[2rem] p-10 hover:border-brand-magenta/30 hover:shadow-xl hover:-translate-y-1 transition-all group">
              <div className="w-16 h-16 rounded-2xl bg-brand-magenta/10 flex items-center justify-center mb-6 group-hover:bg-brand-magenta transition-colors duration-300">
                <Instagram className="w-7 h-7 text-brand-magenta group-hover:text-white transition-colors duration-300" />
              </div>
              <div className="font-black text-brand-black text-xl mb-2">Instagram</div>
              <div className="text-base text-gray-500 font-medium">@rossin.renan</div>
            </a>
            <a href="tel:+5516992296316" className="flex flex-col items-center justify-center bg-white border border-gray-100 shadow-lg shadow-gray-200/40 rounded-[2rem] p-10 hover:border-brand-magenta/30 hover:shadow-xl hover:-translate-y-1 transition-all group">
              <div className="w-16 h-16 rounded-2xl bg-brand-magenta/10 flex items-center justify-center mb-6 group-hover:bg-brand-magenta transition-colors duration-300">
                <Phone className="w-7 h-7 text-brand-magenta group-hover:text-white transition-colors duration-300" />
              </div>
              <div className="font-black text-brand-black text-xl mb-2">Telefone</div>
              <div className="text-base text-gray-500 font-medium">+55 (16) 99229-6316</div>
            </a>
          </div>

          <div className="inline-flex items-center justify-center gap-3 px-6 py-3 bg-green-50 text-green-700 rounded-full font-bold">
            <ShieldCheck className="w-5 h-5" />
            Contato direto e seguro com o Mentor.
          </div>
        </FadeIn>
      </Section>
    </>
  );
}
