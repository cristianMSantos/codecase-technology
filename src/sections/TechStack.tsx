import { motion } from 'motion/react';

const techs = [
  'React', 'Next.js', 'Angular', 'Vue', 'TypeScript', 'Node.js', 'Python', 'Java', 
  '.NET', 'Flutter', 'Docker', 'Kubernetes', 'AWS', 'Azure', 'Google Cloud', 
  'OpenAI', 'Anthropic', 'PostgreSQL', 'Redis', 'GitHub'
];

export function TechStack() {
  return (
    <section className="relative z-10 py-10 border-y border-white/5 bg-white/2 overflow-hidden">
      <div className="flex overflow-hidden group">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="flex gap-20 items-center whitespace-nowrap px-10"
        >
          {[...techs, ...techs].map((tech, i) => (
            <span key={i} className="text-xl md:text-2xl font-black italic uppercase tracking-tighter text-slate-500 opacity-40 hover:opacity-100 transition-opacity cursor-default">
              {tech}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
