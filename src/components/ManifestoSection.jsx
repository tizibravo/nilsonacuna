import { useEffect, useRef, useState } from 'react';
import { Ban, CheckCircle2 } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { MANIFESTO_ITEMS } from '../data/salonData';

function KineticBanner({ targetRef }) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start end', 'end start'],
  });
  const xOffset = useTransform(scrollYProgress, [0, 1], ['4%', '-14%']);

  return (
    <motion.div style={{ x: xOffset }} className="whitespace-nowrap px-4 sm:px-6 lg:px-8">
      <p className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-white/90">
        UN BUEN COLOR EMPIEZA ANTES DE LA CITA{' '}
        <span className="text-[#C59348] mx-3">·</span> NO HACEMOS ALISADOS CON FORMOL{' '}
        <span className="text-[#C59348] mx-3">·</span> SALUD CAPILAR PRIMERO
      </p>
    </motion.div>
  );
}

export default function ManifestoSection() {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);
  const [activeCode, setActiveCode] = useState(MANIFESTO_ITEMS[0].code);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px)');
    const handleChange = () => setIsDesktop(mq.matches);
    handleChange();
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  const enableKinetic = isDesktop && !shouldReduceMotion;

  return (
    <section
      id="manifiesto"
      ref={sectionRef}
      className="bg-[#111113] text-[#FAFAFA] border-b border-white/10 overflow-hidden"
    >
      {/* Banda superior: Titular cinético (Desktop >= 900px) / Estático en móvil */}
      <div className="py-8 sm:py-10 border-b border-white/10 bg-[#0F0F10]">
        {enableKinetic ? (
          <KineticBanner targetRef={sectionRef} />
        ) : (
          <div className="px-4 sm:px-6 lg:px-8">
            <p className="font-display text-xl sm:text-3xl font-bold tracking-[-0.03em] text-white/90">
              UN BUEN COLOR EMPIEZA ANTES DE LA CITA{' '}
              <span className="text-[#C59348]">·</span> NO HACEMOS ALISADOS CON FORMOL
            </p>
          </div>
        )}
      </div>

      {/* Grilla Suiza de Criterio: Lo que hacemos y lo que NO hacemos */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-x border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-white/10">
          <div className="lg:col-span-5">
            <span className="text-xs uppercase tracking-widest text-[#C59348] font-semibold">
              Criterio Profesional
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.08] text-white">
              Lo que hacemos y lo que elegimos no hacer.
            </h2>
          </div>
          <div className="lg:col-span-7 flex flex-col justify-end">
            <p className="text-zinc-300 text-base sm:text-lg leading-relaxed max-w-[62ch]">
              Priorizamos la sinceridad y la integridad de tu pelo por encima de un turno rápido.
              Si un procedimiento pone en riesgo la fibra, te lo decimos antes de empezar.
            </p>
          </div>
        </div>

        {/* Selector táctil en móvil (< 768px) */}
        <div className="mt-8 flex md:hidden gap-2" role="tablist" aria-label="Casos frecuentes">
          {MANIFESTO_ITEMS.map((item) => {
            const isSelected = activeCode === item.code;
            return (
              <button
                key={item.code}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCode(item.code)}
                className={`flex-1 py-3 px-3 min-h-[44px] rounded-md border text-xs font-bold uppercase tracking-wider transition-colors duration-150 active:scale-[0.97] ${
                  isSelected
                    ? 'bg-[#C59348] text-[#0F0F10] border-[#C59348]'
                    : 'bg-transparent text-zinc-300 border-white/15'
                }`}
              >
                Caso {item.code}
              </button>
            );
          })}
        </div>

        {/* 3 Columnas en Desktop / Vista estable con min-h en Mobile */}
        <div className="mt-6 md:mt-0 grid grid-cols-1 md:grid-cols-3 border border-white/10 md:border-t-0 divide-y md:divide-y-0 md:divide-x divide-white/10 min-h-[340px] md:min-h-0">
          {MANIFESTO_ITEMS.map((item) => {
            const isVisibleMobile = activeCode === item.code;
            return (
              <article
                key={item.code}
                className={`${
                  isVisibleMobile ? 'block' : 'hidden md:block'
                } p-6 sm:p-8 flex flex-col justify-between bg-[#111113]`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs uppercase tracking-widest text-zinc-500 mb-6">
                    <span>Criterio {item.code}</span>
                    <span className="text-[#C59348] font-semibold">Diagnóstico real</span>
                  </div>

                  {/* Lo que suele pasar / Mito */}
                  <div className="pb-5 border-b border-white/10">
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                      <Ban className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
                      <span>Lo que evitamos</span>
                    </div>
                    <p className="text-sm sm:text-base font-medium text-zinc-300 italic">
                      {item.myth}
                    </p>
                  </div>

                  {/* Criterio Nilson Acuña */}
                  <div className="pt-5">
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C59348] mb-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C59348]" aria-hidden="true" />
                      <span>Cómo trabajamos</span>
                    </div>
                    <p className="text-sm sm:text-base text-zinc-200 leading-relaxed">
                      {item.truth}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}