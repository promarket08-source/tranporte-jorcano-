import { motion } from 'motion/react';
import { Check, Zap, Rocket, Crown } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Pricing() {
  const { t } = useTranslation();

  const plans = [
    {
      name: t('pricing.express.title'),
      level: t('pricing.express.level'),
      price: "199",
      features: t('pricing.express.features', { returnObjects: true }) as string[],
      icon: Zap,
      cta: t('pricing.express.cta'),
      featured: false
    },
    {
      name: t('pricing.business.title'),
      level: t('pricing.business.level'),
      price: "399",
      features: t('pricing.business.features', { returnObjects: true }) as string[],
      icon: Rocket,
      cta: t('pricing.business.cta'),
      featured: true,
      badge: t('pricing.business.badge')
    },
    {
      name: t('pricing.pro.title'),
      level: t('pricing.pro.level'),
      price: "799",
      features: t('pricing.pro.features', { returnObjects: true }) as string[],
      icon: Crown,
      cta: t('pricing.pro.cta'),
      featured: false
    }
  ];

  return (
    <section id="precios" className="py-20 md:py-40 px-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-cyan/5 blur-[150px] rounded-full -z-10" />
      
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-24"
        >
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase italic tracking-tighter mb-4 font-display leading-tight">
            Niveles de <span className="text-brand-cyan">Inversión</span>
          </h2>
          <p className="text-slate-500 tracking-widest uppercase text-[10px] md:text-xs font-mono">
            Activa el nodo que mejor se adapte a tu escala actual
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`relative glass p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] border-white/5 flex flex-col h-full ${
                plan.featured ? 'md:scale-110 border-brand-cyan/30 shadow-[0_0_50px_rgba(0,209,255,0.15)] z-10 bg-white/[0.03]' : ''
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-brand-cyan text-black text-[10px] font-black uppercase tracking-[0.2em] px-6 py-2 rounded-full shadow-xl">
                  {plan.badge}
                </div>
              )}

              <div className="mb-8">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[10px] font-bold text-brand-cyan uppercase tracking-widest font-mono">{plan.level}</span>
                  <plan.icon className={`w-6 h-6 ${plan.featured ? 'text-brand-cyan' : 'text-slate-600'}`} />
                </div>
                <h3 className="text-2xl md:text-3xl font-black mb-2 tracking-tight">{plan.name}</h3>
                <div className="flex items-baseline space-x-1">
                  <span className="text-sm font-bold text-slate-500">$</span>
                  <span className="text-4xl md:text-5xl font-black">{plan.price}</span>
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">USD</span>
                </div>
              </div>

              <div className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start space-x-3">
                    <div className="mt-1 w-4 h-4 rounded-full bg-brand-cyan/10 flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 text-brand-cyan" />
                    </div>
                    <span className="text-xs md:text-sm text-slate-400 font-medium leading-tight">{feature}</span>
                  </div>
                ))}
              </div>

              <a
                href="#contacto"
                className={`w-full py-5 md:py-6 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] text-center transition-all ${
                  plan.featured 
                    ? 'bg-brand-cyan text-black hover:shadow-[0_0_30px_rgba(0,209,255,0.4)] hover:scale-105' 
                    : 'bg-white/5 text-white hover:bg-white/10'
                }`}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
