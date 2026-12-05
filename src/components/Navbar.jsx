import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { buildWhatsAppUrl, trackConversionEvent } from '../utils/whatsapp';

const NAV_LINKS = [
  { label: 'Criterio', href: '#manifiesto' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Trabajos', href: '#trabajos' },
  { label: 'Diagnóstico', href: '#diagnostico' },
  { label: 'Ubicación', href: '#ubicacion' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavWhatsApp = (location) => {
    trackConversionEvent('whatsapp_click', { location });
    setMenuOpen(false);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-[#111113]/95 backdrop-blur-md border-b border-white/10 text-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between border-x border-white/10">
        {/* Marca / Isotipo */}
        <a
          href="#"
          className="inline-flex items-center gap-3 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C59348]"
          aria-label="Nilson Acuña Estilista - Inicio"
        >
          <img
            src="/images/logo-nilson.webp"
            alt="Isotipo Nilson Acuña Estilista"
            width="40"
            height="40"
            className="w-10 h-10 rounded-full object-cover border border-white/20 bg-black"
          />
          <div className="flex flex-col">
            <span className="font-display font-bold text-sm sm:text-base tracking-[-0.02em] leading-none text-white">
              NILSON ACUÑA
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-400 mt-1">
              Estilista · Colorista
            </span>
          </div>
        </a>

        {/* Navegación Desktop */}
        <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-zinc-300 hover:text-white transition-colors duration-150 py-2"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA Desktop + Trigger Mobile */}
        <div className="flex items-center gap-2.5">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => handleNavWhatsApp('navbar_desktop')}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-md bg-[#C59348] hover:bg-[#B38239] text-[#0F0F10] font-bold text-xs uppercase tracking-wider transition-transform duration-150 ease-out active:scale-[0.97]"
          >
            <span>Pedir cita</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-white/15 text-white hover:border-white/35 transition-transform duration-150 ease-out active:scale-[0.97]"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menú Mobile */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden bg-[#111113] border-b border-white/15 px-4 pt-3 pb-6 space-y-1"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 px-2 text-base font-medium text-zinc-200 hover:text-white border-b border-white/10"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-4 flex flex-col gap-3">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleNavWhatsApp('navbar_mobile')}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-md bg-[#C59348] text-[#0F0F10] font-bold text-sm transition-transform duration-150 ease-out active:scale-[0.97]"
            >
              <span>Escribir por WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <p className="text-xs text-zinc-400 text-center">
              {SALON_INFO.address} · Pergamino
            </p>
          </div>
        </div>
      )}
    </header>
  );
}