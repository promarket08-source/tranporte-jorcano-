import { motion } from 'motion/react';
import { Bot, ShieldCheck, Zap, Landmark, Share2, Twitter, Linkedin, MessageCircle } from 'lucide-react';
import { useTranslation, Trans } from 'react-i18next';

export default function WhyChooseUs() {
  const { t } = useTranslation();

  const differentiators = [
    {
      title: t('whyChooseUs.items.ia.title'),
      description: t('whyChooseUs.items.ia.description'),
      icon: Bot,
      color: "text-brand-cyan",
      bg: "bg-brand-cyan/10"
    },
    {
      title: t('whyChooseUs.items.maintenance.title'),
      description: t('whyChooseUs.items.maintenance.description'),
      icon: ShieldCheck,
      color: "text-green-400",
      bg: "bg-green-400/10"
    },
    {
      title: t('whyChooseUs.items.performance.title'),
      description: t('whyChooseUs.items.performance.description'),
      icon: Zap,
      color: "text-yellow-400",
      bg: "bg-yellow-400/10"
    },
    {
      title: t('whyChooseUs.items.freedom.title'),
      description: t('whyChooseUs.items.freedom.description'),
      icon: Landmark,
      color: "text-purple-400",
      bg: "bg-purple-400/10"
    }
  ];
  return (
    <section className="py-32 px-6 bg-white/[0.02] relative overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-brand-cyan/5 blur-[150px] rounded-full -z-10" />
      
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[10px] font-bold text-brand-cyan uppercase tracking-[0.4em] mb-4 block font-mono">{t('whyChooseUs.badge')}</span>
            <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter mb-8 font-display leading-none">
              <Trans 
                i18nKey="whyChooseUs.title"
                components={{ 
                  br: <br />, 
                  span: <span className="text-brand-cyan text-gradient" /> 
                }}
              >
                ¿Por qué confiar en la <br />
                <span className="text-brand-cyan text-gradient">Fábrica?</span>
              </Trans>
            </h2>
            <p className="text-slate-400 text-lg font-light mb-10 leading-relaxed">
              <Trans 
                i18nKey="whyChooseUs.description"
                components={{ 
                  strong: <strong className="text-white font-bold" /> 
                }}
              >
                En un mar de sitios web genéricos, nosotros construimos <strong className="text-white font-bold">activos estratégicos</strong>. Fusionamos tecnología de punta con neuromarketing para crear herramientas que no solo existen, sino que dominan.
              </Trans>
            </p>
            
            <div className="space-y-4 mb-12">
              <div className="flex items-center space-x-4 glass p-4 rounded-2xl border-white/5">
                <div className="w-2 h-2 bg-brand-cyan rounded-full animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-widest text-slate-300">{t('whyChooseUs.tech')}</span>
              </div>
              <div className="flex items-center space-x-4 glass p-4 rounded-2xl border-white/5">
                <div className="w-2 h-2 bg-brand-cyan rounded-full animate-pulse [animation-delay:0.2s]" />
                <span className="text-xs font-bold uppercase tracking-widest text-slate-300">{t('whyChooseUs.support')}</span>
              </div>
            </div>

            <div className="pt-8 border-t border-white/5">
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2 text-slate-500">
                  <Share2 className="w-4 h-4" />
                  <span className="text-[10px] font-black uppercase tracking-widest">{t('whyChooseUs.share')}</span>
                </div>
                <div className="flex items-center space-x-4">
                  <a
                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}&text=${encodeURIComponent("¡Mira cómo WEB PRO 360 transforma ideas en activos digitales de alto rendimiento! 🚀")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 transition-all hover:scale-110 hover:text-[#1DA1F2]"
                    title="Compartir en Twitter"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 transition-all hover:scale-110 hover:text-[#0A66C2]"
                    title="Compartir en LinkedIn"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent("¡Mira cómo WEB PRO 360 transforma ideas en activos digitales de alto rendimiento! 🚀 " + (typeof window !== 'undefined' ? window.location.href : ''))}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 transition-all hover:scale-110 hover:text-[#25D366]"
                    title="Compartir en WhatsApp"
                  >
                    <MessageCircle className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-6">
            {differentiators.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass p-8 rounded-[2.5rem] border-white/5 hover:border-white/10 transition-all group"
              >
                <div className={`w-12 h-12 ${item.bg} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <item.icon className={`w-6 h-6 ${item.color}`} />
                </div>
                <h3 className="text-lg font-bold mb-3 tracking-tight">{item.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed font-medium">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
