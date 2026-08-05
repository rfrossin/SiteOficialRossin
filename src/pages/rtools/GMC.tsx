import React, { useState } from 'react';
import { Section, FadeIn, CTAButton, AccordionItem, FAQItem } from '../../components/ui';
import { ArrowRight, CheckCircle2, ChevronDown, Check, Target, Users, LayoutDashboard, Calculator, Play, MapPin } from 'lucide-react';
import { ParceirosSection } from '../../components/ParceirosSection';

const FAQ_DATA: FAQItem[] = [
  {
    question: "A plataforma funciona para empresas com muitos níveis hierárquicos?",
    answer: "Sim. O GMC permite estruturar canais, departamentos, times e membros (top-down), rateando metas e calculando o recebível de acordo com a posição da pessoa na equipe, seja vendedor ou líder."
  },
  {
    question: "Posso criar comissões baseadas em múltiplas metas?",
    answer: "Com certeza. A plataforma possui um sistema de travas de elegibilidade (Gatilhos Condicionais), exigindo que a equipe atinja a meta X para liberar o pagamento da meta Y."
  },
  {
    question: "As comissões e as metas ficam transparentes para o time?",
    answer: "Sim! Cada vendedor tem seu próprio painel de visualização (Visão Operacional), onde consegue acompanhar o 'Ganho Atual', o 'Ganho Projetado' e o 'Ganho Liberado', sem ver as comissões dos outros membros."
  },
  {
    question: "E se alguém da equipe bater 95% da meta, como a comissão é calculada?",
    answer: "O GMC suporta pagamentos escalonados (gatilhos). Você pode configurar, por exemplo, que bater 80% da meta libera 1% de comissão; ao bater 100%, libera 1.5%. A base de cálculo é totalmente customizável."
  },
  {
    question: "Como agendar uma demonstração?",
    answer: "Basta clicar em qualquer botão de Agendar Demonstração nesta página. Você será direcionado para o WhatsApp para conversar com nossa equipe e marcar a melhor data."
  }
];

