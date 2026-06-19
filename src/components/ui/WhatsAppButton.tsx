import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../../config/contact';

export function WhatsAppButton() {
  return (
    <motion.a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-[100] w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(37,211,102,0.4)] transition-shadow hover:shadow-[0_0_30px_rgba(37,211,102,0.6)] group"
    >
      <div className="absolute inset-0 bg-[#25D366] rounded-full animate-ping opacity-20" />
      <MessageCircle size={32} className="text-white relative z-10" />
      
      <div className="absolute right-full mr-4 bg-white/10 backdrop-blur-md border border-white/10 px-4 py-2 rounded-lg pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden md:block">
        <span className="text-sm font-bold text-white">Chamar no WhatsApp</span>
      </div>
    </motion.a>
  );
}
