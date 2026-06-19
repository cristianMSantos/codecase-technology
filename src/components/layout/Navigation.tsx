import { motion } from 'motion/react';
import { Menu, X, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getWhatsAppUrl, WHATSAPP_DISPLAY } from '../../config/contact';

function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <img src="/brand/logo-symbol.png" alt="CodeCase" className="h-10 md:h-12 w-auto" />
      <div className="flex flex-col leading-none">
        <div className="flex items-baseline gap-0.5">
          <span className="font-sans font-black text-3xl md:text-4xl tracking-tighter text-[#F1F5F9]">Code</span>
          <span className="font-sans font-black text-3xl md:text-4xl tracking-tighter text-[#2563EB]">Case</span>
        </div>
        <div className="flex justify-between w-full mt-1.5 px-0.5">
          {"TECHNOLOGY".split("").map((char, i) => (
            <span key={i} className="text-[8px] md:text-[9px] font-black text-slate-500/80 tracking-widest">{char}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#home' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Portfólio', href: '#portfolio' },
    { name: 'Contato', href: getWhatsAppUrl('Olá! Gostaria de entrar em contato com a CodeCase.') },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-primary/80 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="#home" className="group">
          <Logo className="group-hover:scale-105 transition-transform duration-500" />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-bold text-slate-400 hover:text-white transition-colors tracking-tight"
            >
              {link.name}
            </a>
          ))}
          <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="px-6 py-2.5 bg-white text-primary rounded-full font-extrabold text-sm hover:bg-slate-200 transition-all active:scale-95">
            Orçamento
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-primary/95 backdrop-blur-xl border-b border-white/10 px-6 py-8 md:hidden"
        >
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-lg font-medium text-slate-300"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="btn-premium btn-primary-gradient w-full justify-center" onClick={() => setIsMenuOpen(false)}>
              Solicitar Orçamento
            </a>
          </div>
        </motion.div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-brand-dark border-t border-white/5 pt-20 pb-10 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        <div className="space-y-6">
          <a href="#home">
            <Logo />
          </a>
          <p className="text-slate-400 text-sm leading-relaxed">
            Especialistas em transformar desafios complexos em soluções digitais de alto impacto. Desenvolvimento de software com DNA de inovação.
          </p>
        </div>

        <div>
          <h4 className="font-display font-bold mb-6 text-white">Serviços</h4>
          <ul className="space-y-4 text-sm text-slate-400">
            <li><a href="#" className="hover:text-secondary transition-colors">Desenvolvimento Web</a></li>
            <li><a href="#" className="hover:text-secondary transition-colors">Aplicativos Mobile</a></li>
            <li><a href="#" className="hover:text-secondary transition-colors">Inteligência Artificial</a></li>
            <li><a href="#" className="hover:text-secondary transition-colors">Cloud</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold mb-6 text-white">Empresa</h4>
          <ul className="space-y-4 text-sm text-slate-400">
            <li><a href="#" className="hover:text-secondary transition-colors">Sobre Nós</a></li>
            <li><a href="#" className="hover:text-secondary transition-colors">Portfólio</a></li>
            <li><a href="#" className="hover:text-secondary transition-colors">Blog</a></li>
            <li><a href="#" className="hover:text-secondary transition-colors">Carreiras</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold mb-6 text-white">Contato</h4>
          <ul className="space-y-4 text-sm text-slate-400">
            <li>São Paulo, SP - Brasil</li>
            <li><a href={getWhatsAppUrl('Olá! Gostaria de entrar em contato com a CodeCase.')} target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-colors">contato@codecase.tech</a></li>
            <li><a href={getWhatsAppUrl('Olá! Gostaria de entrar em contato com a CodeCase.')} target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-colors">{WHATSAPP_DISPLAY}</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} CodeCase Technology. Todos os direitos reservados.
        </p>
        <div className="flex gap-8 text-xs text-slate-500">
          <a href="#" className="hover:text-white">Privacidade</a>
          <a href="#" className="hover:text-white">Termos</a>
        </div>
      </div>
    </footer>
  );
}
