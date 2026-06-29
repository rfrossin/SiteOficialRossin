import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, ChevronDown } from 'lucide-react';

export const WHATSAPP_NUMBER = "5516992296316";
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const CTAButton = ({ 
  children, 
  message, 
  className = "", 
  variant = "primary" 
}: { 
  children: React.ReactNode; 
  message: string; 
  className?: string;
  variant?: "primary" | "secondary" | "outline" | "whatsapp"
}) => {
  const encodedMessage = encodeURIComponent(message);
  const url = `${WHATSAPP_BASE_URL}?text=${encodedMessage}`;

  const variants = {
    primary: "bg-brand-magenta text-white hover:bg-opacity-90 text-xl",
    secondary: "bg-brand-black text-brand-white hover:bg-opacity-90 text-xl",
    outline: "border-2 border-brand-magenta text-brand-magenta hover:bg-brand-magenta hover:text-white text-xl",
    whatsapp: "bg-brand-green text-white hover:bg-opacity-90 text-base"
  };

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`inline-flex items-center justify-center gap-2 px-10 py-5 rounded-full font-black transition-all shadow-xl uppercase tracking-tight ${variants[variant]} ${className}`}
    >
      {variant === "whatsapp" && <MessageCircle className="w-6 h-6" />}
      {children}
    </motion.a>
  );
};

export const Section = ({ 
  children, 
  className = "", 
  id = "" 
}: { 
  children: React.ReactNode; 
  className?: string;
  id?: string;
}) => (
  <section id={id} className={`py-16 md:py-24 px-5 md:px-12 lg:px-24 ${className}`}>
    <div className="max-w-7xl mx-auto">
      {children}
    </div>
  </section>
);

export const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number, className?: string, key?: React.Key }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    className={className}
  >
    {children}
  </motion.div>
);

export interface FAQItem {
  question: string;
  answer: string;
}

export const AccordionItem = ({ item, isOpen, onClick }: { item: FAQItem; isOpen: boolean; onClick: () => void }) => (
  <div className="border-b border-gray-200 last:border-0">
    <button
      onClick={onClick}
      className="w-full py-8 flex items-center justify-between text-left focus:outline-none group"
    >
      <span className="text-2xl font-black group-hover:text-brand-magenta transition-colors pr-8">{item.question}</span>
      <motion.div
        animate={{ rotate: isOpen ? 180 : 0 }}
        transition={{ duration: 0.3 }}
        className="shrink-0"
      >
        <ChevronDown className="w-8 h-8 text-brand-magenta" />
      </motion.div>
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <p className="pb-8 text-gray-600 leading-relaxed text-xl">
            {item.answer}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);
