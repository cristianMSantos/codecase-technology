import { motion } from 'motion/react';
import { Send, Phone, Mail, MapPin, Linkedin, Github, Instagram } from 'lucide-react';
import type { FormEvent } from 'react';
import { getWhatsAppUrl, WHATSAPP_DISPLAY } from '../config/contact';

export function Contact() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      'Olá! Preenchi o formulário no site da CodeCase.',
      `Nome: ${data.get('name') || '-'}`,
      `Empresa: ${data.get('company') || '-'}`,
      `E-mail: ${data.get('email') || '-'}`,
      `Telefone: ${data.get('phone') || '-'}`,
      `Mensagem: ${data.get('message') || '-'}`,
    ].join('\n');

    const whatsappWindow = window.open(
      getWhatsAppUrl(message),
      '_blank',
      'noopener,noreferrer',
    );
    if (whatsappWindow) whatsappWindow.opener = null;
  };

  return (
    <section id="contato" className="section-padding bg-brand-dark overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-secondary/5 blur-[150px] -z-10" />
      
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div>
              <span className="text-secondary font-bold tracking-[0.2em] uppercase text-xs">Vamos Conversar</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold mt-4 leading-tight">
                Pronto para <span className="glow-text">Inovar?</span>
              </h2>
              <p className="text-slate-400 mt-6 max-w-md text-lg">
                Seja uma startup escalável ou uma corporação consolidada, temos o expertise necessário para elevar seu negócio ao próximo nível tecnológico.
              </p>
            </div>

            <div className="space-y-8">
              <a href={getWhatsAppUrl('Olá! Gostaria de entrar em contato com a CodeCase.')} target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-secondary/10 group-hover:border-secondary/20 transition-all">
                  <Mail className="text-secondary" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">E-mail</p>
                  <p className="text-lg font-medium text-white">contato@codecase.tech</p>
                </div>
              </a>

              <a href={getWhatsAppUrl('Olá! Gostaria de entrar em contato com a CodeCase.')} target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-accent/10 group-hover:border-accent/20 transition-all">
                  <Phone className="text-accent" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">WhatsApp</p>
                  <p className="text-lg font-medium text-white">{WHATSAPP_DISPLAY}</p>
                </div>
              </a>

              <div className="flex items-center gap-6 group cursor-default">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-support/10 group-hover:border-support/20 transition-all">
                  <MapPin className="text-support" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Localização</p>
                  <p className="text-lg font-medium text-white">Av. Paulista, São Paulo - Brasil</p>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">Siga-nos</p>
              <div className="flex gap-4">
                {[Linkedin, Instagram, Github].map((Icon, i) => (
                  <a key={i} href="#" className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all text-slate-400 hover:text-white">
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 md:p-12 relative overflow-hidden"
          >
            <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Nome</label>
                  <input name="name" type="text" required maxLength={100} autoComplete="name" placeholder="Seu nome completo" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-secondary focus:bg-white/10 transition-all text-white placeholder:text-slate-600" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Empresa</label>
                  <input name="company" type="text" maxLength={120} autoComplete="organization" placeholder="Nome da sua empresa" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-secondary focus:bg-white/10 transition-all text-white placeholder:text-slate-600" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">E-mail</label>
                  <input name="email" type="email" required maxLength={254} autoComplete="email" inputMode="email" placeholder="seu@email.com" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-secondary focus:bg-white/10 transition-all text-white placeholder:text-slate-600" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Telefone</label>
                  <input name="phone" type="tel" required maxLength={30} autoComplete="tel" inputMode="tel" placeholder="(41) 00000-0000" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-secondary focus:bg-white/10 transition-all text-white placeholder:text-slate-600" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Mensagem</label>
                <textarea name="message" rows={5} required maxLength={1500} placeholder="Como podemos ajudar no seu próximo desafio?" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-secondary focus:bg-white/10 transition-all text-white placeholder:text-slate-600 resize-none" />
              </div>

              <button type="submit" className="w-full btn-premium btn-primary-gradient py-5 flex items-center justify-center gap-3 text-lg">
                Enviar Mensagem <Send size={20} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
