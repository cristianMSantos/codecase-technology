import { motion } from 'motion/react';
import { 
  Code2, 
  Smartphone, 
  BrainCircuit, 
  Cloud, 
  Layers, 
  Zap, 
  ShieldCheck, 
  BarChart3,
  Search
} from 'lucide-react';

const services = [
  {
    title: 'Websites de Alta Conversão',
    description: 'Desenvolvemos landing pages e sites institucionais ultra-velozes, focados em transformar visitantes em clientes com design premium e SEO avançado.',
    icon: Code2,
    color: 'text-secondary'
  },
  {
    title: 'Automação de WhatsApp',
    description: 'Escalone seu atendimento com robôs inteligentes e fluxos de automação que vendem 24/7, integrando APIs oficiais para máxima segurança.',
    icon: BrainCircuit,
    color: 'text-accent'
  },
  {
    title: 'Marketing Digital 360º',
    description: 'Estratégias completas de tráfego pago, funis de vendas e posicionamento de marca para dominar o mercado e gerar ROI real.',
    icon: BarChart3,
    color: 'text-support'
  },
  {
    title: 'Sistemas Cloud & SaaS',
    description: 'Arquitetura escalável na nuvem para hospedar suas aplicações com segurança máxima e alta disponibilidade (AWS e Azure).',
    icon: Cloud,
    color: 'text-blue-400'
  },
  {
    title: 'Consultoria Estratégica',
    description: 'Análise de processos para identificar gargalos e implementar tecnologias que aceleram o crescimento do seu negócio.',
    icon: Layers,
    color: 'text-green-400'
  },
  {
    title: 'Sistemas de Gestão',
    description: 'Integração de ferramentas (CRM/ERP) para centralizar dados e facilitar a tomada de decisão baseada em números.',
    icon: Zap,
    color: 'text-yellow-400'
  }
];

export function Services() {
  return (
    <section id="servicos" className="section-padding bg-brand-dark/50 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-display font-bold mb-6"
          >
            Nossas <span className="glow-text">Soluções</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 max-w-2xl mx-auto"
          >
            Tecnologia de ponta e metodologia ágil para entregar projetos que geram valor real e vantagem competitiva contínua.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-10 flex flex-col group cursor-default"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-8 border border-white/10 group-hover:bg-white/10 transition-colors">
                <service.icon className={`w-8 h-8 ${service.color}`} />
              </div>
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed flex-grow">
                {service.description}
              </p>
              <div className="mt-8 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-secondary group-hover:gap-4 transition-all">
                Saiba Mais <Zap size={14} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
