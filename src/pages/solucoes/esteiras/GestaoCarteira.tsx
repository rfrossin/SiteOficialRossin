import React from 'react';
import { Target, Zap, Settings, Database, FileText, GraduationCap, AlertCircle, Check, ChartColumn, MapPin } from 'lucide-react';
import { Section, FadeIn, CTAButton, FAQItem, AccordionItem } from '../../../components/ui';
import { ParceirosSection } from '../../../components/ParceirosSection';

const FAQ_DATA: FAQItem[] = [
  {
    question: "Qual a diferença entre Suporte e Gestão de Carteira (Farming)?",
    answer: "O Suporte é reativo e técnico: foca em resolver problemas do cliente após o contato. A Gestão de Carteira (Farming) é proativa e comercial: busca o cliente para garantir sucesso, expansão de contas (upsell) e alinhamento de expectativas antes que os problemas surjam."
  },
  {
    question: "Quanto tempo dura essa implantação?",
    answer: "O processo completo de implantação leva de 2 a 4 meses, incluindo análise da base, definição de jornadas e clínicas com o time. Em poucas semanas, você já tem indicadores claros da saúde da sua carteira e métricas de expansão estruturadas."
  },
  {
    question: "Qual o valor do investimento?",
    answer: "Os valores são customizados conforme o volume de contas e a complexidade do modelo de negócio (recorrência ou projetos únicos). Faremos um diagnóstico prévio gratuito para apresentar a proposta ideal para você."
  },
  {
    question: "Preciso contratar um gestor de Customer Success (CS)?",
    answer: "Em muitos casos ajudamos a formar profissionais da própria empresa que têm perfil, capacitando-os a realizar vendas e expansões com clientes da base. Se houver necessidade, também ajudamos a modelar a vaga para contratação de um especialista em CS."
  }
];

function FAQSection({ data }: { data: FAQItem[] }) {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  return (
    <div className="bg-white rounded-2xl md:rounded-[3rem] p-6 md:p-12 lg:p-20 shadow-2xl border border-gray-100 mb-12">
      {data.map((item, index) => (
        <AccordionItem 
          key={index}
          item={item}
          isOpen={openIndex === index}
          onClick={() => setOpenIndex(openIndex === index ? null : index)}
        />
      ))}
    </div>
  );
}

