import React from 'react';
import { 
  GraduationCap, CheckCircle2, Users, FileText, Settings, BookOpen, Star, Target
} from 'lucide-react';
import { Section, FadeIn, CTAButton } from '../../components/ui';

export default function Treinamentos() {
  return (
    <>
      {/* HERO */}
      <Section className="pt-20 md:pt-32 pb-16 md:pb-24 relative overflow-hidden bg-brand-white">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-brand-magenta/10 text-brand-magenta font-black text-[10px] md:text-xs tracking-[0.2em] uppercase rounded-full mb-6 md:mb-8">
              <GraduationCap className="w-3 h-3 md:w-4 md:h-4 fill-current" />
              TREINAMENTOS DE VENDAS
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[0.9] tracking-tighter mb-6 md:mb-10 text-brand-black">
              Muito além da teoria. <br />
              <span className="text-brand-magenta">Treinamentos práticos e personalizados.</span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-700 mb-8 md:mb-12 leading-tight font-medium max-w-xl">
              Desenvolvemos a cultura, o comportamento e as técnicas de vendas da sua equipe de forma 100% alinhada à realidade do seu negócio.
            </p>
            <CTAButton 
              variant="whatsapp"
              message="Olá! Gostaria de falar sobre Treinamentos de Vendas para minha equipe."
              className="w-full sm:w-auto"
            >
              Falar sobre treinamentos
            </CTAButton>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <div className="relative group mt-8 lg:mt-0">
              <div className="absolute -inset-4 bg-brand-magenta/20 blur-2xl md:blur-3xl rounded-full opacity-50 group-hover:opacity-100 transition-opacity" />
              <div className="relative aspect-video bg-brand-black rounded-2xl md:rounded-[2.5rem] shadow-[0_0_100px_rgba(0,0,0,0.1)] overflow-hidden border-4 md:border-[12px] border-brand-black group">
                <img 
                  src="https://i.ibb.co/nMnzV0rZ/Treinamento-IMG-01.jpg" 
                  alt="Treinamento Rossin" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 cursor-pointer"
                  onClick={(e) => e.currentTarget.classList.toggle('grayscale')}
                />
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* METODOLOGIA */}
      <Section className="bg-brand-black text-white py-20 md:py-32">
        <div className="text-center mb-16 md:mb-24">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter mb-6 leading-none">
              Como construímos nossos <br />
              <span className="text-brand-magenta italic">treinamentos:</span>
            </h2>
            <p className="text-xl text-gray-400 font-medium max-w-3xl mx-auto">
              Não aplicamos fórmulas de prateleira. Cada treinamento é desenhado para resolver os desafios específicos da sua operação.
            </p>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            { icon: Users, title: "Cultura e Comportamento", desc: "Trabalhamos o mindset da equipe, alinhando atitudes, engajamento e a forma como encaram os desafios diários em vendas." },
            { icon: Target, title: "Técnicas em Vendas", desc: "Aplicação prática das melhores metodologias de vendas B2B (SPIN, BANT, etc) adaptadas para o seu produto/serviço." },
            { icon: Settings, title: "Teoria + Prática", desc: "Garantimos a adesão através de role-plays (simulações), exercícios práticos e dinâmicas que imitam situações reais com clientes." }
          ].map((item, index) => (
            <FadeIn key={index} delay={index * 0.1}>
              <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-colors h-full">
                <div className="w-14 h-14 bg-brand-magenta/20 rounded-2xl flex items-center justify-center mb-6 text-brand-magenta">
                  <item.icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-black mb-4">{item.title}</h3>
                <p className="text-gray-400 text-lg leading-relaxed">{item.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* ENTREGÁVEIS */}
      <Section className="bg-brand-white py-20 md:py-32 border-b border-gray-100">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-8 leading-none">
              O que está incluso <br />
              <span className="text-brand-magenta italic">no pacote:</span>
            </h2>
            <p className="text-xl text-gray-700 leading-relaxed mb-10 font-medium">
              O treinamento não termina quando a sessão acaba. Nós entregamos ferramentas para que o conhecimento se transforme em hábito.
            </p>
            <ul className="space-y-6">
              {[
                { title: "Material Completo", desc: "Apresentações e apostilas do treinamento." },
                { title: "Playbooks e Checklists", desc: "Manuais práticos para o dia a dia do vendedor." },
                { title: "Sessão com a Gestão", desc: "Direcionamentos estratégicos e táticos para os líderes garantirem a adesão do time." }
              ].map((item, i) => (
                <li key={i} className="flex gap-4">
                  <div className="w-10 h-10 bg-brand-magenta/10 rounded-full flex items-center justify-center shrink-0 mt-1">
                    <CheckCircle2 className="w-6 h-6 text-brand-magenta" />
                  </div>
                  <div>
                    <h4 className="text-2xl font-black mb-1">{item.title}</h4>
                    <p className="text-gray-600 text-lg">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-12">
              <CTAButton 
                variant="primary"
                message="Olá! Quero estruturar um treinamento para minha equipe."
              >
                Orçar Treinamento
              </CTAButton>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl bg-brand-black p-12 flex flex-col justify-center items-center text-center">
              <div className="absolute inset-0 bg-brand-magenta/5 blur-3xl" />
              <Star className="w-20 h-20 text-brand-magenta mb-8" />
              <h3 className="text-3xl font-black text-white mb-6 relative z-10">O papel da Gestão</h3>
              <p className="text-xl text-gray-300 leading-relaxed relative z-10">
                A sessão bônus com a gestão é crucial. Sem liderança para cobrar e acompanhar, o treinamento vira apenas um evento motivacional. Nós ensinamos o gestor a liderar a mudança.
              </p>
            </div>
          </FadeIn>
        </div>
      </Section>
    </>
  );
}
