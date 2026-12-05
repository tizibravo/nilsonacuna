import { ArrowUpRight, Clock, MapPin, Phone } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { buildWhatsAppUrl, trackConversionEvent } from '../utils/whatsapp';

export default function AboutLocation() {
  return (
    <section
      id="ubicacion"
      className="bg-[#FAFAFA] text-[#111113] border-b border-[#E5E5E2]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-x border-[#E5E5E2]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Columna Izquierda: 16 años de historia + Datos reales del salón */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#7A5D32] font-semibold">
                16 Años en Pergamino
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.08] text-[#111113]">
                Mucho más que venir a hacerse el pelo.
              </h2>
              <p className="mt-5 text-base sm:text-lg text-[#52525B] leading-relaxed max-w-[58ch]">
                Hace 16 años que acompañamos distintas etapas de nuestras clientas entre charlas,
                mates y diagnóstico honesto. Nuestro compromiso sigue siendo el mismo: cuidar la
                salud de tu cabello con criterio profesional.
              </p>
            </div>

            {/* Ficha de ubicación y contacto */}
            <div className="mt-8 border border-[#E5E5E2] rounded-md bg-white divide-y divide-[#E5E5E2]">
              <div className="p-4 sm:p-5 flex items-start gap-3.5">
                <MapPin
                  className="w-5 h-5 text-[#7A5D32] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs uppercase tracking-wider font-semibold text-[#52525B]">
                    Dirección del salón
                  </p>
                  <p className="text-base font-bold text-[#111113] mt-0.5">
                    {SALON_INFO.address} · {SALON_INFO.city}
                  </p>
                </div>
              </div>

              <div className="p-4 sm:p-5 flex items-start gap-3.5">
                <Phone
                  className="w-5 h-5 text-[#7A5D32] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs uppercase tracking-wider font-semibold text-[#52525B]">
                    Turnos y presupuestos por WhatsApp
                  </p>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackConversionEvent('whatsapp_click', { location: 'location_card' })
                    }
                    className="inline-flex items-center min-h-[44px] text-base font-bold text-[#111113] hover:text-[#7A5D32] underline decoration-[#E5E5E2] underline-offset-4"
                  >
                    {SALON_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="p-4 sm:p-5 flex items-start gap-3.5">
                <Clock
                  className="w-5 h-5 text-[#7A5D32] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs uppercase tracking-wider font-semibold text-[#52525B]">
                    Horarios de atención
                  </p>
                  <p className="text-sm font-medium text-[#52525B] mt-0.5">
                    {SALON_INFO.hours}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a
                href={SALON_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversionEvent('maps_click', { location: 'location_cta' })}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-md bg-[#111113] hover:bg-zinc-800 text-[#FAFAFA] font-bold text-sm transition-transform duration-150 ease-out active:scale-[0.97]"
              >
                <span>Abrir Moreno 739 en Google Maps</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Columna Derecha: Mapa embebido de Moreno 739, Pergamino */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="w-full h-full min-h-[340px] sm:min-h-[420px] rounded-md overflow-hidden border border-[#E5E5E2] bg-zinc-100">
              <iframe
                title="Ubicación de Nilson Acuña Estilista en Moreno 739, Pergamino"
                src={SALON_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[340px] sm:min-h-[420px] border-0 grayscale contrast-110"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}