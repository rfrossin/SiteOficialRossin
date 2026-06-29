import React, { useState } from 'react';
import { 
  CheckCircle2, AlertCircle, Target, Settings, Database, 
  Zap, FileText, GraduationCap, BarChart3, MapPin, Check
} from 'lucide-react';
import { Section, FadeIn, CTAButton, AccordionItem, FAQItem } from '../../components/ui';
import { ParceirosSection } from '../../components/ParceirosSection';

const FAQ_DATA: FAQItem[] = [
  {
    question: "Quanto tempo dura o projeto?",
    answer: "Depende da complexidade da operação, mas normalmente ocorre em fases estruturadas de diagnóstico, implementação e acompanhamento."
  },
  {
    question: "O Assessment já inclui a implementação?",
    answer: "Não. O Assessment identifica os gargalos e define o plano de ação. A implementação é apresentada posteriormente."
  },
  {
    question: "Vocês implantam CRM?",
    answer: "Sim. Estruturamos, configuramos e implementamos CRM conforme a necessidade da operação."
  },
  {
    question: "Vocês treinam a equipe?",
    answer: "Sim. O treinamento e a adoção dos processos fazem parte da implementação."
  },
  {
    question: "Serve para qualquer empresa?",
    answer: "A solução é focada em empresas B2B que desejam profissionalizar e estruturar sua área comercial."
  }
];

