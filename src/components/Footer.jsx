import { ArrowUpRight, MapPin } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { buildWhatsAppUrl, trackConversionEvent } from '../utils/whatsapp';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#111113] text-[#FAFAFA] pb-[calc(6rem+env(safe-area-inset-bottom))] sm:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 border-x border-white/10">
        {/* Bloque de cierre y acción final */}
        <div className="pb-14 border-b border-white/10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#C59348] font-semibold">
              Designer Looks · Pergamino
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.06] text-white max-w-[20ch]">
              ¿Lista para cuidar y renovar tu cabello?
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackConversionEvent('whatsapp_click', { location: 'footer_cta' })
              }
              className="inline-flex items-center justify-center gap-2 px-6 py-4 min-h-[52px] rounded-md bg-[#C59348] hover:bg-[#B38239] text-[#0F0F10] font-bold text-sm sm:text-base transition-transform duration-150 ease-out active:scale-[0.97]"
            >
              <span>Solicitar cita por WhatsApp</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={SALON_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-5 py-4 min-h-[52px] rounded-md border border-white/20 hover:border-white/40 text-white font-medium text-sm sm:text-base transition-transform duration-150 ease-out active:scale-[0.97]"
            >
              {/* SVG propio de Instagram */}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4 shrink-0"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span>{SALON_INFO.instagramHandle}</span>
            </a>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-400">
          <div className="flex items-center gap-3">
            <img
              src="/images/logo-nilson.webp"
              alt="Logo Nilson Acuña"
              width="32"
              height="32"
              className="w-8 h-8 rounded-full object-cover border border-white/20 bg-black"
            />
            <span>
              © {currentYear} {SALON_INFO.name} · {SALON_INFO.role}
            </span>
          </div>

          <a
            href={SALON_INFO.mapsQueryUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversionEvent('maps_click', { location: 'footer_address' })}
            className="inline-flex items-center gap-1.5 min-h-[44px] text-zinc-300 hover:text-white transition-colors"
          >
            <MapPin className="w-3.5 h-3.5 text-[#C59348] shrink-0" aria-hidden="true" />
            <span>
              {SALON_INFO.address} · {SALON_INFO.city}
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}