import { motion } from 'motion/react';
import { Cpu } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useTranslation, Trans } from 'react-i18next';

export default function Hero() {
  const { t } = useTranslation();
  const [text, setText] = useState('');
  const fullText = t('hero.typing');
  
  useEffect(() => {
    let currentText = '';
    let index = 0;
    const interval = setInterval(() => {
      if (index < fullText.length) {
        currentText += fullText[index];
        setText(currentText);
        index++;
      } else {
        clearInterval(interval);
      }
    }, 200);
    return () => clearInterval(interval);
  }, [fullText]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, filter: 'blur(10px)' },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: 'blur(0px)',
      transition: { duration: 0.8 } 
    },
  };

  return (
    <section className="relative pt-60 pb-40 px-6 flex flex-col items-center text-center overflow-hidden">
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-cyan/10 blur-[180px] rounded-full -z-10 animate-pulse" />
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex flex-col items-center"
      >
        <motion.span
          variants={itemVariants}
          className="inline-flex items-center space-x-2 glass px-4 py-1 rounded-full text-brand-cyan font-bold text-[10px] mb-8 tracking-[0.3em] uppercase font-mono"
        >
          <Cpu className="w-4 h-4 animate-bounce" />
          <span>{t('hero.badge')}</span>
        </motion.span>
        
        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black mb-8 tracking-tighter leading-[0.9] font-display break-tight px-2"
        >
          {t('hero.title')} <br /> <span className="text-gradient inline-block min-w-[1ch]">{text}<span className="animate-pulse">|</span></span>
        </motion.h1>
        
        <motion.p
          variants={itemVariants}
          className="text-slate-400 text-base md:text-2xl max-w-3xl mb-12 font-light px-4"
        >
          <Trans 
            i18nKey="hero.description"
            components={{ 
              span: <span className="text-white font-bold" /> 
            }}
          >
            Construimos <span className="text-white font-bold">activos digitales</span> de alto rendimiento que trabajan para ti 24/7. Sin mantenimiento, solo resultados reales.
          </Trans>
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col md:flex-row gap-6 w-full max-w-md md:max-w-none px-6"
        >
          <a
            href="#portafolio"
            className="btn-primary px-8 md:px-12 py-5 md:py-6 rounded-2xl text-xs md:text-sm tracking-[0.2em] uppercase shadow-2xl text-center"
          >
            {t('hero.cta')}
          </a>
          <div className="glass px-6 md:px-8 py-5 md:py-6 rounded-2xl flex items-center justify-center md:justify-start space-x-4">
            <div className="flex -space-x-3">
              <div className="w-8 h-8 rounded-full bg-slate-700 border-2 border-slate-900" />
              <img 
                src="https://picsum.photos/seed/tech-expert-1/32/32" 
                alt="Cliente satisfecho WEB PRO 360" 
                className="w-8 h-8 rounded-full border-2 border-slate-900 object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest">{t('hero.offer')}</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
