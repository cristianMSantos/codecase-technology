import { motion } from 'motion/react';
import { Search, PenTool, Layout, Code, CheckCircle, Rocket, LifeBuoy } from 'lucide-react';

const steps = [
  { 
    title: 'Diagnóstico', 
    desc: 'Entendemos profundamente seus desafios e objetivos de negócio.',
    icon: Search,
    color: 'text-secondary'
  },
  { 
    title: 'Planejamento', 
    desc: 'Arquitetura técnica e roadmap estratégico para o projeto.',
    icon: PenTool,
    color: 'text-accent'
  },
  { 
    title: 'UX/UI Design', 
    desc: 'Interfaces memoráveis focadas em usabilidade e conversão.',
    icon: Layout,
    color: 'text-support'
  },
  { 
    title: 'Desenvolvimento', 
    desc: 'Engenharia de software com código limpo e tecnologias de ponta.',
    icon: Code,
    color: 'text-blue-400'
  },
  { 
    title: 'Testes & QA', 
    desc: 'Garantia de qualidade rigorosa para performance e segurança.',
    icon: CheckCircle,
    color: 'text-green-400'
  }
];

export function HowWeWork() {
  return (
    <section className="section-padding bg-black/40 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-secondary font-bold tracking-[0.2em] uppercase text-xs">Metodologia Ágil</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold mt-4">Nossa <span className="text-secondary">Engenharia</span> de Entrega</h2>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white/5 hidden lg:block -translate-y-1/2" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-20 h-20 rounded-full glass-card flex items-center justify-center mb-6 group-hover:scale-110 transition-transform bg-primary border-white/10 group-hover:border-secondary/50">
                  <step.icon className={`w-8 h-8 ${step.color}`} />
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-secondary text-white text-[10px] font-bold flex items-center justify-center shadow-lg">
                    {index + 1}
                  </div>
                </div>
                <h4 className="text-lg font-bold mb-3">{step.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed px-4">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
