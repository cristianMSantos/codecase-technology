import { motion } from 'motion/react';
import { Target, Eye, Shield, Users } from 'lucide-react';

const stats = [
  { label: 'Projetos Entregues', value: '80', suffix: '+' },
  { label: 'Clientes Felizes', value: '30', suffix: '+' },
  { label: 'Anos de Experiência', value: '6', suffix: '' },
  { label: 'Linhas de Código', value: '10', suffix: 'M+' },
];

const values = [
  {
    title: 'Nossa Missão',
    text: 'Empoderar empresas através de tecnologia inovadora, simplificando o complexo e acelerando o futuro digital.',
    icon: Target,
    color: 'bg-secondary/10 text-secondary'
  },
  {
    title: 'Nossa Visão',
    text: 'Ser o benchmark global em engenharia de software e inovação, reconhecidos pela excelência técnica e impacto.',
    icon: Eye,
    color: 'bg-accent/10 text-accent'
  }
];

export function About() {
  return (
    <section id="sobre" className="section-padding relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <span className="text-secondary font-bold tracking-[0.2em] uppercase text-xs">Sobre a CodeCase</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight">
              Excelência Técnica em <br />
              <span className="text-secondary">Cada Linha de Código</span>
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              Fundada com a visão de que a tecnologia deve ser um catalisador de inovação, não uma barreira. Somos uma equipe de arquitetos, engenheiros e designers apaixonados por criar soluções que desafiam o status quo.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
              {values.map((v) => (
                <div key={v.title} className="p-6 glass-card">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${v.color}`}>
                    <v.icon size={24} />
                  </div>
                  <h4 className="font-bold mb-2">{v.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{v.text}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-secondary/20 to-accent/20 border border-white/10 p-2 overflow-hidden">
              <div className="w-full h-full rounded-2xl bg-brand-dark/80 backdrop-blur-3xl flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-gradient-to-br from-white/20 via-transparent to-black/20" />
                <div className="z-10 text-center p-12">
                   <Shield size={120} className="mx-auto text-secondary mb-8 animate-pulse" />
                   <p className="text-xl font-display font-medium text-white italic">"Transformando complexidade em simplicidade elegante."</p>
                </div>
              </div>
            </div>
            {/* Float badges */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-6 -right-6 p-6 glass-card backdrop-blur-2xl"
            >
              <Users className="text-accent mb-2" />
              <span className="text-2xl font-bold block">50+</span>
              <span className="text-[10px] text-slate-500 uppercase tracking-widest">Especialistas Sêniores</span>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-10 glass-card bg-white/2"
            >
              <h3 className="text-4xl md:text-5xl font-display font-bold mb-2 text-white">
                <span className="text-secondary">{stat.value}</span>{stat.suffix}
              </h3>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-[0.2em]">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
