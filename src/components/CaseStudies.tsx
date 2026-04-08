import { motion } from 'motion/react';
import { TrendingUp, Users, Clock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useTranslation, Trans } from 'react-i18next';

export default function CaseStudies() {
  const { t } = useTranslation();

  const cases = [
    {
      id: '01',
      title: t('caseStudies.items.inmobiliaria.title'),
      industry: t('caseStudies.items.inmobiliaria.industry'),
      challenge: t('caseStudies.items.inmobiliaria.challenge'),
      solution: t('caseStudies.items.inmobiliaria.solution'),
      results: [
        { label: t('caseStudies.items.inmobiliaria.metrics.leads'), value: "+340%", icon: Users },
        { label: t('caseStudies.items.inmobiliaria.metrics.cost'), value: "-65%", icon: TrendingUp },
        { label: t('caseStudies.items.inmobiliaria.metrics.time'), value: "-15 días", icon: Clock },
      ],
      image: "https://picsum.photos/seed/modern-architecture-office/800/600"
    },
    {
      id: '02',
      title: t('caseStudies.items.dental.title'),
      industry: t('caseStudies.items.dental.industry'),
      challenge: t('caseStudies.items.dental.challenge'),
      solution: t('caseStudies.items.dental.solution'),
      results: [
        { label: t('caseStudies.items.dental.metrics.appointments'), value: "+210%", icon: Users },
        { label: t('caseStudies.items.dental.metrics.showup'), value: "95%", icon: CheckCircle2 },
        { label: t('caseStudies.items.dental.metrics.savings'), value: "$450k/mes", icon: TrendingUp },
      ],
      image: "https://picsum.photos/seed/medical-technology-clinic/800/600"
    }
  ];
  return (
    <section id="casos" className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24"
        >
          <span className="text-[10px] font-bold text-brand-cyan uppercase tracking-[0.4em] mb-4 block font-mono">{t('caseStudies.badge')}</span>
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase italic tracking-tighter mb-6 font-display leading-tight break-words">
            <Trans 
              i18nKey="caseStudies.title"
              components={{ span: <span className="text-brand-cyan text-gradient" /> }}
            >
              Anatomía del <span className="text-brand-cyan text-gradient">Éxito</span>
            </Trans>
          </h2>
          <p className="text-slate-400 max-w-2xl text-base md:text-lg font-light">
            {t('caseStudies.description')}
          </p>
        </motion.div>

        <div className="space-y-32">
          {cases.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-16 items-center`}
            >
              {/* Image Side */}
              <div className="w-full lg:w-1/2 relative group">
                <div className="absolute -inset-4 bg-brand-cyan/10 blur-2xl rounded-[3rem] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="relative glass rounded-[3rem] overflow-hidden aspect-[4/3] border-white/10">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-8 left-8 glass px-6 py-2 rounded-full backdrop-blur-md">
                    <span className="font-mono text-[10px] font-bold text-brand-cyan uppercase tracking-widest">{t('caseStudies.case')} {item.id}</span>
                  </div>
                </div>
              </div>

              {/* Content Side */}
              <div className="w-full lg:w-1/2 space-y-8">
                <div>
                  <h3 className="text-4xl font-black mb-2 font-display uppercase tracking-tight">{item.title}</h3>
                  <p className="text-brand-cyan font-mono text-[10px] uppercase tracking-[0.3em] font-bold">{item.industry}</p>
                </div>

                <div className="space-y-6">
                  <div className="glass p-6 rounded-2xl border-white/5">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2 font-mono">{t('caseStudies.challenge')}</h4>
                    <p className="text-slate-300 text-sm leading-relaxed">{item.challenge}</p>
                  </div>
                  <div className="glass p-6 rounded-2xl border-brand-cyan/10 bg-brand-cyan/5">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-brand-cyan mb-2 font-mono">{t('caseStudies.solution')}</h4>
                    <p className="text-slate-200 text-sm leading-relaxed">{item.solution}</p>
                  </div>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-3 gap-4">
                  {item.results.map((res, i) => (
                    <div key={i} className="text-center p-4 glass rounded-2xl border-white/5">
                      <res.icon className="w-5 h-5 text-brand-cyan mx-auto mb-2 opacity-50" />
                      <div className="text-xl font-black font-display text-white">{res.value}</div>
                      <div className="text-[8px] uppercase tracking-widest text-slate-500 font-bold mt-1">{res.label}</div>
                    </div>
                  ))}
                </div>

                <button className="flex items-center space-x-3 text-white font-bold text-xs uppercase tracking-[0.3em] group hover:text-brand-cyan transition-colors">
                  <span>{t('caseStudies.viewLive')}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