export default function EstruturacaoComercial() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  return (
    <>
      {/* BLOCO 1: HERO SECTION */}
      <Section className="pt-20 md:pt-32 pb-16 md:pb-24 relative overflow-hidden">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-brand-magenta/10 text-brand-magenta font-black text-[10px] md:text-xs tracking-[0.2em] uppercase rounded-full mb-6 md:mb-8">
              <Zap className="w-3 h-3 md:w-4 md:h-4 fill-current" />
              ESTRUTURAÇÃO COMERCIAL B2B 360º
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[0.9] tracking-tighter mb-6 md:mb-10 text-brand-black">
              Sua empresa vende. <br />
              <span className="text-brand-magenta">Mas você realmente controla suas vendas?</span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-700 mb-8 md:mb-12 leading-tight font-medium max-w-xl">
              Chega de crescer no improviso. Implementamos processos, gestão, CRM, indicadores e governança comercial para transformar sua operação de vendas em uma máquina previsível e escalável.
            </p>
            <CTAButton 
              variant="whatsapp"
              message="Olá! Gostaria de falar sobre a Estruturação de Gestão Comercial 360º."
              className="w-full sm:w-auto"
            >
              Falar com o Rossin agora
            </CTAButton>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <div className="relative group mt-8 lg:mt-0">
              <div className="absolute -inset-4 bg-brand-magenta/20 blur-2xl md:blur-3xl rounded-full opacity-50 group-hover:opacity-100 transition-opacity" />
              <div className="relative aspect-video bg-brand-black rounded-2xl md:rounded-[2.5rem] shadow-[0_0_100px_rgba(0,0,0,0.1)] overflow-hidden border-4 md:border-[12px] border-brand-black group">
                <iframe 
                  className="w-full h-full absolute inset-0 z-10"
                  src="https://www.youtube.com/embed/dWkTMUcd-HY?si=w7aN_qYd8uXQ1eL-&rel=0" 
                  title="YouTube video player" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                  referrerPolicy="strict-origin-when-cross-origin" 
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* BLOCO 2: AGITAÇÃO DA DOR */}
      <Section className="bg-white border-y border-gray-100 py-16 md:py-24">
        <FadeIn>
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter mb-6 md:mb-8 leading-none">
              Seu crescimento comercial está <br className="hidden md:block" />
              <span className="text-brand-magenta italic underline decoration-4 md:decoration-8 underline-offset-[8px] md:underline-offset-[12px]">travado por estes cenários?</span>
            </h2>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-4 md:gap-6 mb-12 md:mb-16">
          {[
            "Cada vendedor trabalha de um jeito.",
            "O CRM não reflete a realidade.",
            "Não existe previsibilidade de vendas.",
            "O gestor vive apagando incêndios.",
            "O funil comercial não é confiável.",
            "Falta clareza sobre os números.",
            "As metas não são acompanhadas corretamente.",
            "O crescimento depende de pessoas específicas."
          ].map((pain, index) => (
            <div key={index}>
              <FadeIn delay={index * 0.1}>
                <div className="flex gap-4 md:gap-6 p-6 md:p-8 bg-brand-white rounded-2xl md:rounded-[2rem] border border-gray-100 hover:border-brand-magenta/30 hover:shadow-2xl transition-all group h-full items-center">
                  <div className="shrink-0 w-10 h-10 md:w-12 md:h-12 bg-brand-magenta/10 rounded-lg md:rounded-xl flex items-center justify-center group-hover:bg-brand-magenta transition-colors text-brand-magenta group-hover:text-white">
                    <AlertCircle className="w-6 h-6 md:w-7 md:h-7" />
                  </div>
                  <p className="text-lg md:text-xl font-bold text-gray-800 leading-snug">{pain}</p>
                </div>
              </FadeIn>
            </div>
          ))}
        </div>

        <FadeIn>
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-10 md:mb-12 relative">
              <span className="absolute -top-6 md:-top-10 left-1/2 -translate-x-1/2 text-7xl md:text-9xl text-brand-magenta/10 font-black">"</span>
              <p className="text-xl sm:text-2xl md:text-4xl font-black text-gray-900 leading-tight italic relative z-10">
                Vender é importante. Mas sem gestão comercial, o crescimento vira uma sequência de surpresas, retrabalho e falta de controle.
              </p>
            </div>
            <CTAButton 
              variant="whatsapp"
              message="Olá, me identifiquei com os desafios e quero estruturar minha gestão comercial."
              className="w-full sm:w-auto"
            >
              Quero estruturar minha gestão comercial
            </CTAButton>
          </div>
        </FadeIn>
      </Section>

      {/* BLOCO 3: A NOSSA SOLUÇÃO */}
      <Section className="bg-brand-black text-brand-white py-20 md:py-32 overflow-hidden">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <FadeIn>
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[0.9] tracking-tighter mb-6 md:mb-10">
              Menos consultoria. <br />
              <span className="text-brand-magenta">Mais implementação.</span>
            </h2>
            <p className="text-lg md:text-2xl text-gray-400 leading-relaxed mb-10 md:mb-12 font-medium">
              Diferente de projetos que entregam relatórios e desaparecem, nós estruturamos e implementamos a operação comercial junto com sua empresa. Unimos estratégia, processos, tecnologia e capacitação para criar uma gestão comercial sólida e sustentável.
            </p>
            <CTAButton 
              variant="primary"
              message="Olá! Quero entender como funciona a Estruturação de Gestão Comercial."
              className="w-full sm:w-auto"
            >
              Entender como funciona
            </CTAButton>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="relative mt-8 lg:mt-0">
              <div className="absolute -inset-10 md:-inset-20 bg-brand-magenta/10 blur-[60px] md:blur-[120px] rounded-full" />
              <div className="relative rounded-2xl md:rounded-[3rem] overflow-hidden border-4 md:border-8 border-white/5 shadow-2xl">
                <img 
                  src="https://i.ibb.co/nMnzV0rZ/Treinamento-IMG-01.jpg" 
                  alt="Rossin Vendas Strategy" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 cursor-pointer"
                  onClick={(e) => e.currentTarget.classList.toggle('grayscale')}
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* BLOCO 4: O MAPA DE ENTREGÁVEIS */}
      <Section className="bg-brand-white py-16 md:py-24">
        <FadeIn>
          <div className="text-center mb-12 md:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter mb-4 md:mb-6 leading-none">
              O que entregamos na <br />
              <span className="text-brand-magenta italic">Estruturação 360º:</span>
            </h2>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-12 md:mb-16">
          {[
            { icon: Target, title: "Diagnóstico Comercial", desc: "Mapeamento completo da operação comercial e dos gargalos de crescimento." },
            { icon: Settings, title: "Processos Comerciais", desc: "Estruturação do fluxo comercial, responsabilidades, etapas e regras operacionais." },
            { icon: BarChart3, title: "Gestão por Indicadores", desc: "Definição dos KPIs, metas, rituais e acompanhamento gerencial." },
            { icon: Database, title: "CRM e Tecnologia", desc: "Implementação de CRM, automações, integrações e governança dos dados." },
            { icon: FileText, title: "Playbook Comercial", desc: "Documentação completa dos processos, metodologias e boas práticas." },
            { icon: GraduationCap, title: "Capacitação da Equipe", desc: "Treinamentos práticos para garantir a adoção dos processos definidos." }
          ].map((item, index) => (
            <div key={index} className={index === 5 ? "md:col-span-2 lg:col-span-1" : ""}>
              <FadeIn delay={index * 0.05}>
                <div className="h-full p-8 md:p-10 bg-white rounded-2xl md:rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all group relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-brand-magenta/5 rounded-bl-full -mr-12 -mt-12 md:-mr-16 md:-mt-16 group-hover:bg-brand-magenta/10 transition-colors" />
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-brand-magenta/10 rounded-xl md:rounded-2xl flex items-center justify-center mb-6 md:mb-8 group-hover:bg-brand-magenta group-hover:text-white transition-all duration-500 text-brand-magenta">
                    <item.icon className="w-7 h-7 md:w-9 md:h-9" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-black mb-4 md:mb-6 leading-tight">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-base md:text-lg font-medium">{item.desc}</p>
                </div>
              </FadeIn>
            </div>
          ))}
        </div>

        <FadeIn>
          <div className="text-center">
            <CTAButton 
              variant="whatsapp"
              message="Olá, vi os passos da Estruturação de Gestão Comercial e gostaria de entender como funciona."
              className="w-full sm:w-auto"
            >
              Quero entender essa estrutura
            </CTAButton>
          </div>
        </FadeIn>
      </Section>

      {/* BLOCO 5: VISÃO DE FUTURO */}
      <Section className="bg-brand-magenta text-white py-20 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <FadeIn>
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[0.9] tracking-tighter mb-10 md:mb-16">
              O que muda na sua empresa?
            </h2>
            <div className="space-y-8 md:space-y-10">
              {[
                { title: "Governança", desc: "Você passa a ter clareza sobre tudo o que acontece na área comercial." },
                { title: "Previsibilidade", desc: "Decisões baseadas em números e não em percepções." },
                { title: "Escalabilidade", desc: "A empresa cresce sem depender exclusivamente de pessoas específicas." },
                { title: "Controle", desc: "Processos claros, métricas confiáveis e gestão consistente." }
              ].map((benefit, index) => (
                <div key={index} className="flex gap-4 md:gap-6 items-start">
                  <div className="mt-1 bg-white text-brand-magenta p-1 rounded-full shrink-0">
                    <Check className="w-5 h-5 md:w-7 md:h-7" />
                  </div>
                  <div>
                    <h4 className="text-2xl md:text-3xl font-black mb-1 md:mb-2 tracking-tight">{benefit.title}</h4>
                    <p className="text-white/80 text-lg md:text-xl font-medium leading-snug">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-12 md:mt-16">
              <CTAButton 
                variant="secondary"
                message="Olá, busco mais controle comercial para o meu negócio. Como pode me ajudar?"
                className="w-full sm:w-auto"
              >
                Quero mais controle comercial
              </CTAButton>
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="relative mt-8 lg:mt-0">
              <div className="absolute inset-0 bg-white/20 blur-[60px] md:blur-[100px] rounded-full" />
              <div className="relative aspect-[9/16] w-full max-w-sm mx-auto lg:max-w-md rounded-2xl md:rounded-[3rem] overflow-hidden shadow-[0_0_80px_rgba(255,255,255,0.2)] border-4 md:border-8 border-white/5">
                <img 
                  src="https://i.ibb.co/VYMQ0KDc/Imagem-Site-Estrutura-o-Comercial.png" 
                  alt="Rossin Results" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* BLOCO 6: DIFERENCIAL */}
      <Section className="bg-brand-white py-16 md:py-24 border-b border-gray-100">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter mb-6 md:mb-8 leading-none">
              O problema não é vender. <br />
              <span className="text-brand-magenta italic">O problema é crescer sem estrutura.</span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-10 font-medium">
              Muitas empresas investem em <strong>Treinamento, CRM, Marketing e Prospecção</strong>, mas continuam sofrendo porque a gestão comercial permanece desorganizada. Nós construímos a base necessária para que todas essas iniciativas funcionem juntas.
            </p>
          </FadeIn>
        </div>
      </Section>

      {/* BLOCO 7: ASSESSMENT */}
      <Section className="bg-brand-black text-brand-white py-20 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <FadeIn delay={0.2}>
            <div className="relative mt-8 lg:mt-0">
              <div className="absolute -inset-10 md:-inset-20 bg-brand-magenta/10 blur-[60px] md:blur-[120px] rounded-full" />
              <div className="relative rounded-2xl md:rounded-[3rem] overflow-hidden border-4 md:border-8 border-white/5 shadow-2xl">
                <img 
                  src="https://i.ibb.co/C5zwfWsz/assessement-comercial.jpg" 
                  alt="Assessment Comercial" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 cursor-pointer"
                  onClick={(e) => e.currentTarget.classList.toggle('grayscale')}
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </FadeIn>
          <FadeIn>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-[0.9] tracking-tighter mb-6 md:mb-10">
              Tudo começa pelo <br />
              <span className="text-brand-magenta">Assessment Comercial.</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-400 leading-relaxed mb-8 font-medium">
              Antes de implementar qualquer solução, realizamos um diagnóstico profundo da sua operação. Analisamos: <strong>Processos, Pessoas, Indicadores, CRM, Gestão, Tecnologia, Prospecção, Atendimento e Pipeline.</strong>
            </p>
            <div className="bg-white/5 rounded-2xl p-6 md:p-8 mb-10">
              <h4 className="text-xl font-bold mb-4 text-white">Ao final, você recebe:</h4>
              <ul className="space-y-3">
                {[
                  "Diagnóstico completo",
                  "Principais gargalos",
                  "Oportunidades de melhoria",
                  "Plano de evolução comercial",
                  "Direcionamento estratégico"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-300 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-brand-magenta shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <CTAButton 
              variant="primary"
              message="Olá! Quero solicitar um Assessment Comercial para minha empresa."
              className="w-full sm:w-auto"
            >
              Solicitar Assessment
            </CTAButton>
          </FadeIn>
        </div>
      </Section>

      {/* BLOCO 8: RESULTADOS */}
      <Section className="bg-brand-white py-20 md:py-32">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter mb-6 leading-none">
                Empresas estruturadas <br />
                <span className="text-brand-magenta italic">crescem melhor.</span>
              </h2>
              <p className="text-xl md:text-2xl text-gray-600 font-medium">Quando existe processo, gestão e governança:</p>
            </div>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-12 md:mb-16">
            {[
              "O CRM passa a refletir a realidade.",
              "Os gestores conseguem prever resultados.",
              "A equipe trabalha de forma padronizada.",
              "Os indicadores orientam as decisões.",
              "O crescimento deixa de ser um risco."
            ].map((result, i) => (
              <FadeIn delay={i * 0.1} key={i} className={i === 4 ? "md:col-span-2 md:w-1/2 md:mx-auto" : ""}>
                 <div className="flex items-center gap-4 p-6 bg-brand-white border border-gray-100 shadow-sm rounded-2xl hover:border-brand-magenta/30 hover:shadow-lg transition-all group">
                    <div className="w-10 h-10 bg-brand-magenta/10 rounded-full flex items-center justify-center shrink-0 group-hover:bg-brand-magenta transition-colors">
                      <Check className="w-5 h-5 text-brand-magenta group-hover:text-white" />
                    </div>
                    <p className="text-lg md:text-xl font-bold text-gray-800">{result}</p>
                 </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn>
            <div className="text-center">
              <CTAButton 
                variant="whatsapp"
                message="Olá! Quero estruturar minha operação comercial."
                className="w-full sm:w-auto"
              >
                Quero estruturar minha operação
              </CTAButton>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* BLOCO 9: AUTORIDADE E FIT REGIONAL */}
      <Section className="bg-white py-20 md:py-32 border-t border-gray-100">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <FadeIn>
            <div className="relative rounded-2xl md:rounded-[3rem] overflow-hidden shadow-2xl group">
              <img 
                src="https://i.ibb.co/wZXmx1Bn/Map-RP-IMG-03.png" 
                alt="Ribeirão Preto Region" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 cursor-pointer"
                onClick={(e) => e.currentTarget.classList.toggle('grayscale')}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/90 via-brand-black/20 to-transparent flex items-end p-6 md:p-12">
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
              Autoridade B2B em <br />
              <span className="text-brand-magenta italic">Ribeirão Preto e Região</span>
            </h2>
            <p className="text-lg md:text-2xl text-gray-700 leading-relaxed mb-10 md:mb-12 font-medium">
              Atuamos ajudando empresas B2B a estruturarem seus processos comerciais, implantarem tecnologia e criarem previsibilidade de crescimento. Entendemos a realidade de empresas dos segmentos: <strong>Agro, Indústria, Tecnologia, Serviços B2B e Saúde.</strong>
            </p>
            <CTAButton 
              variant="whatsapp"
              message="Olá! Minha empresa é da região e atua no modelo B2B. Gostaria de falar com vocês sobre Estruturação Comercial."
              className="w-full sm:w-auto"
            >
              Falar com o especialista
            </CTAButton>
          </FadeIn>
        </div>
      </Section>

      {/* BLOCO 10: PARCEIROS E CLIENTES */}
      <ParceirosSection />

      {/* BLOCO 8: FAQ */}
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
                variant="whatsapp"
                message="Olá, li a página mas fiquei com uma dúvida específica sobre a implantação. Podemos conversar?"
                className="w-full sm:w-auto"
              >
                Tirar outra dúvida
              </CTAButton>
            </div>
          </FadeIn>
        </div>
      </Section>
    </>
  );
}
