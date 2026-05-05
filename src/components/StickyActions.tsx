import { motion, AnimatePresence } from 'motion/react';
import { Phone, MessageCircle, ChevronUp, ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function StickyActions() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToBottom = () => {
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
  };

  return (
    <>
      {/* Bottom Sticky Action Bar (Mobile & Tablet) */}
      <div className="fixed bottom-0 left-0 right-0 z-[60] flex md:hidden h-14 shadow-[0_-4px_10px_rgba(0,0,0,0.1)] border-t border-slate-200">
        <a 
          href="https://wa.me/905306640535" 
          target="_blank" 
          rel="noreferrer" 
          className="flex-1 bg-[#25D366] text-white flex items-center justify-center gap-2 font-bold text-sm active:bg-[#1eb956] transition-colors"
        >
          <MessageCircle size={20} />
          WhatsApp'tan Yaz
        </a>
        <a 
          href="tel:05306640535" 
          className="flex-1 bg-[#E11D48] text-white flex items-center justify-center gap-2 font-bold text-sm active:bg-[#be123c] transition-colors"
        >
          <Phone size={20} />
          Tek Tıkla Ara
        </a>
      </div>

      {/* Floating Scroll Buttons */}
      <div className="fixed right-6 bottom-20 md:bottom-10 z-[70] flex flex-col gap-3">
        <AnimatePresence>
          {isVisible && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={scrollToTop}
              className="w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center text-slate-600 hover:bg-blue-600 hover:text-white transition-all duration-300 border border-slate-100 group"
              aria-label="Yukarı Çık"
            >
              <ChevronUp size={24} className="group-hover:-translate-y-1 transition-transform" />
            </motion.button>
          )}
        </AnimatePresence>
        
        <button
          onClick={scrollToBottom}
          className="w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center text-slate-600 hover:bg-blue-600 hover:text-white transition-all duration-300 border border-slate-100 group"
          aria-label="Aşağı İn"
        >
          <ChevronDown size={24} className="group-hover:translate-y-1 transition-transform" />
        </button>
      </div>

      {/* Desktop Floating Actions (Optional, but good UX) */}
      <div className="fixed left-6 bottom-10 z-[70] hidden md:flex flex-col gap-3">
        <a 
          href="https://wa.me/905306640535" 
          target="_blank" 
          rel="noreferrer" 
          className="flex items-center gap-3 px-5 py-3 rounded-full bg-[#25D366] text-white font-bold shadow-xl hover:scale-105 transition-transform"
        >
          <MessageCircle size={24} />
          <span>WhatsApp Destek</span>
        </a>
        <a 
          href="tel:05306640535" 
          className="flex items-center gap-3 px-5 py-3 rounded-full bg-[#E11D48] text-white font-bold shadow-xl hover:scale-105 transition-transform"
        >
          <Phone size={24} />
          <span>Hemen Arayın</span>
        </a>
      </div>
    </>
  );
}
