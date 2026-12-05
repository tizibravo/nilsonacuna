import { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/salonData';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section
      id="preguntas"
      className="bg-[#FAFAFA] text-[#111113] border-b border-[#E5E5E2]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-x border-[#E5E5E2]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <span className="text-xs uppercase tracking-widest text-[#8C6D3F] font-semibold">
              Antes de Reservar
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.08] text-[#111113]">
              Preguntas frecuentes sobre color y cuidado capilar.
            </h2>
            <p className="mt-4 text-base text-[#52525B] leading-relaxed max-w-[48ch]">
              Respuestas claras basadas en cómo trabajamos todos los días en el salón.
            </p>
          </div>

          <div className="lg:col-span-7 border-t border-[#E5E5E2]">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;
              const buttonId = `faq-button-${index}`;

              return (
                <div key={item.question} className="border-b border-[#E5E5E2]">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(index)}
                      className="w-full py-5 min-h-[56px] text-left flex items-center justify-between gap-4 hover:text-[#8C6D3F] transition-colors duration-150"
                    >
                      <span className="font-display text-base sm:text-lg font-bold tracking-[-0.01em] text-[#111113]">
                        {item.question}
                      </span>
                      <span
                        className={`w-8 h-8 rounded-md border border-[#E5E5E2] shrink-0 flex items-center justify-center transition-transform duration-150 ease-out ${
                          isOpen ? 'rotate-45 bg-[#111113] text-white border-[#111113]' : 'text-[#111113]'
                        }`}
                      >
                        <Plus className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="pb-6 pr-8 text-sm sm:text-base text-[#52525B] leading-relaxed max-w-[62ch]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}