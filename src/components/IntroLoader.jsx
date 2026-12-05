import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

const EASE_OUT = [0.23, 1, 0.32, 1];

export default function IntroLoader() {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !shouldReduceMotion);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 680);

    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion]);

  if (!visible || shouldReduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 1, y: '0%' }}
      animate={{ opacity: 0, y: '-100%' }}
      transition={{ duration: 0.45, delay: 0.22, ease: EASE_OUT }}
      className="fixed inset-0 z-50 pointer-events-none bg-[#0F0F10] text-[#FAFAFA] flex flex-col items-center justify-center border-b border-white/15"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2, ease: EASE_OUT }}
        className="flex flex-col items-center gap-3 px-6 text-center"
      >
        <span className="text-[11px] uppercase tracking-[0.25em] text-[#C59348] font-semibold">
          #DESIGNERLOOK · PERGAMINO
        </span>
        <p className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-white">
          NILSON ACUÑA · 16 AÑOS
        </p>
      </motion.div>
    </motion.div>
  );
}