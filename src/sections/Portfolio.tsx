import { motion } from 'motion/react';
import { ExternalLink, Tag } from 'lucide-react';

const projects = [
  {
    title: 'Nexus AI - Fintech Platform',
    category: 'Inteligência Artificial & Finance',
    image: 'https://images.unsplash.com/photo-1611974714652-76dc778ca76e?auto=format&fit=crop&q=80&w=800',
    tech: ['Neural Networks', 'Python', 'React', 'AWS'],
    results: 'Aumento de 40% na eficiência operacional'
  },
  {
    title: 'BioTrack - Health Dashboard',
    category: 'Healthcare & IoT',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dad99901?auto=format&fit=crop&q=80&w=800',
    tech: ['React Native', 'Node.js', 'PostgreSQL'],
    results: 'Monitoramento em tempo real de 10k+ usuários'
  },
  {
    title: 'Aura - E-commerce Premium',
    category: 'Retail & Experience',
    image: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=800',
    tech: ['Next.js', 'Stripe', 'Framer Motion'],
    results: 'Taxa de conversão recorde de 4.5%'
  },
  {
    title: 'SkyNet - Cloud Infrastructure',
    category: 'Logs & Infrastructure',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
    tech: ['Terraform', 'Kubernetes', 'Go'],
    results: 'Uptime garantido de 99.99%'
  }
];

export function Portfolio() {
  return (
    <section id="portfolio" className="section-padding bg-black/20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="text-secondary font-bold tracking-[0.2em] uppercase text-xs">Portfólio de Elite</span>
            <h2 className="text-3xl md:text-5xl font-display font-bold mt-4">Projetos que Definem <span className="text-secondary">Padrões</span></h2>
          </div>
          <button className="text-sm font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors flex items-center gap-2">
            Ver Todos os Projetos <ExternalLink size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative rounded-3xl overflow-hidden glass-card bg-transparent border-white/5 active:scale-95 duration-500"
            >
              <div className="h-80 md:h-[400px] overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 opacity-60 group-hover:opacity-100"
                />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent opacity-90 group-hover:opacity-40 transition-opacity" />
              
              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="flex items-center gap-3 text-secondary text-xs font-bold uppercase tracking-[0.2em] mb-4">
                   <Tag size={14} /> {project.category}
                </div>
                <h3 className="text-2xl md:text-3xl font-bold mb-6 group-hover:text-secondary duration-300">{project.title}</h3>
                
                <div className="flex flex-wrap gap-3 opacity-0 group-hover:opacity-100 transition-opacity delay-100 duration-500">
                  {project.tech.map(t => (
                    <span key={t} className="px-3 py-1 rounded-full bg-white/10 text-[10px] font-bold text-white border border-white/10">{t}</span>
                  ))}
                </div>
                
                <div className="mt-6 pt-6 border-t border-white/10 opacity-0 group-hover:opacity-100 transition-opacity delay-200 duration-500">
                  <p className="text-sm text-slate-300 mb-2 font-medium">Resultado:</p>
                  <p className="text-lg text-white font-display font-medium">{project.results}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
