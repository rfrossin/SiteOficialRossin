import React from 'react';
import { Link } from 'react-router-dom';
import { Target, Zap, Briefcase, Check, ArrowRight } from 'lucide-react';
import { Section, FadeIn, CTAButton } from '../../components/ui';

export default function EsteirasDeVendas() {
  const esteiras = [
    {
      id: "eficiencia",
      icon: Zap,
      title: "Implantação de Eficiência em Vendas",
      desc: "Foco total em aumentar a taxa de conversão e reduzir o ciclo de vendas. Ajustamos as etapas do funil, os gatilhos de passagem e a forma como seu time conduz as negociações.",
      path: "/solucoes/esteiras/eficiencia",
      benefits: [
        "Aumento da taxa de conversão",
        "Redução do ciclo de vendas",
        "Padronização do discurso de vendas",
        "Controle rígido do funil (CRM)"
      ]
    },
    {
      id: "prospeccao",
      icon: Target,
      title: "Implantação de Prospecção",
      desc: "Chega de depender apenas de indicações. Estruturamos sua máquina de Outbound para buscar clientes de forma ativa, previsível e escalável.",
      path: "/solucoes/esteiras/prospeccao",
      benefits: [
        "Definição do Perfil Ideal de Cliente (ICP)",
        "Criação de cadências de prospecção",
        "Treinamento de SDRs/BDRs",
        "Métricas de topo de funil"
      ]
    },
    {
      id: "carteira",
      icon: Briefcase,
      title: "Implantação de Gestão de Carteira",
      desc: "Vender para quem já é cliente é mais barato. Estruturamos rotinas de cross-sell, up-sell e reativação para maximizar o LTV (Lifetime Value) da sua base.",
      path: "/solucoes/esteiras/gestao-carteira",
      benefits: [
        "Segmentação da base de clientes",
        "Rotinas de pós-venda e CS",
        "Estratégias de reativação de inativos",
        "Aumento de ticket médio e LTV"
      ]
    }
  ];

  return (
    <>
      {/* HERO */}
      <Section className="pt-20 md:pt-32 pb-16 md:pb-24 relative overflow-hidden bg-brand-white">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-brand-magenta/10 text-brand-magenta font-black text-[10px] md:text-xs tracking-[0.2em] uppercase rounded-full mb-6 md:mb-8">
              <Target className="w-3 h-3 md:w-4 md:h-4 fill-current" />
              ESTEIRAS DE VENDAS
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[0.9] tracking-tighter mb-6 md:mb-8 text-brand-black">
              Implantações Modulares <br />
              <span className="text-brand-magenta">para resultados rápidos.</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-10 leading-relaxed font-medium">
              Nem toda empresa precisa de uma estruturação completa de imediato. As Esteiras de Vendas são projetos focados em resolver um gargalo específico da sua operação com agilidade.
            </p>
          </FadeIn>
        </div>
      </Section>

      {/* ESTEIRAS */}
      <Section className="bg-brand-black text-white py-20 md:py-32">
        <div className="grid lg:grid-cols-3 gap-8">
          {esteiras.map((esteira, index) => (
            <FadeIn key={index} delay={index * 0.1}>
              <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all duration-300 h-full flex flex-col relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-magenta/10 rounded-bl-full -mr-16 -mt-16 group-hover:bg-brand-magenta/20 transition-colors" />
                
                <div className="w-16 h-16 bg-brand-magenta/20 rounded-2xl flex items-center justify-center mb-8 text-brand-magenta">
                  <esteira.icon className="w-8 h-8" />
                </div>
                
                <h3 className="text-3xl font-black mb-4">{esteira.title}</h3>
                <p className="text-gray-400 text-lg mb-8 leading-relaxed flex-grow">
                  {esteira.desc}
                </p>
                
                <div className="bg-white/5 rounded-2xl p-6 mb-8">
                  <h4 className="text-lg font-bold mb-4 uppercase tracking-tight text-white">Resultados:</h4>
                  <ul className="space-y-3">
                    {esteira.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-300 font-medium">
                        <Check className="w-5 h-5 text-brand-magenta shrink-0 mt-0.5" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link 
                  to={esteira.path}
                  className="inline-flex items-center justify-center bg-brand-magenta text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-brand-black transition-all duration-300 shadow-xl mt-auto w-full text-base group"
                >
                  Saiba mais sobre a esteira
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>
    </>
  );
}
