import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';
import { useTranslation, Trans } from 'react-i18next';

const testimonials = [
  {
    name: "Carlos Ruiz",
    role: "Corredor de Propiedades",
    content: "La mejor inversión para mi inmobiliaria. El mantenimiento $0 es real y los leads no paran de llegar.",
    image: "https://picsum.photos/seed/business-man-1/100/100"
  },
  {
    name: "Dra. Ana María",
    role: "Especialista en Estética",
    content: "Increíble diseño y velocidad. Mi clínica ahora tiene un sistema de agendamiento que mis pacientes aman.",
    image: "https://picsum.photos/seed/doctor-woman/100/100"
  },
  {
    name: "Felipe Soto",
    role: "Dueño de Sneaker Store",
    content: "Pasamos de vender por Instagram a tener un activo digital que trabaja solo. El retorno de inversión fue inmediato.",
    image: "https://picsum.photos/seed/young-entrepreneur/100/100"
  }
];

export default function Testimonials() {
  const { t } = useTranslation();

  return (
    <section id="testimonios" className="py-32 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-[10px] font-bold text-brand-cyan uppercase tracking-[0.4em] mb-4 block font-mono">{t('testimonials.badge')}</span>
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase italic tracking-tighter mb-4 font-display leading-tight break-words px-4">
            <Trans 
              i18nKey="testimonials.title"
              components={{ span: <span className="text-brand-cyan text-gradient" /> }}
            >
              Casos de <span className="text-brand-cyan text-gradient">Éxito</span>
            </Trans>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="glass p-10 rounded-[3rem] border-white/5 relative group"
            >
              <Quote className="absolute top-8 right-10 w-10 h-10 text-brand-cyan/10 group-hover:text-brand-cyan/20 transition-colors" />
              
              <div className="flex space-x-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-brand-cyan text-brand-cyan" />
                ))}
              </div>

              <p className="text-slate-300 text-sm leading-relaxed mb-8 italic">
                "{testimonial.content}"
              </p>

              <div className="flex items-center space-x-4">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-2xl object-cover grayscale group-hover:grayscale-0 transition-all"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-tight">{testimonial.name}</h4>
                  <p className="text-[10px] font-bold text-brand-cyan uppercase tracking-widest font-mono">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