export default function GMC() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <>
      {/* BLOCO 1: HERO */}
      <Section className="bg-brand-black text-white pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-magenta/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-white/5 rounded-full blur-[150px] translate-y-1/2 -translate-x-1/2" />
        
        <div className="max-w-5xl mx-auto relative z-10">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 md:mb-12">
              <span className="w-2 h-2 rounded-full bg-brand-magenta animate-pulse" />
              <span className="text-sm md:text-base font-bold text-gray-300 uppercase tracking-wider">
                G.M.C. - Gestão de Metas e Comissões
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black leading-[0.9] tracking-tighter mb-8 md:mb-12">
              Acabe com a confusão nas planilhas de <br />
              <span className="text-brand-magenta italic">metas e comissões.</span>
            </h1>
            
            <p className="text-xl md:text-3xl text-gray-400 leading-tight mb-10 md:mb-16 font-medium max-w-3xl">
              Crie, gerencie e pague comissões de forma transparente. Uma plataforma completa para rateio de metas, apuração de resultados e engajamento do seu time comercial.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <CTAButton 
                variant="primary"
                message="Olá! Gostaria de agendar uma demonstração do G.M.C. (Gestão de Metas e Comissões)."
                className="w-full sm:w-auto text-lg px-8 py-5"
              >
                Agendar Demonstração
              </CTAButton>
              <div className="flex items-center gap-4 text-gray-400 font-medium">
                <CheckCircle2 className="w-5 h-5 text-brand-magenta" />
                Implantação rápida e suporte dedicado
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* VIDEO PLACEHOLDER */}
      <Section className="bg-brand-black pb-20 md:pb-32">
        <div className="max-w-6xl mx-auto relative z-10 px-5">
           <FadeIn delay={0.2}>
              <div className="mt-0 max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 md:border-8 border-white/10 aspect-video bg-black/50 relative flex items-center justify-center group cursor-pointer">
                 <div className="absolute inset-0 bg-brand-magenta/10 group-hover:bg-brand-magenta/20 transition-colors" />
                 <div className="text-center z-10 relative">
                   <div className="w-20 h-20 md:w-24 md:h-24 bg-brand-magenta rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_40px_rgba(255,2,118,0.4)] group-hover:scale-110 transition-transform duration-500">
                     <Play className="w-8 h-8 md:w-10 md:h-10 text-white ml-2" />
                   </div>
                   <h3 className="text-white text-xl md:text-3xl font-black uppercase tracking-tight">Assista à Demonstração (Em Breve)</h3>
                 </div>
              </div>
           </FadeIn>
        </div>
      </Section>

      {/* BLOCO: DORES E DESAFIOS */}
      <Section className="bg-brand-white py-20 md:py-32">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-center tracking-tighter leading-none mb-16 md:mb-24">
              Você ainda apura comissões <br />
              <span className="text-brand-magenta italic">manualmente em planilhas?</span>
            </h2>
          </FadeIn>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                icon: Calculator,
                title: "Fechamento Lento e com Erros",
                desc: "Todo final de mês é um sofrimento cruzar relatórios, lidar com estornos e fechar o valor de comissão de cada vendedor, liderança e time."
              },
              {
                icon: LayoutDashboard,
                title: "Falta de Visibilidade Diária",
                desc: "O vendedor não sabe quanto vai ganhar até o mês fechar. Sem clareza de 'quanto falta para o próximo gatilho', o engajamento e a motivação caem."
              },
              {
                icon: Users,
                title: "Regras de Comissionamento Rígidas",
                desc: "É difícil criar metas condicionais (ex: 'tem que vender X clientes para ganhar a comissão Y') sem criar uma planilha insustentável."
              }
            ].map((dor, i) => (
              <FadeIn delay={i * 0.1} key={i}>
                <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-xl hover:shadow-2xl transition-all h-full border border-gray-100 flex flex-col group">
                  <div className="w-14 h-14 bg-brand-magenta/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <dor.icon className="w-7 h-7 text-brand-magenta" />
                  </div>
                  <h3 className="text-2xl font-black text-brand-black mb-4 tracking-tight leading-tight">{dor.title}</h3>
                  <p className="text-gray-500 font-medium leading-relaxed">{dor.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </Section>

      {/* BLOCO: SOLUÇÕES (O QUE A PLATAFORMA FAZ) */}
      <Section className="bg-brand-black text-white py-20 md:py-32 relative overflow-hidden">
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-brand-magenta/10 rounded-full blur-[120px] -translate-x-1/2" />
        <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px] translate-x-1/2" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <FadeIn>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-center tracking-tighter leading-none mb-16 md:mb-24">
              Uma plataforma, <br />
              <span className="text-brand-magenta italic">todas as suas regras de negócio.</span>
            </h2>
          </FadeIn>
          
          <div className="space-y-6 md:space-y-8">
            {[
              {
                title: "Estruturação Organizacional",
                desc: "Gerencie canais, departamentos, times e membros (top-down). Defina salários, cargos e distribua metas com clareza para a liderança e para a ponta."
              },
              {
                title: "Metas Sazonais e Escaláveis",
                desc: "Crie metas com crescimento progressivo (mensal/trimestral) ou alvo anual. Distribua valores proporcionalmente aos dias da semana, mês e sazonalidade histórica do seu negócio."
              },
              {
                title: "Gatilhos e Travas de Comissão",
                desc: "Estruture pagamentos baseados em % do fixo, % das vendas ou valor financeiro. Condicione o pagamento ao atingimento de metas secundárias para proteger a margem da empresa."
              },
              {
                title: "Painel de Acompanhamento em Tempo Real",
                desc: "O Vendedor acessa e vê seu Ganho Atual, Ganho Projetado e Ganho Liberado. O Gestor audita a folha variável da equipe, acompanha a performance e realiza recálculos de rota com um clique."
              }
            ].map((feature, i) => (
              <FadeIn delay={i * 0.1} key={i}>
                <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start bg-white/5 p-8 md:p-12 rounded-[2rem] border border-white/10 hover:bg-white/10 transition-colors group">
                  <div className="w-16 h-16 rounded-2xl bg-brand-magenta/20 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <Target className="w-8 h-8 text-brand-magenta" />
                  </div>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-black mb-4 tracking-tight">{feature.title}</h3>
                    <p className="text-lg md:text-xl text-gray-400 leading-relaxed font-medium">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
          
          <FadeIn>
            <div className="mt-16 text-center">
              <CTAButton 
                variant="primary"
                message="Olá! Quero conhecer mais sobre a plataforma GMC."
                className="w-full sm:w-auto text-lg px-8 py-5"
              >
                Quero conhecer a plataforma
              </CTAButton>
            </div>
          </FadeIn>
        </div>
      </Section>
      
      {/* BLOCO: AUTORIDADE */}
      <Section className="bg-white py-20 md:py-32 border-t border-gray-100">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <FadeIn>
            <div className="relative rounded-2xl md:rounded-[3rem] overflow-hidden shadow-2xl group border-4 md:border-8 border-white/5 bg-brand-black">
              <img 
                src="https://i.ibb.co/wZXmx1Bn/Map-RP-IMG-03.png" 
                alt="Ribeirão Preto Region" 
                className="w-full h-auto object-contain grayscale group-hover:grayscale-0 transition-all duration-1000 cursor-pointer"
                onClick={(e) => e.currentTarget.classList.toggle('grayscale')}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/90 via-brand-black/20 to-transparent flex items-end p-6 md:p-12 pointer-events-none">
                <div className="flex items-center gap-3 md:gap-4 text-white">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-brand-magenta rounded-full flex items-center justify-center">
                    <MapPin className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <span className="font-black text-xl md:text-3xl tracking-tighter uppercase">Ribeirão Preto e Região</span>
                </div>
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-[0.9] tracking-tighter mb-6 md:mb-10">
              Feito por quem entende <br />
              <span className="text-brand-magenta italic">de gestão comercial.</span>
            </h2>
            <p className="text-lg md:text-2xl text-gray-700 leading-relaxed mb-10 md:mb-12 font-medium">
              O G.M.C. não é apenas um software genérico. Ele foi idealizado pela Rossin.Vendas para resolver os gargalos reais de rateio de comissões, complexidade de estruturas hierárquicas e gestão de indicadores no mercado B2B.
            </p>
            <CTAButton 
              variant="whatsapp"
              message="Olá! Quero agendar uma demonstração do G.M.C."
              className="w-full sm:w-auto"
            >
              Agendar Demonstração
            </CTAButton>
          </FadeIn>
        </div>
      </Section>

      <ParceirosSection />

      {/* BLOCO: FAQ */}
      <Section className="bg-brand-white py-24 md:py-40">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-center mb-12 md:mb-16 tracking-tighter text-brand-black leading-none">Dúvidas Frequentes</h2>
          </FadeIn>
          
          <div className="bg-white rounded-2xl md:rounded-[3rem] p-6 md:p-20 shadow-2xl border border-gray-100">
            {FAQ_DATA.map((item, index) => (
              <div key={index}>
                <AccordionItem
                  item={item}
                  isOpen={openFaqIndex === index}
                  onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                />
              </div>
            ))}
          </div>
          
          <FadeIn delay={0.2}>
            <div className="mt-12 md:mt-20 text-center">
              <CTAButton 
                variant="primary"
                message="Olá, li a página da ferramenta GMC mas fiquei com uma dúvida. Podemos conversar?"
                className="w-full sm:w-auto text-lg px-8 py-5"
              >
                Falar com a equipe
              </CTAButton>
            </div>
          </FadeIn>
        </div>
      </Section>
    </>
  );
}
