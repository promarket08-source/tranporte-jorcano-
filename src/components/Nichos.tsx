import { motion } from 'motion/react';
import { Key, HeartPulse, Zap, Briefcase } from 'lucide-react';
import { useTranslation, Trans } from 'react-i18next';

export default function Nichos() {
  const { t } = useTranslation();

  const nichos = [
    {
      title: t('nichos.items.corretaje.title'),
      description: t('nichos.items.corretaje.description'),
      icon: Key,
      color: 'bg-brand-cyan/10',
      iconColor: 'text-brand-cyan',
    },
    {
      title: t('nichos.items.medicos.title'),
      description: t('nichos.items.medicos.description'),
      icon: HeartPulse,
      color: 'bg-red-500/10',
      iconColor: 'text-red-400',
    },
    {
      title: t('nichos.items.zapatillas.title'),
      description: t('nichos.items.zapatillas.description'),
      icon: Zap,
      color: 'bg-yellow-500/10',
      iconColor: 'text-yellow-400',
    },
    {
      title: t('nichos.items.abogados.title'),
      description: t('nichos.items.abogados.description'),
      icon: Briefcase,
      color: 'bg-purple-500/10',
      iconColor: 'text-purple-400',
    },
  ];

  return (
    <section id="portafolio" className="py-20 md:py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-24"
        >
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase italic tracking-tighter mb-4 font-display leading-tight break-words px-4">
            <Trans 
              i18nKey="nichos.title"
              components={{ span: <span className="text-brand-cyan" /> }}
            >
              Activos de <span className="text-brand-cyan">Alta Gama</span>
            </Trans>
          </h2>
          <p className="text-slate-500 tracking-widest uppercase text-[10px] md:text-xs font-mono px-4">
            {t('nichos.badge')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {nichos.map((nicho, index) => (
            <motion.div
              key={nicho.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="glass p-8 md:p-10 rounded-[2.5rem] md:rounded-[3rem] border-white/5 hover:border-white/20 transition-colors group"
            >
              <div className={`w-14 h-14 md:w-16 md:h-16 ${nicho.color} rounded-2xl flex items-center justify-center mb-6 md:mb-8 group-hover:scale-110 transition-transform`}>
                <nicho.icon className={`w-7 h-7 md:w-8 md:h-8 ${nicho.iconColor}`} />
              </div>
              <h3 className="font-extrabold text-lg md:text-xl mb-3">{nicho.title}</h3>
              <p className="text-xs md:text-sm text-slate-500 leading-relaxed">{nicho.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
