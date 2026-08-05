import React, { useState, useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, ChevronDown, MessageCircle, 
  Linkedin, Instagram, Mail, MapPin, ArrowRight
} from 'lucide-react';
import { WHATSAPP_BASE_URL } from './ui';

export function Layout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);
  const [isRToolsOpen, setIsRToolsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const solutions = [
    { name: 'Estruturação Comercial 360º', path: '/solucoes/estruturacao' },
    { name: 'Treinamentos', path: '/solucoes/treinamentos' },
    { 
      name: 'Esteiras de Vendas', 
      path: '/solucoes/esteiras',
      sub: [
        { name: 'Eficiência em Vendas', path: '/solucoes/esteiras/eficiencia' },
        { name: 'Prospecção de Novos Clientes', path: '/solucoes/esteiras/prospeccao' },
        { name: 'Gestão de Carteira', path: '/solucoes/esteiras/gestao-carteira' }
      ]
    },
    { name: 'Gerente Comercial ON DEMAND', path: '/solucoes/gerente-on-demand' },
  ];

  const rtools = [
    { name: 'GMC - Gestão de Metas e Comissões', path: '/rtools/gmc' }
  ];

  return (
    <div className="bg-brand-white selection:bg-brand-magenta selection:text-white font-sans min-h-screen flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-brand-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-5 md:px-12 lg:px-24 h-20 flex items-center justify-between">
          <Link to="/" className="text-2xl md:text-3xl font-black tracking-tighter">
            ROSSIN<span className="text-brand-magenta">.</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link to="/" className={`font-bold hover:text-brand-magenta transition-colors ${location.pathname === '/' ? 'text-brand-magenta' : 'text-brand-black'}`}>
              Início
            </Link>
            
            <Link to="/especialista" className={`font-bold hover:text-brand-magenta transition-colors ${location.pathname === '/especialista' ? 'text-brand-magenta' : 'text-brand-black'}`}>
              O Especialista
            </Link>
            
            <div className="relative group" onMouseEnter={() => setIsSolutionsOpen(true)} onMouseLeave={() => setIsSolutionsOpen(false)}>
              <button className="flex items-center gap-1 font-bold hover:text-brand-magenta transition-colors">
                Soluções <ChevronDown className="w-4 h-4" />
              </button>
              
              <AnimatePresence>
                {isSolutionsOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 pt-4"
                  >
                    <div className="bg-white border border-gray-100 shadow-xl rounded-2xl py-2 w-72">
                      {solutions.map((s, i) => (
                        <div key={i}>
                          <Link 
                            to={s.path}
                            className="block px-4 py-2 hover:bg-brand-magenta/5 hover:text-brand-magenta font-medium transition-colors"
                          >
                            {s.name}
                          </Link>
                          {s.sub && (
                            <div className="pl-4 pb-2">
                              {s.sub.map((sub, j) => (
                                <Link 
                                  key={j} 
                                  to={sub.path}
                                  className="block px-4 py-1.5 text-sm text-gray-500 hover:text-brand-magenta transition-colors"
                                >
                                  ↳ {sub.name}
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="relative group" onMouseEnter={() => setIsRToolsOpen(true)} onMouseLeave={() => setIsRToolsOpen(false)}>
              <button className="flex items-center gap-1 font-bold hover:text-brand-magenta transition-colors">
                R.Tools <ChevronDown className="w-4 h-4" />
              </button>
              
              <AnimatePresence>
                {isRToolsOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 pt-4"
                  >
                    <div className="bg-white border border-gray-100 shadow-xl rounded-2xl py-2 w-72">
                      {rtools.map((s, i) => (
                        <div key={i}>
                          <Link 
                            to={s.path}
                            className="block px-4 py-2 hover:bg-brand-magenta/5 hover:text-brand-magenta font-medium transition-colors"
                          >
                            {s.name}
                          </Link>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <a 
              href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent("Olá! Gostaria de falar com o Rossin.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-magenta text-white px-6 py-2.5 rounded-full font-bold hover:bg-brand-magenta/90 transition-colors uppercase tracking-tight text-sm"
            >
              Falar com Rossin
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 text-brand-black"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden bg-white border-b border-gray-100 overflow-hidden"
            >
              <div className="px-5 py-6 flex flex-col gap-4">
                <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="font-bold text-lg">Início</Link>
                <Link to="/especialista" onClick={() => setIsMobileMenuOpen(false)} className="font-bold text-lg">O Especialista</Link>
                <div className="font-bold text-lg text-gray-400">Soluções:</div>
                <div className="flex flex-col gap-2 pl-4 border-l-2 border-brand-magenta/20">
                  {solutions.map((s, i) => (
                    <div key={i} className="flex flex-col gap-2">
                      <Link 
                        to={s.path}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="font-medium text-brand-black"
                      >
                        {s.name}
                      </Link>
                      {s.sub && (
                        <div className="flex flex-col gap-2 pl-4 border-l border-gray-200">
                          {s.sub.map((sub, j) => (
                            <Link 
                              key={j} 
                              to={sub.path}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="text-sm font-medium text-gray-500"
                            >
                              {sub.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="font-bold text-lg text-gray-400 mt-4">R.Tools:</div>
                <div className="flex flex-col gap-2 pl-4 border-l-2 border-brand-magenta/20">
                  {rtools.map((s, i) => (
                    <div key={i} className="flex flex-col gap-2">
                      <Link 
                        to={s.path}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="font-medium text-brand-black"
                      >
                        {s.name}
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-20">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-brand-black text-white pt-20 md:pt-32 pb-12 md:pb-16 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-20 mb-16 md:mb-24">
            <div className="lg:col-span-2">
              <div className="text-4xl md:text-6xl font-black tracking-tighter mb-6 md:mb-10">
                ROSSIN<span className="text-brand-magenta">.</span>
              </div>
              <p className="text-lg md:text-2xl font-medium max-w-md mb-8 md:mb-12 leading-tight text-gray-400">
                Transformamos processos comerciais B2B em máquinas de crescimento previsível. Menos sofrimento, mais resultados.
              </p>
              <div className="flex gap-4 md:gap-6">
                <a href="https://www.linkedin.com/in/renanrossin/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 md:w-16 md:h-16 bg-white/5 rounded-xl md:rounded-2xl flex items-center justify-center hover:bg-brand-magenta hover:-translate-y-2 transition-all duration-300">
                  <Linkedin className="w-6 h-6 md:w-8 md:h-8" />
                </a>
                <a href="https://instagram.com/rossin.renan" target="_blank" rel="noopener noreferrer" className="w-12 h-12 md:w-16 md:h-16 bg-white/5 rounded-xl md:rounded-2xl flex items-center justify-center hover:bg-brand-magenta hover:-translate-y-2 transition-all duration-300">
                  <Instagram className="w-6 h-6 md:w-8 md:h-8" />
                </a>
                <a href="mailto:rossin@rossinvendas.com" className="w-12 h-12 md:w-16 md:h-16 bg-white/5 rounded-xl md:rounded-2xl flex items-center justify-center hover:bg-brand-magenta hover:-translate-y-2 transition-all duration-300">
                  <Mail className="w-6 h-6 md:w-8 md:h-8" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-xl md:text-2xl font-black mb-6 md:mb-10 uppercase tracking-tight">Contato</h4>
              <ul className="space-y-4 md:space-y-6 text-gray-400 text-lg md:text-xl font-medium">
                <li className="flex items-center gap-3 md:gap-4">
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-brand-magenta/20 rounded-lg flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 md:w-6 md:h-6 text-brand-magenta" />
                  </div>
                  (16) 99229-6316
                </li>
                <li className="flex items-center gap-3 md:gap-4">
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-brand-magenta/20 rounded-lg flex items-center justify-center">
                    <Mail className="w-5 h-5 md:w-6 md:h-6 text-brand-magenta" />
                  </div>
                  <a href="mailto:rossin@rossinvendas.com" className="hover:text-brand-magenta transition-colors">
                    rossin@rossinvendas.com
                  </a>
                </li>
                <li className="flex items-center gap-3 md:gap-4">
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-brand-magenta/20 rounded-lg flex items-center justify-center">
                    <MapPin className="w-5 h-5 md:w-6 md:h-6 text-brand-magenta" />
                  </div>
                  Ribeirão Preto, SP
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl md:text-2xl font-black mb-6 md:mb-10 uppercase tracking-tight">Soluções</h4>
              <ul className="space-y-4 md:space-y-6 text-gray-400 text-lg md:text-xl font-medium">
                {solutions.map((item, i) => (
                  <li key={i}>
                    <Link to={item.path} className="hover:text-brand-magenta transition-colors flex items-center gap-2 group">
                      <ArrowRight className="w-4 h-4 md:w-5 md:h-5 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="pt-12 md:pt-16 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8 text-gray-500 text-base md:text-lg font-medium text-center md:text-left">
            <p>© {new Date().getFullYear()} Rossin Vendas. Todos os direitos reservados.</p>
            <div className="flex gap-8 md:gap-12">
              <a href="#" className="hover:text-white transition-colors">Privacidade</a>
              <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <motion.a
        href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent("Olá! Gostaria de falar com um especialista.")}`}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.15, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-10 right-10 w-14 h-14 md:w-20 md:h-20 bg-brand-green text-white rounded-full md:rounded-[2rem] flex items-center justify-center shadow-[0_20px_50px_rgba(34,197,94,0.3)] z-50"
      >
        <MessageCircle className="w-7 h-7 md:w-10 md:h-10" />
      </motion.a>
    </div>
  );
}
