import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Target, Zap, GraduationCap, Briefcase, ChevronRight, BarChart3
} from 'lucide-react';
import { Section, FadeIn, CTAButton } from '../components/ui';
import { ParceirosSection } from '../components/ParceirosSection';

export default function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <Section className="pt-20 md:pt-32 pb-16 md:pb-24 relative overflow-hidden bg-brand-white">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <FadeIn>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[0.9] tracking-tighter mb-6 md:mb-10 text-brand-black">
              Crescimento e Domínio para <br />
              <span className="text-brand-magenta text-5xl sm:text-6xl md:text-7xl lg:text-8xl block mt-2">Vendas B2B</span>
            </h1>
            <p className="text-xl sm:text-2xl md:text-3xl text-gray-700 mb-8 md:mb-12 leading-tight font-medium max-w-xl">
              Nós transformamos áreas comerciais desorganizadas em verdadeiras máquinas de vendas através de processos, gestão, CRM e treinamento prático.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <CTAButton 
                variant="whatsapp"
                message="Olá! Gostaria de falar com um especialista sobre como estruturar minhas vendas."
                className="w-full sm:w-auto"
              >
                Falar com especialista
              </CTAButton>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <div className="relative group mt-8 lg:mt-0">
              <div className="absolute -inset-10 bg-brand-magenta/20 blur-3xl rounded-full opacity-50 group-hover:opacity-100 transition-opacity" />
              <div className="relative aspect-video w-full max-w-2xl mx-auto bg-brand-black rounded-[2.5rem] shadow-[0_0_100px_rgba(0,0,0,0.1)] overflow-hidden border-8 md:border-[12px] border-brand-black group">
                <img 
                  src="https://i.ibb.co/V0txVYKP/Chat-GPT-Image-29-de-jun-de-2026-09-08-01.png"
                  alt="Rossin Vendas"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 cursor-pointer"
                  onClick={(e) => e.currentTarget.classList.toggle('grayscale')}
                />
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* NOSSAS SOLUÇÕES */}
      <Section className="bg-brand-black text-white py-24 md:py-32">
        <FadeIn>
          <div className="text-center mb-16 md:mb-24">
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter mb-6 leading-none">
              Como ajudamos <br />
              <span className="text-brand-magenta italic">sua empresa a crescer:</span>
            </h2>
            
            <div className="mt-12 md:mt-16 max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 md:border-8 border-white/10 aspect-video bg-black relative">
              <iframe 
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/StCpPQYQgZ0?si=JaEYwdVFKLqWEV_A" 
                title="YouTube video player" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                referrerPolicy="strict-origin-when-cross-origin" 
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-6xl mx-auto">
          {/* Solution 1 */}
          <FadeIn delay={0.1}>
            <Link to="/solucoes/estruturacao" className="block h-full group">
              <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 md:p-12 hover:bg-white/10 transition-all duration-300 relative overflow-hidden h-full flex flex-col justify-between">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-magenta/10 rounded-bl-full -mr-16 -mt-16 group-hover:bg-brand-magenta/20 transition-colors" />
                
                <div>
                  <div className="w-16 h-16 bg-brand-magenta/20 rounded-2xl flex items-center justify-center mb-8 text-brand-magenta">
                    <Zap className="w-8 h-8" />
                  </div>
                  <h3 className="text-3xl md:text-4xl font-black mb-4">Estruturação Comercial 360º</h3>
                  <p className="text-gray-400 text-lg md:text-xl font-medium mb-8 leading-relaxed">
                    Diagnóstico, criação de processos, implantação de CRM e gestão por indicadores. Uma transformação completa da sua operação de vendas.
                  </p>
                </div>
                
                <div className="flex items-center text-brand-magenta font-bold group-hover:translate-x-2 transition-transform">
                  Saber mais <ArrowRight className="ml-2 w-5 h-5" />
                </div>
              </div>
            </Link>
          </FadeIn>

          {/* Solution 2 */}
          <FadeIn delay={0.2}>
            <Link to="/solucoes/treinamentos" className="block h-full group">
              <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 md:p-12 hover:bg-white/10 transition-all duration-300 relative overflow-hidden h-full flex flex-col justify-between">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-magenta/10 rounded-bl-full -mr-16 -mt-16 group-hover:bg-brand-magenta/20 transition-colors" />
                
                <div>
                  <div className="w-16 h-16 bg-brand-magenta/20 rounded-2xl flex items-center justify-center mb-8 text-brand-magenta">
                    <GraduationCap className="w-8 h-8" />
                  </div>
                  <h3 className="text-3xl md:text-4xl font-black mb-4">Treinamentos Personalizados</h3>
                  <p className="text-gray-400 text-lg md:text-xl font-medium mb-8 leading-relaxed">
                    Capacitação teórica e prática para vendedores. Construímos a cultura, comportamento e técnicas de vendas com materiais exclusivos e sessões com a gestão.
                  </p>
                </div>
                
                <div className="flex items-center text-brand-magenta font-bold group-hover:translate-x-2 transition-transform">
                  Saber mais <ArrowRight className="ml-2 w-5 h-5" />
                </div>
              </div>
            </Link>
          </FadeIn>

          {/* Solution 3 */}
          <FadeIn delay={0.3}>
            <Link to="/solucoes/esteiras" className="block h-full group">
              <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 md:p-12 hover:bg-white/10 transition-all duration-300 relative overflow-hidden h-full flex flex-col justify-between">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-magenta/10 rounded-bl-full -mr-16 -mt-16 group-hover:bg-brand-magenta/20 transition-colors" />
                
                <div>
                  <div className="w-16 h-16 bg-brand-magenta/20 rounded-2xl flex items-center justify-center mb-8 text-brand-magenta">
                    <Target className="w-8 h-8" />
                  </div>
                  <h3 className="text-3xl md:text-4xl font-black mb-4">Esteiras de Vendas</h3>
                  <p className="text-gray-400 text-lg md:text-xl font-medium mb-8 leading-relaxed">
                    Implantações modulares: Eficiência em Vendas, Prospecção Ativa e Gestão de Carteira de Clientes. Foco no resultado rápido.
                  </p>
                </div>
                
                <div className="flex items-center text-brand-magenta font-bold group-hover:translate-x-2 transition-transform">
                  Saber mais <ArrowRight className="ml-2 w-5 h-5" />
                </div>
              </div>
            </Link>
          </FadeIn>

          {/* Solution 4 */}
          <FadeIn delay={0.4}>
            <Link to="/solucoes/gerente-on-demand" className="block h-full group">
              <div className="bg-brand-magenta text-white rounded-[2.5rem] p-8 md:p-12 hover:bg-brand-magenta/90 transition-all duration-300 relative overflow-hidden h-full flex flex-col justify-between shadow-2xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-bl-full -mr-16 -mt-16 group-hover:bg-white/20 transition-colors" />
                
                <div>
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-8 text-white">
                    <Briefcase className="w-8 h-8" />
                  </div>
                  <h3 className="text-3xl md:text-4xl font-black mb-4">Gerente Comercial ON DEMAND</h3>
                  <p className="text-white/80 text-lg md:text-xl font-medium mb-8 leading-relaxed">
                    Mentoria e acompanhamento para executivos comerciais e vendedores. Um braço estratégico e tático na sua operação por uma fração do custo.
                  </p>
                </div>
                
                <div className="flex items-center text-white font-bold group-hover:translate-x-2 transition-transform">
                  Saber mais <ArrowRight className="ml-2 w-5 h-5" />
                </div>
              </div>
            </Link>
          </FadeIn>
        </div>
      </Section>

      {/* O ESPECIALISTA */}
      <Section className="bg-brand-white py-24 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <FadeIn>
            <div className="relative group">
              <div className="absolute -inset-4 bg-brand-magenta/20 blur-2xl md:blur-3xl rounded-full opacity-50 group-hover:opacity-100 transition-opacity" />
              <div className="relative aspect-[9/16] w-full max-w-sm mx-auto lg:max-w-md bg-brand-black rounded-2xl md:rounded-[2.5rem] shadow-[0_0_100px_rgba(0,0,0,0.1)] overflow-hidden border-4 md:border-[12px] border-brand-black group">
                <img 
                  src="https://i.ibb.co/QFrQTDtV/Foto-individual-0002.jpg" 
                  alt="Renan Rossin" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 cursor-pointer"
                  onClick={(e) => e.currentTarget.classList.toggle('grayscale')}
                />
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-brand-magenta/10 text-brand-magenta font-black text-[10px] md:text-xs tracking-[0.2em] uppercase rounded-full mb-6 md:mb-8">
              <Zap className="w-3 h-3 md:w-4 md:h-4 fill-current" />
              SOBRE O FUNDADOR
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[0.9] tracking-tighter mb-8 text-brand-black">
              Conheça o <br />
              <span className="text-brand-magenta">Especialista.</span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-10 font-medium">
              Especialista em Vendas B2B, com uma trajetória de sucesso estruturando operações comerciais e treinando equipes de alta performance.
            </p>
            <Link 
              to="/especialista"
              className="inline-flex items-center justify-center bg-brand-black text-white px-8 py-4 rounded-full font-bold hover:bg-brand-magenta hover:-translate-y-1 transition-all duration-300 shadow-xl shadow-brand-black/20 group"
            >
              Ver perfil completo
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </FadeIn>
        </div>
      </Section>

      <ParceirosSection />

      {/* METODOLOGIA */}
      <Section className="bg-brand-white py-24 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <FadeIn>
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl">
              <img 
                src="https://i.ibb.co/nMnzV0rZ/Treinamento-IMG-01.jpg" 
                alt="Equipe Rossin" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 cursor-pointer"
                onClick={(e) => e.currentTarget.classList.toggle('grayscale')}
              />
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[0.9] tracking-tighter mb-8 text-brand-black">
              Sem enrolação. <br />
              <span className="text-brand-magenta">Sem desvios.</span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-10 font-medium">
              Acreditamos que o sucesso comercial não vem de mágica, mas de <strong>processos bem definidos, gestão disciplinada e execução consistente.</strong> 
            </p>
            <ul className="space-y-6 mb-12">
              {[
                "Atuamos exclusivamente no mercado B2B.",
                "Entregamos projetos práticos e aplicáveis.",
                "Não somos apenas consultores, somos implementadores.",
                "Foco absoluto em previsibilidade e escala."
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-gray-800 font-bold text-lg md:text-xl">
                  <div className="w-8 h-8 bg-brand-magenta/10 rounded-full flex items-center justify-center shrink-0">
                    <ChevronRight className="w-5 h-5 text-brand-magenta" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            <CTAButton 
              variant="primary"
              message="Olá! Quero conhecer mais sobre a Rossin Vendas."
            >
              Conhecer a empresa
            </CTAButton>
          </FadeIn>
        </div>
      </Section>
    </>
  );
}
