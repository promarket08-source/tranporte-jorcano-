import { motion } from 'motion/react';
import { Play, Sparkles, ShieldCheck, Zap } from 'lucide-react';
import { useState } from 'react';

export default function VideoShowcase() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section id="showcase" className="py-32 px-6 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-cyan/5 blur-[150px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center space-x-2 glass px-4 py-1 rounded-full text-brand-cyan font-bold text-[10px] mb-8 tracking-[0.3em] uppercase font-mono">
              <Sparkles className="w-4 h-4" />
              <span>AI Generated with Veo</span>
            </div>
            
            <h2 className="text-4xl md:text-7xl font-black uppercase italic tracking-tighter mb-8 font-display leading-none">
              Visualiza tu <br />
              <span className="text-brand-cyan text-gradient">Éxito Digital</span>
            </h2>
            
            <p className="text-slate-400 text-lg mb-12 font-light leading-relaxed">
              Mira cómo nuestra fábrica transforma ideas en activos de alto rendimiento. Este video promocional, generado íntegramente por <span className="text-white font-bold">Veo AI</span>, muestra el poder de la automatización y el diseño cognitivo.
            </p>

            <div className="grid sm:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-brand-cyan">
                  <Zap className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-xl font-display uppercase tracking-tight">Velocidad Veo</h4>
                <p className="text-sm text-slate-500">Generación de contenido visual de alta gama en segundos para tu marca.</p>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-brand-cyan">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-xl font-display uppercase tracking-tight">Activos Únicos</h4>
                <p className="text-sm text-slate-500">Cada pieza es original y diseñada para maximizar la retención cognitiva.</p>
              </div>
            </div>
          </motion.div>

          {/* Video Player Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative group"
          >
            <div className="absolute -inset-4 bg-brand-cyan/20 blur-2xl rounded-[3rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative glass rounded-[3rem] overflow-hidden aspect-video shadow-3xl border-white/10">
              {!isPlaying ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                  <button 
                    onClick={() => setIsPlaying(true)}
                    className="w-24 h-24 bg-brand-cyan rounded-full flex items-center justify-center text-black hover:scale-110 transition-transform shadow-[0_0_50px_rgba(0,209,255,0.4)]"
                  >
                    <Play className="w-10 h-10 fill-black" />
                  </button>
                  <span className="mt-6 font-mono text-[10px] uppercase tracking-[0.4em] text-white/50">Reproducir Demo Veo</span>
                </div>
              ) : null}

              <video 
                className={`w-full h-full object-cover transition-opacity duration-1000 ${isPlaying ? 'opacity-100' : 'opacity-40'}`}
                autoPlay={isPlaying}
                loop
                muted
                playsInline
                poster="https://picsum.photos/seed/ai-digital-factory-360/1280/720"
              >
                <source src="https://assets.mixkit.co/videos/preview/mixkit-abstract-technology-network-connections-background-32634-large.mp4" type="video/mp4" />
                Tu navegador no soporta videos.
              </video>

              {/* Overlay Info */}
              <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end pointer-events-none">
                <div className="glass px-4 py-2 rounded-lg backdrop-blur-md">
                  <span className="font-mono text-[8px] uppercase tracking-widest text-brand-cyan">Prompt: "Digital Asset Factory, Neural Network, High Tech, Cinematic"</span>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 glass rounded-3xl flex items-center justify-center animate-float">
              <Sparkles className="w-8 h-8 text-brand-cyan" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
