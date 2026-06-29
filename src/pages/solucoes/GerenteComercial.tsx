import React from 'react';
import { Briefcase, CheckCircle2, Check } from 'lucide-react';
import { Section, FadeIn, CTAButton } from '../../components/ui';

export default function GerenteComercial() {
  const pacotes = [
    {
      nome: "Direcionamento",
      frequencia: "1x por mês",
      valor: "R$ 1.800",
      indicacao: "Empresas pequenas que precisam de direcionamento pontual, ou empresas que já possuem um gerente comercial ativo e buscam apoio estratégico.",
      features: ["1 Sessão mensal (1 período)", "Acompanhamento online diário", "Revisão de indicadores"]
    },
    {
      nome: "Acompanhamento",
      frequencia: "2x por mês",
      valor: "R$ 2.500",
      indicacao: "Empresas com um coordenador e time pequeno de vendedores, ou empresas que já possuem gerente comercial.",
      features: ["2 Sessões mensais (2 períodos)", "Acompanhamento online diário", "Ajuste de rotas quinzenal", "Apoio tático à equipe"]
    },
    {
      nome: "Mentoria Executiva",
      frequencia: "4x por mês",
      valor: "R$ 3.500",
      indicacao: "Empresas de médio porte, com coordenador mas sem gerente comercial ativo.",
      features: ["4 Sessões mensais (4 períodos)", "Acompanhamento online diário", "Gestão semanal de pipeline", "Mentoria de liderança"]
    },
    {
      nome: "Gerência Fractional",
      frequencia: "1 dia por semana",
      valor: "R$ 7.000",
      indicacao: "Empresas de médio porte sem gerente comercial, que precisam de alguém assumindo a cadeira estrategicamente.",
      features: ["1 dia integral por semana", "Acompanhamento online diário", "Participação em reuniões gerenciais", "Responsabilidade sobre estruturação"]
    }
  ];

  return (
    <>
      {/* HERO */}
      <Section className="pt-20 md:pt-32 pb-16 md:pb-24 relative overflow-hidden bg-brand-white">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-brand-magenta/10 text-brand-magenta font-black text-[10px] md:text-xs tracking-[0.2em] uppercase rounded-full mb-6 md:mb-8">
              <Briefcase className="w-3 h-3 md:w-4 md:h-4 fill-current" />
              GERENTE COMERCIAL ON DEMAND
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[0.9] tracking-tighter mb-6 md:mb-10 text-brand-black">
              Liderança comercial <br />
              <span className="text-brand-magenta">sob medida.</span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-700 mb-8 md:mb-12 leading-tight font-medium max-w-xl">
              Tenha um executivo de vendas orientando seu time ou apoiando sua atual gerência por uma fração do custo de um profissional CLT sênior.
            </p>
            <CTAButton 
              variant="whatsapp"
              message="Olá! Gostaria de falar sobre o serviço de Gerente Comercial ON DEMAND."
              className="w-full sm:w-auto"
            >
              Consultar disponibilidade
            </CTAButton>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <div className="relative group mt-8 lg:mt-0">
              <div className="absolute -inset-4 bg-brand-magenta/20 blur-2xl md:blur-3xl rounded-full opacity-50 group-hover:opacity-100 transition-opacity" />
              <div className="relative aspect-video bg-brand-black rounded-2xl md:rounded-[2.5rem] shadow-[0_0_100px_rgba(0,0,0,0.1)] overflow-hidden border-4 md:border-[12px] border-brand-black p-8 md:p-12 flex flex-col justify-center">
                <h3 className="text-3xl font-black text-white mb-6">Por que Fractional?</h3>
                <ul className="space-y-4">
                  {[
                    "Custo acessível vs. Diretor CLT",
                    "Apoio para Gerentes atuais (Mentoria)",
                    "Foco exclusivo em resultados e processos",
                    "Acompanhamento diário para dúvidas"
                  ].map((item, i) => (
                    <li key={i} className="flex gap-3 text-gray-300 text-lg md:text-xl font-medium">
                      <CheckCircle2 className="w-6 h-6 text-brand-magenta shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* PACOTES */}
      <Section className="bg-brand-black py-24 md:py-32">
        <div className="text-center mb-16 md:mb-24">
          <FadeIn>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-6 leading-none text-white">
              Planos de Acompanhamento
            </h2>
            <p className="text-xl text-gray-400 font-medium max-w-2xl mx-auto">
              Todos os planos incluem acompanhamento online diário para dúvidas e ações em andamento da sua equipe.
            </p>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pacotes.map((pacote, index) => (
            <FadeIn key={index} delay={index * 0.1}>
              <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all duration-300 h-full flex flex-col relative overflow-hidden group">
                {index === 2 && (
                  <div className="absolute top-0 inset-x-0 bg-brand-magenta text-white text-center py-1 text-xs font-black tracking-widest uppercase">
                    Mais Popular
                  </div>
                )}
                <div className={`mt-4 mb-6 ${index === 2 ? 'text-brand-magenta' : 'text-white'}`}>
                  <h3 className="text-2xl font-black mb-1">{pacote.nome}</h3>
                  <div className="text-sm font-bold opacity-70 uppercase tracking-widest">{pacote.frequencia}</div>
                </div>
                
                <div className="mb-6">
                  <span className="text-4xl font-black text-white">{pacote.valor}</span>
                  <span className="text-gray-500 font-medium">/mês</span>
                </div>
                
                <p className="text-gray-400 text-sm mb-8 min-h-[80px]">
                  {pacote.indicacao}
                </p>
                
                <ul className="space-y-4 mb-8 flex-grow">
                  {pacote.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-300 text-sm font-medium">
                      <Check className="w-4 h-4 text-brand-magenta shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <CTAButton 
                  variant={index === 2 ? "primary" : "secondary"}
                  message={`Olá! Tenho interesse no pacote ${pacote.nome} do Gerente Comercial ON DEMAND.`}
                  className="w-full text-sm py-4 border border-white/10"
                >
                  Selecionar Plano
                </CTAButton>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>
    </>
  );
}
