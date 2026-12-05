import { ArrowUpRight, MapPin, ShieldCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { HERO_VISUALS, SALON_INFO } from '../data/salonData';
import { buildWhatsAppUrl, trackConversionEvent } from '../utils/whatsapp';

const EASE_OUT = [0.23, 1, 0.32, 1];

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const handlePrimaryCta = () => {
    trackConversionEvent('whatsapp_click', { location: 'hero_primary' });
  };

  return (
    <section className="relative min-h-[100dvh] bg-[#111113] text-[#FAFAFA] border-b border-white/10 flex flex-col justify-between pt-20">
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex-1 grid grid-cols-1 lg:grid-cols-12 border-x border-white/10">
        {/* Columna Izquierda: Propuesta de valor y conversión */}
        <div className="lg:col-span-7 py-10 sm:py-14 lg:py-20 lg:pr-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10">
          <div>
            {/* Pill Decoration: solo fade */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-md border border-white/15 bg-white/[0.03] text-xs uppercase tracking-widest text-[#C59348] mb-7"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#C59348]" aria-hidden="true" />
              <span>16 años de trayectoria · Pergamino</span>
            </motion.div>

            {/* Lead: Titular principal */}
            <motion.h1
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
              className="font-display text-4xl sm:text-5xl xl:text-[3.65rem] font-bold tracking-[-0.03em] leading-[1.04] text-[#FAFAFA]"
            >
              Colorimetría de autor y rubios sanos, diseñados para tu cabello.
            </motion.h1>

            {/* Support: Bajada clara en <10s de lectura */}
            <motion.p
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.09, ease: EASE_OUT }}
              className="mt-6 text-base sm:text-lg text-zinc-300 leading-relaxed max-w-[60ch]"
            >
              Un buen color empieza antes de la cita. Evaluamos el historial real de tu fibra para
              lograr tonos naturales y controlar el frizz{' '}
              <strong className="text-white font-semibold">sin formol</strong> en{' '}
              <span className="text-white">{SALON_INFO.address}, Pergamino</span>.
            </motion.p>

            {/* Support: Acción principal + acción secundaria */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15, ease: EASE_OUT }}
              className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
            >
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handlePrimaryCta}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 min-h-[52px] rounded-md bg-[#C59348] hover:bg-[#B38239] text-[#0F0F10] font-bold text-sm sm:text-base tracking-tight transition-transform duration-150 ease-out active:scale-[0.97]"
              >
                <span>Solicitar cita por WhatsApp</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#diagnostico"
                className="inline-flex items-center justify-center gap-2 px-5 py-4 min-h-[52px] rounded-md border border-white/20 hover:border-white/40 bg-transparent text-[#FAFAFA] font-medium text-sm sm:text-base transition-transform duration-150 ease-out active:scale-[0.97]"
              >
                <span>Preparar mi consulta previa</span>
              </a>
            </motion.div>
          </div>

          {/* Ficha técnica inferior del Hero */}
          <div className="mt-10 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-zinc-400">
            <div className="flex items-center gap-2.5 min-h-[44px]">
              <ShieldCheck className="w-4 h-4 text-[#C59348] shrink-0" aria-hidden="true" />
              <span>
                <strong className="text-zinc-200 font-medium">Sin alisados con formol:</strong>{' '}
                trabajamos con L’Oréal Professionnel y Wella.
              </span>
            </div>
            <a
              href={SALON_INFO.mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversionEvent('maps_click', { location: 'hero_address' })}
              className="flex items-center gap-2.5 min-h-[44px] hover:text-white transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#C59348] shrink-0" aria-hidden="true" />
              <span>
                <strong className="text-zinc-200 font-medium underline decoration-white/30 underline-offset-4">
                  {SALON_INFO.address}, Pergamino
                </strong>{' '}
                · Ver cómo llegar
              </span>
            </a>
          </div>
        </div>

        {/* Columna Derecha: Fotografía real limpia sin texto superpuesto */}
        <div className="lg:col-span-5 py-8 lg:py-12 lg:pl-10 flex flex-col justify-center">
          <div className="relative overflow-hidden rounded-md border border-white/15 bg-zinc-900 aspect-[3/4] max-h-[620px] w-full mx-auto">
            <img
              src={HERO_VISUALS.primary.src}
              alt={HERO_VISUALS.primary.alt}
              width="900"
              height="1200"
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}