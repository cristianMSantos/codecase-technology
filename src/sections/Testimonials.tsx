import { motion } from 'motion/react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: "Placeholder Cliente 1",
    role: "CTO, Empresa X",
    text: "A CodeCase transformou nossa visão em realidade com uma velocidade e qualidade técnica impressionantes. A melhor parceira de tecnologia que já tivemos.",
    image: "https://i.pravatar.cc/150?u=1"
  },
  {
    name: "Placeholder Cliente 2",
    role: "CEO, InovaTech",
    text: "O nível de sofisticação do software entregue superou todas as nossas expectativas. Eles realmente entendem o que é código premium.",
    image: "https://i.pravatar.cc/150?u=2"
  }
];

export function Testimonials() {
  return (
    <section className="section-padding bg-brand-dark/20 relative">
      <div className="max-w-4xl mx-auto text-center">
        <Quote size={60} className="mx-auto text-secondary/20 mb-8" />
        
        <div className="relative">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: (i === 0 ? 1 : 0) }}
              className={i === 0 ? 'block' : 'hidden'}
            >
              <p className="text-2xl md:text-3xl font-display font-medium text-white mb-12 italic leading-relaxed">
                "{t.text}"
              </p>
              <div className="flex flex-col items-center gap-4">
                <img src={t.image} alt={t.name} loading="lazy" decoding="async" referrerPolicy="no-referrer" className="w-16 h-16 rounded-full border-2 border-secondary p-1" />
                <div>
                  <h4 className="font-bold text-lg">{t.name}</h4>
                  <p className="text-xs text-slate-500 uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
