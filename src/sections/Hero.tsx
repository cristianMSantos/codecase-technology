import { motion } from 'motion/react';
import { ArrowRight, Zap, Layers, Code2 } from 'lucide-react';
import type { ReactNode } from 'react';
import { getWhatsAppUrl } from '../config/contact';

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
          
          {/* Left Column: Hero Content */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20"
            >
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-secondary">
                Líder em Websites e Automações
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-[44px] md:text-7xl font-sans font-extrabold leading-[1.1] tracking-tighter"
            >
              Transforme Cliques em <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary via-support to-accent">Faturamento Real.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-xl text-slate-400 max-w-[580px] leading-relaxed"
            >
              Especialistas em criação de websites de alta performance, automações inteligentes de WhatsApp e marketing digital baseado em dados. Sua empresa escalando com tecnologia de ponta.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center gap-4 pt-4"
            >
              <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="btn-premium btn-primary-gradient px-8 py-5">
                Chamar no WhatsApp
                <ArrowRight size={20} />
              </a>
              <button className="px-8 py-5 bg-white/5 border border-white/10 rounded-xl font-bold hover:bg-white/10 transition-colors">
                Conhecer Soluções
              </button>
            </motion.div>

            {/* Stats Compact */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="grid grid-cols-3 gap-8 mt-12 pt-12 border-t border-white/5"
            >
              <div>
                <div className="text-2xl md:text-3xl font-extrabold">80+</div>
                <div className="text-[10px] uppercase tracking-widest text-slate-500 mt-1">Projetos Entregues</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-extrabold">8+</div>
                <div className="text-[10px] uppercase tracking-widest text-slate-500 mt-1">Especialistas Sênior</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-extrabold">98%</div>
                <div className="text-[10px] uppercase tracking-widest text-slate-500 mt-1">CSAT Score</div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Display Card */}
          <div className="lg:col-span-5 relative hidden lg:block">
            <div className="absolute -inset-10 bg-gradient-to-r from-secondary to-accent opacity-20 blur-[100px] rounded-[100px]" />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="glass-card p-8 shadow-2xl relative"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="text-xs font-extrabold uppercase tracking-[0.2em] text-slate-500">Nossos Serviços</div>
                <div className="flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-500/30" />
                  <div className="w-2 h-2 rounded-full bg-yellow-500/30" />
                  <div className="w-2 h-2 rounded-full bg-green-500/30" />
                </div>
              </div>

              <div className="space-y-6">
                <ServiceItem 
                  icon={<Zap className="text-secondary" />} 
                  title="Websites Premium" 
                  desc="Landing pages e portais de alta conversão."
                  delay={0.5}
                />
                <ServiceItem 
                  icon={<Layers className="text-accent" />} 
                  title="WhatsApp Automation" 
                  desc="Atendimento e vendas automáticas 24/7."
                  delay={0.7}
                />
                <ServiceItem 
                  icon={<Code2 className="text-support" />} 
                  title="Marketing Digital" 
                  desc="Gestão de tráfego e funis estratégicos."
                  delay={0.9}
                />
              </div>

              <div className="mt-10 flex items-center justify-between pt-8 border-t border-white/5">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-primary bg-slate-800 flex items-center justify-center text-[10px] font-bold">
                      {i === 4 ? '+12' : ''}
                    </div>
                  ))}
                </div>
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Confiam na CodeCase</span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

function ServiceItem({ icon, title, desc, delay }: { icon: ReactNode, title: string, desc: string, delay: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
      className="flex items-center gap-5 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors group cursor-pointer"
    >
      <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors shrink-0">
        {icon}
      </div>
      <div>
        <div className="font-bold text-sm text-white mb-0.5">{title}</div>
        <div className="text-[11px] text-slate-500">{desc}</div>
      </div>
    </motion.div>
  );
}
