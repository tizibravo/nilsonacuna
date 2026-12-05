import { ArrowUpRight } from 'lucide-react';
import { GALLERY_WORKS, SALON_INFO } from '../data/salonData';
import { buildWhatsAppUrl, trackConversionEvent } from '../utils/whatsapp';

export default function ClientGallery() {
  return (
    <section
      id="trabajos"
      className="bg-[#FAFAFA] text-[#111113] border-b border-[#E5E5E2]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-x border-[#E5E5E2]">
        {/* Cabecera de galería */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E5E5E2]">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#7A5D32] font-semibold">
              Resultados Reales en Salón
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.08] text-[#111113]">
              Clientas reales, luz natural y movimiento.
            </h2>
          </div>

          <a
            href={SALON_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-md border border-[#E5E5E2] hover:border-[#111113] bg-white text-xs font-bold uppercase tracking-wider text-[#111113] transition-colors duration-150 active:scale-[0.97] self-start lg:self-auto"
          >
            <span>Ver más trabajos en Instagram</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Grilla limpia de 4 fotografías reales sin descripciones ni etiquetas */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {GALLERY_WORKS.map((work) => (
            <div
              key={work.id}
              className="group relative aspect-[3/4] bg-zinc-100 overflow-hidden rounded-md border border-[#E5E5E2]"
            >
              <img
                src={work.image}
                alt={work.alt}
                width="900"
                height="1200"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center transition-transform duration-300 ease-out md:group-hover:scale-[1.03]"
              />
            </div>
          ))}
        </div>

        {/* Acción de cierre de galería */}
        <div className="mt-10 pt-8 border-t border-[#E5E5E2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm sm:text-base text-[#52525B] max-w-[56ch]">
            Cada resultado se adapta a la base natural y al historial de tu cabello.
          </p>
          <a
            href={buildWhatsAppUrl(
              'Hola Nilson, vi los trabajos en tu web y me gustaría consultar por un cambio de look para mi cabello.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackConversionEvent('whatsapp_click', { location: 'gallery_bottom' })
            }
            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-md bg-[#111113] hover:bg-zinc-800 text-[#FAFAFA] font-bold text-sm transition-transform duration-150 ease-out active:scale-[0.97]"
          >
            <span>Consultar por mi cambio de look</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}