export default function GestaoCarteira() {
  return (
    <>
      {/* HERO */}
      <Section className="pt-20 md:pt-32 pb-16 md:pb-24 relative overflow-hidden bg-brand-white">
        <div className="grid lg:grid-cols-[1fr_1.5fr] gap-12 lg:gap-24 items-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-brand-magenta/10 text-brand-magenta font-black text-[10px] md:text-xs tracking-[0.2em] uppercase rounded-full mb-6 md:mb-8">
              <Zap className="w-3 h-3 md:w-4 md:h-4 fill-current" />
              MENOS SOFRIMENTO. MAIS CRESCIMENTO.
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[0.9] tracking-tighter mb-6 md:mb-10 text-brand-black">
              Evolua suas vendas <br />
              <span className="text-brand-magenta">sem captar novos clientes</span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-700 mb-8 md:mb-12 leading-tight font-medium max-w-xl">
              Vender para quem já confia em você custa 7x menos. Implementamos processos de Gestão e Sucesso do Cliente para garantir retenção, upsell e crescimento real do seu LTV.
            </p>
            <CTAButton 
              variant="whatsapp"
              message="Olá! Assisti ao vídeo de Gestão de Carteira e gostaria de entender como podemos aumentar o faturamento com nossos clientes atuais."
              className="w-full sm:w-auto"
            >
              Entender como rentabilizar minha base
            </CTAButton>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <div className="relative group mt-8 lg:mt-0">
              <div className="absolute -inset-4 bg-brand-magenta/20 blur-2xl md:blur-3xl rounded-full opacity-50 group-hover:opacity-100 transition-opacity" />
              <div className="relative aspect-video bg-brand-black rounded-2xl md:rounded-[2.5rem] shadow-[0_0_100px_rgba(0,0,0,0.1)] overflow-hidden border-4 md:border-[12px] border-brand-black">
                <iframe 
                  className="w-full h-full" 
                  src="https://www.youtube.com/embed/cnpATAORAos" 
                  title="YouTube video player" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                  allowFullScreen
                />
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* DORES */}
      <Section className="bg-white border-y border-gray-100 py-16 md:py-24">
        <FadeIn>
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tighter mb-6 md:mb-8 leading-none">
              Seu crescimento comercial está <br className="hidden md:block" />
              <span className="text-brand-magenta italic underline decoration-4 md:decoration-8 underline-offset-[8px] md:underline-offset-[12px]">travado por estes cenários?</span>
            </h2>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-4 md:gap-6 mb-12 md:mb-16">
          {[
            "Você sente que seus clientes atuais poderiam comprar muito mais de você, mas ninguém oferece nada de forma ativa?",
            "O seu time 'esquece' do cliente assim que o contrato é assinado, focando apenas em caçar novos nomes?",
            "Você é pego de surpresa por perdas que poderiam ter sido evitadas com um acompanhamento proativo?",
            "Seu pós-venda atua apenas como um 'suporte técnico' reativo, sem nenhuma visão comercial de expansão de conta?"
          ].map((text, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="flex gap-4 md:gap-6 p-6 md:p-8 bg-brand-white rounded-2xl md:rounded-[2rem] border border-gray-100 hover:border-brand-magenta/30 hover:shadow-2xl transition-all group h-full items-center">
                <div className="shrink-0 w-10 h-10 md:w-12 md:h-12 bg-brand-magenta/10 rounded-lg md:rounded-xl flex items-center justify-center group-hover:bg-brand-magenta transition-colors text-brand-magenta group-hover:text-white">
                  <AlertCircle className="w-6 h-6 md:w-7 md:h-7" />
                </div>
                <p className="text-lg md:text-xl font-bold text-gray-800 leading-snug">{text}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.4}>
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-10 md:mb-12 relative">
              <span className="absolute -top-6 md:-top-10 left-1/2 -translate-x-1/2 text-7xl md:text-9xl text-brand-magenta/10 font-black">"</span>
              <p className="text-xl sm:text-2xl md:text-4xl font-black text-gray-900 leading-tight italic relative z-10">
                Ter uma carteira de clientes e não ter uma estratégia de expansão é como ter uma mina de ouro e não ter as ferramentas para minerar.
              </p>
            </div>
            <CTAButton 
              variant="whatsapp"
              message="Olá, me identifiquei com as dores da página de Gestão de Carteira. Sinto que estamos deixando dinheiro na mesa com nossos clientes atuais."
            >
              Quero parar de perder oportunidades na minha base
            </CTAButton>
          </div>
        </FadeIn>
      </Section>

      {/* SOLUÇÃO */}
      <Section className="bg-brand-black text-white py-20 md:py-32 overflow-hidden">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <FadeIn>
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[0.9] tracking-tighter mb-6 md:mb-10">
              Menos PDF, <br />
              <span className="text-brand-magenta">mais operação rodando.</span>
            </h2>
            <p className="text-lg md:text-2xl text-gray-400 leading-relaxed mb-10 md:mb-12 font-medium">
              Diferente de consultorias teóricas, nós entramos na sua empresa para construir a esteira de gestão de clientes. Unimos estratégia, tecnologia e treinamento para garantir que a execução seja real e imediata.
            </p>
            <CTAButton 
              variant="primary"
              message="Olá! Gostaria de conversar sobre como a Rossin Vendas estrutura o processo de expansão de carteira e Farming."
            >
              Ver como a implantação funciona na prática
            </CTAButton>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="relative mt-8 lg:mt-0">
              <div className="absolute -inset-10 md:-inset-20 bg-brand-magenta/10 blur-[60px] md:blur-[120px] rounded-full" />
              <div className="relative rounded-2xl md:rounded-[3rem] overflow-hidden border-4 md:border-8 border-white/5 shadow-2xl">
                <img 
                  src="https://i.ibb.co/C5zwfWsz/assessement-comercial.jpg" 
                  alt="Rossin Vendas Strategy" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                />
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* ENTREGÁVEIS */}
      <Section className="bg-brand-white py-16 md:py-24">
        <FadeIn>
          <div className="text-center mb-12 md:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter mb-4 md:mb-6 leading-none text-brand-black">
              O que entregamos na <br />
              <span className="text-brand-magenta italic">Implantação de Gestão de Carteira:</span>
            </h2>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-12 md:mb-16">
          {[
            {
              icon: Target,
              title: "Análise de Base",
              desc: "Diagnóstico profundo da saúde da sua carteira para identificar quem são os clientes de maior valor e quem está em risco."
            },
            {
              icon: Settings,
              title: "Jornada do Cliente",
              desc: "Desenho do caminho do cliente após a compra, garantindo um Onboarding impecável e sucessos rápidos."
            },
            {
              icon: Database,
              title: "Ferramentas de Saúde",
              desc: "Implementação de indicadores como NPS e Health Score dentro do seu CRM, com direcionamentos para automações."
            },
            {
              icon: FileText,
              title: "Scripts de Expansão",
              desc: "Roteiros para reuniões de revisão de resultados (QBR) e técnicas para oferecer Upsell e Cross-sell com naturalidade."
            },
            {
              icon: GraduationCap,
              title: "Capacitação de Perfil 'Farmer'",
              desc: "Treinamento da equipe para desenvolver visão consultiva e estratégica sobre a conta do cliente."
            },
            {
              icon: ChartColumn,
              title: "Gestão de LTV e Churn",
              desc: "Monitoramento rigoroso do tempo que o cliente fica na casa e das taxas de retenção."
            }
          ].map((item, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="h-full p-8 md:p-10 bg-white rounded-2xl md:rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-brand-magenta/5 rounded-bl-full -mr-12 -mt-12 md:-mr-16 md:-mt-16 group-hover:bg-brand-magenta/10 transition-colors" />
                <div className="w-12 h-12 md:w-16 md:h-16 bg-brand-magenta/10 rounded-xl md:rounded-2xl flex items-center justify-center mb-6 md:mb-8 group-hover:bg-brand-magenta group-hover:text-white transition-all duration-500 text-brand-magenta">
                  <item.icon className="w-7 h-7 md:w-9 md:h-9" />
                </div>
                <h3 className="text-2xl md:text-3xl font-black mb-4 md:mb-6 leading-tight text-brand-black">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed text-base md:text-lg font-medium">{item.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn>
          <div className="text-center">
            <CTAButton 
              variant="whatsapp"
              message="Olá, vi os 6 passos da implantação de Gestão de Carteira e preciso organizar meu pós-venda dessa forma. Podemos falar?"
            >
              Quero estruturar meu setor de gestão de clientes
            </CTAButton>
          </div>
        </FadeIn>
      </Section>

      {/* GANHOS */}
      <Section className="bg-brand-magenta text-white py-20 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <FadeIn>
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[0.9] tracking-tighter mb-10 md:mb-16">
              O que a sua empresa ganha ao focar na base?
            </h2>
            
            <div className="space-y-8 md:space-y-10">
              {[
                { title: "Aumento do LTV", desc: "Clientes que ficam mais tempo e gastam mais com a sua marca." },
                { title: "Redução grande do CAC", desc: "Receita nova vindo de clientes que você já possui, eliminando custos de publicidade." },
                { title: "Blindagem contra Concorrência", desc: "Um cliente que recebe atenção proativa e enxerga resultados não troca de fornecedor por preço." },
                { title: "Mais Indicações Ativas", desc: "Uma estrutura que gera novos clientes a partir dos atuais, de maneira previsível." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 md:gap-6 items-start">
                  <div className="mt-1 bg-white text-brand-magenta p-1 rounded-full shrink-0">
                    <Check className="w-5 h-5 md:w-7 md:h-7" />
                  </div>
                  <div>
                    <h4 className="text-2xl md:text-3xl font-black mb-1 md:mb-2 tracking-tight">{item.title}</h4>
                    <p className="text-white/80 text-lg md:text-xl font-medium leading-snug">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 md:mt-16">
              <CTAButton 
                variant="whatsapp"
                message="Olá, busco aumentar a retenção e o faturamento dentro da minha base atual. Qual o próximo passo?"
                className="bg-brand-black text-white hover:bg-brand-black/90"
              >
                Quero aumentar a lucratividade da minha carteira
              </CTAButton>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="relative mt-8 lg:mt-0">
              <div className="absolute inset-0 bg-white/20 blur-[60px] md:blur-[100px] rounded-full" />
              <div className="relative aspect-[9/16] w-full max-w-sm mx-auto lg:max-w-md rounded-2xl md:rounded-[3rem] overflow-hidden shadow-[0_0_80px_rgba(255,255,255,0.2)] border-4 md:border-8 border-white/5">
                 <img 
                  src="https://i.ibb.co/236Vx363/Imagem-Site-Gestao-de-Carteira.png" 
                  alt="Resultados em Vendas" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* AUTORIDADE */}
      <Section className="bg-white py-20 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <FadeIn>
            <div className="relative rounded-2xl md:rounded-[3rem] overflow-hidden shadow-2xl group border-4 md:border-8 border-white/5 bg-brand-black">
              <img 
                src="https://i.ibb.co/wZXmx1Bn/Map-RP-IMG-03.png" 
                alt="Ribeirão Preto Region" 
                className="w-full h-auto object-contain grayscale group-hover:grayscale-0 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/90 via-brand-black/20 to-transparent flex items-end p-6 md:p-12 pointer-events-none">
                <div className="flex items-center gap-3 md:gap-4 text-white">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-brand-magenta rounded-full flex items-center justify-center">
                    <MapPin className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <span className="font-black text-xl md:text-3xl tracking-tighter uppercase">
                    Ribeirão Preto e Região
                  </span>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-[0.9] tracking-tighter mb-6 md:mb-10 text-brand-black">
              Autoridade B2B em <br />
              <span className="text-brand-magenta italic">Ribeirão Preto e Região</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-10 md:mb-12 font-medium">
              Pela proximidade e vivência no interior de SP, o especialista tem contato próximo com as empresas e consegue conectar regionalmente a um ecossistema de parceiros que ajudará no desenvolvimento comercial de sua empresa, principalmente nos segmentos AGRO, INDUSTRIAL, TECNOLOGIA e de SERVIÇOS ESPECIALIZADOS. Vamos fortalecer as empresas do interior paulista!
            </p>
            <CTAButton 
              variant="whatsapp"
              message="Olá! Minha empresa é da região e preciso profissionalizar nosso relacionamento com os clientes atuais. Podemos conversar?"
            >
              Conversar com um especialista sobre minha base
            </CTAButton>
          </FadeIn>
        </div>
      </Section>

      <ParceirosSection />

      {/* FAQ */}
      <Section className="bg-brand-white py-24 md:py-40">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-center mb-12 md:mb-24 tracking-tighter text-brand-black leading-none">
              Dúvidas Frequentes
            </h2>
          </FadeIn>

          <FadeIn delay={0.2}>
            <FAQSection data={FAQ_DATA} />

            <div className="text-center">
              <CTAButton 
                variant="whatsapp"
                message="Olá, li o FAQ mas tenho uma dúvida sobre como gerir minha carteira de clientes que é [descreva seu cenário]."
              >
                Tirar uma dúvida específica sobre minha carteira
              </CTAButton>
            </div>
          </FadeIn>
        </div>
      </Section>
    </>
  );
}
