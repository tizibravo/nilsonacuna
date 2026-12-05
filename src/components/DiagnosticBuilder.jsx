import { useState } from 'react';
import { AlertTriangle, ArrowUpRight, Check, Sparkles } from 'lucide-react';
import { DIAGNOSTIC_GOALS, DIAGNOSTIC_HISTORIES } from '../data/salonData';
import { buildWhatsAppUrl, trackConversionEvent } from '../utils/whatsapp';

export default function DiagnosticBuilder() {
  const [selectedHistory, setSelectedHistory] = useState(DIAGNOSTIC_HISTORIES[0]);
  const [selectedGoal, setSelectedGoal] = useState(DIAGNOSTIC_GOALS[0]);

  const generatedMessage = `Hola Nilson, quiero pedir asesoramiento para un turno en Moreno 739.\n• Estado actual de mi pelo: ${selectedHistory.label}.\n• Lo que busco lograr: ${selectedGoal.label}.`;

  const handleSendDiagnostic = () => {
    trackConversionEvent('whatsapp_click', {
      location: 'diagnostic_builder',
      history: selectedHistory.id,
      goal: selectedGoal.id,
    });
  };

  return (
    <section
      id="diagnostico"
      className="bg-[#111113] text-[#FAFAFA] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-x border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Columna Izquierda: Selectores interactivos */}
          <div className="lg:col-span-7">
            <span className="text-xs uppercase tracking-widest text-[#C59348] font-semibold">
              Paso Previo a tu Turno
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.08] text-white">
              Contanos la historia de tu cabello antes de venir.
            </h2>
            <p className="mt-4 text-zinc-300 text-base leading-relaxed max-w-[60ch]">
              Marcá cómo está tu pelo hoy y qué resultado buscás. Armamos tu mensaje listo para
              enviárselo a Nilson por WhatsApp.
            </p>

            {/* Paso 1: Historial capilar */}
            <div className="mt-8">
              <p className="text-xs uppercase tracking-widest text-zinc-400 font-semibold mb-3">
                1. ¿Qué trabajos tiene tu pelo actualmente?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DIAGNOSTIC_HISTORIES.map((item) => {
                  const isSelected = selectedHistory.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedHistory(item)}
                      aria-pressed={isSelected}
                      className={`text-left p-4 min-h-[56px] rounded-md border transition-colors duration-150 active:scale-[0.98] flex items-start justify-between gap-3 ${
                        isSelected
                          ? 'bg-white text-[#111113] border-white'
                          : 'bg-white/[0.03] text-zinc-200 border-white/15 hover:border-white/35'
                      }`}
                    >
                      <span className="text-sm font-semibold leading-snug">{item.label}</span>
                      <span
                        className={`w-5 h-5 rounded-full shrink-0 flex items-center justify-center border mt-0.5 ${
                          isSelected
                            ? 'bg-[#111113] border-[#111113] text-white'
                            : 'border-white/30'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3" aria-hidden="true" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Paso 2: Objetivo */}
            <div className="mt-8">
              <p className="text-xs uppercase tracking-widest text-zinc-400 font-semibold mb-3">
                2. ¿Qué te gustaría hacerte?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DIAGNOSTIC_GOALS.map((goal) => {
                  const isSelected = selectedGoal.id === goal.id;
                  return (
                    <button
                      key={goal.id}
                      type="button"
                      onClick={() => setSelectedGoal(goal)}
                      aria-pressed={isSelected}
                      className={`text-left p-4 min-h-[56px] rounded-md border transition-colors duration-150 active:scale-[0.98] flex items-start justify-between gap-3 ${
                        isSelected
                          ? 'bg-[#C59348] text-[#0F0F10] border-[#C59348]'
                          : 'bg-white/[0.03] text-zinc-200 border-white/15 hover:border-white/35'
                      }`}
                    >
                      <span className="text-sm font-semibold leading-snug">{goal.label}</span>
                      <span
                        className={`w-5 h-5 rounded-full shrink-0 flex items-center justify-center border mt-0.5 ${
                          isSelected
                            ? 'bg-[#0F0F10] border-[#0F0F10] text-[#C59348]'
                            : 'border-white/30'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3" aria-hidden="true" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Columna Derecha: Ficha de salida y envío directo a WhatsApp */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="p-6 sm:p-8 rounded-md border border-white/15 bg-[#0F0F10] flex flex-col justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#C59348] font-semibold">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Nota de Criterio Previo</span>
                </div>

                <p className="mt-3 text-sm sm:text-base text-zinc-200 leading-relaxed">
                  {selectedHistory.detail}
                </p>

                {selectedHistory.id === 'alisado' && (
                  <div className="mt-4 p-3.5 rounded border border-[#C59348]/40 bg-[#C59348]/10 flex items-start gap-2.5 text-xs sm:text-sm text-amber-100">
                    <AlertTriangle
                      className="w-4 h-4 text-[#C59348] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>
                      Importante: si te hiciste un alisado previo, las mechas pueden aclarar
                      desparejas. Nilson evaluará primero la resistencia de tu pelo.
                    </span>
                  </div>
                )}

                {/* Vista previa del mensaje */}
                <div className="mt-6 pt-5 border-t border-white/10">
                  <p className="text-[11px] uppercase tracking-widest text-zinc-400 font-semibold mb-2">
                    Mensaje listo para enviar:
                  </p>
                  <div className="p-4 rounded bg-white/[0.04] border border-white/10 text-xs sm:text-sm text-zinc-200 whitespace-pre-line leading-relaxed">
                    {generatedMessage}
                  </div>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(generatedMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleSendDiagnostic}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 min-h-[52px] rounded-md bg-[#C59348] hover:bg-[#B38239] text-[#0F0F10] font-bold text-sm sm:text-base transition-transform duration-150 ease-out active:scale-[0.97]"
              >
                <span>Enviar consulta a Nilson por WhatsApp</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}