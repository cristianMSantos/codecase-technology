/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Header, Footer } from './components/layout/Navigation';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Services } from './sections/Services';
import { HowWeWork } from './sections/HowWeWork';
import { Portfolio } from './sections/Portfolio';
import { Testimonials } from './sections/Testimonials';
import { TechStack } from './sections/TechStack';
import { Contact } from './sections/Contact';
import { CustomCursor } from './components/ui/CustomCursor';
import { WhatsAppButton } from './components/ui/WhatsAppButton';
import { motion, useScroll, useSpring } from 'motion/react';
import { getWhatsAppUrl } from './config/contact';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-primary relative overflow-hidden">
      {/* Immersive Background Effects */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="atmospheric-glow-purple top-[-10%] left-[-10%]"></div>
        <div className="atmospheric-glow-blue bottom-[-10%] right-[-10%]"></div>
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-support opacity-10 blur-[100px] rounded-full"></div>
      </div>

      <CustomCursor />
      <WhatsAppButton />
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-secondary to-accent z-[60] origin-left"
        style={{ scaleX }}
      />

      <Header />
      
      <main>
        <Hero />
        <About />
        <TechStack />
        <Services />
        <HowWeWork />
        <Portfolio />
        <Testimonials />
        
        {/* Call to Action Banner */}
        <section className="section-padding">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-[3rem] overflow-hidden bg-gradient-to-r from-secondary to-accent p-12 md:p-24 text-center"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-30 mix-blend-overlay" />
              <div className="relative z-10">
                <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-8">
                  Vamos construir algo <br /> extraordinário juntos?
                </h2>
                <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-12">
                  Não perca tempo com soluções genéricas. Sua empresa merece a excelência técnica da CodeCase.
                </p>
                <a href={getWhatsAppUrl('Olá! Quero iniciar um projeto com a CodeCase.')} target="_blank" rel="noopener noreferrer" className="inline-block px-10 py-5 bg-white text-primary rounded-full font-bold text-lg hover:scale-110 active:scale-95 transition-transform shadow-2xl">
                  Iniciar Projeto agora
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        <Contact />
      </main>

      <Footer />
    </div>
  );
}
