import { Brain, Menu, X, Globe } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    const currentLang = i18n.language || 'es';
    const newLang = currentLang.startsWith('es') ? 'en' : 'es';
    i18n.changeLanguage(newLang);
  };

  const navLinks = [
    { href: "#portafolio", label: t('nav.activos') },
    { href: "#casos", label: t('nav.casos') },
    { href: "#precios", label: t('nav.inversion') },
    { href: "#testimonios", label: t('nav.exito') },
    { href: "#faq", label: t('nav.faq') },
  ];

  return (
    <nav className="fixed w-full z-50 py-6 px-6 md:px-12 flex justify-between items-center glass border-b-0">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-brand-cyan rounded-lg flex items-center justify-center animate-spin-slow">
          <Brain className="text-black w-6 h-6" />
        </div>
        <span className="text-xl font-black tracking-tighter uppercase font-display">
          WEB PRO <span className="text-brand-cyan">360</span>
        </span>
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center space-x-8 text-[10px] font-bold uppercase tracking-widest text-slate-400 font-mono">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} className="hover:text-white transition">
            {link.label}
          </a>
        ))}
        
        <button 
          onClick={toggleLanguage}
          className="flex items-center space-x-2 text-brand-cyan hover:text-white transition-colors"
        >
          <Globe className="w-4 h-4" />
          <span>{i18n.language.toUpperCase()}</span>
        </button>
      </div>

      <div className="flex items-center space-x-4">
        <a
          href="#precios"
          className="hidden sm:inline-block btn-primary px-6 py-2 rounded-lg text-[10px] tracking-widest uppercase"
        >
          {t('nav.coupon')}
        </a>
        
        {/* Mobile Menu Toggle */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-white p-2 glass rounded-lg"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full glass border-t border-white/10 p-8 flex flex-col space-y-6 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.href} 
                href={link.href} 
                onClick={() => setIsMenuOpen(false)}
                className="text-sm font-bold uppercase tracking-[0.2em] text-slate-300 hover:text-brand-cyan transition"
              >
                {link.label}
              </a>
            ))}
            
            <button 
              onClick={() => {
                toggleLanguage();
                setIsMenuOpen(false);
              }}
              className="flex items-center space-x-3 text-brand-cyan font-bold uppercase tracking-widest text-xs"
            >
              <Globe className="w-5 h-5" />
              <span>{i18n.language === 'es' ? 'English' : 'Español'}</span>
            </button>

            <a
              href="#precios"
              onClick={() => setIsMenuOpen(false)}
              className="btn-primary w-full py-4 rounded-xl text-center text-[10px] tracking-widest uppercase"
            >
              {t('nav.coupon')}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
