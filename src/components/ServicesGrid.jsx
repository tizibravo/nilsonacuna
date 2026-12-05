import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/salonData';
import { buildWhatsAppUrl, trackConversionEvent } from '../utils/whatsapp';

export default function ServicesGrid() {
  return (
    <section
      id="servicios"
      className="bg-[#FAFAFA] text-[#111113] border-b border-[#E5E5E2]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-x border-[#E5E5E2]">
        {/* Cabecera de sección */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12 border-b border-[#E5E5E2]">
          <div className="lg:col-span-6">
            <span className="text-xs uppercase tracking-widest text-[#7A5D32] font-semibold">
              Especialidades en Salón
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.08] text-[#111113]">
              Colorimetría, disciplina sin formol y cuidado de la fibra.
            </h2>
          </div>
          <div className="lg:col-span-6 flex flex-col justify-end">
            <p className="text-[#52525B] text-base sm:text-lg leading-relaxed max-w-[60ch]">
              Cada trabajo comienza con una evaluación personalizada y se acompaña con líneas
              profesionales de{' '}
              <strong className="text-[#111113] font-semibold">L’Oréal Professionnel</strong> y{' '}
              <strong className="text-[#111113] font-semibold">Wella Professionals</strong>.
            </p>
          </div>
        </div>

        {/* Grilla 2x2 arquitectónica */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-x border-b border-[#E5E5E2] divide-y md:divide-y-0 border-t-0">
          {SERVICES.map((service, index) => {
            const isRightCol = index % 2 === 1;
            const isBottomRow = index >= 2;

            return (
              <article
                key={service.id}
                className={`p-6 sm:p-10 bg-[#FAFAFA] flex flex-col justify-between transition-colors duration-200 hover:bg-white ${
                  isRightCol ? 'md:border-l md:border-[#E5E5E2]' : ''
                } ${isBottomRow ? 'md:border-t md:border-[#E5E5E2]' : ''}`}
              >
                <div>
                  <span className="inline-block text-[11px] uppercase tracking-widest font-semibold text-[#7A5D32]">
                    {service.tag}
                  </span>

                  <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#111113]">
                    {service.title}
                  </h3>

                  <p className="mt-3.5 text-sm sm:text-base text-[#52525B] leading-relaxed max-w-[54ch]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-[#E5E5E2]">
                  <a
                    href={buildWhatsAppUrl(service.whatsappPrompt)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackConversionEvent('whatsapp_click', {
                        location: 'services_grid',
                        service_id: service.id,
                      })
                    }
                    className="inline-flex items-center gap-2 min-h-[44px] text-sm font-bold text-[#111113] hover:text-[#7A5D32] transition-colors duration-150 group"
                  >
                    <span>Consultar por este servicio</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}