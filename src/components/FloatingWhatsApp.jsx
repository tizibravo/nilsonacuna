import { buildWhatsAppUrl, trackConversionEvent } from '../utils/whatsapp';

export default function FloatingWhatsApp() {
  return (
    <div
      className="fixed z-40"
      style={{
        bottom: 'calc(1rem + env(safe-area-inset-bottom))',
        right: 'calc(1rem + env(safe-area-inset-right))',
      }}
    >
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Solicitar cita por WhatsApp con Nilson Acuña"
        onClick={() =>
          trackConversionEvent('whatsapp_click', { location: 'floating_button' })
        }
        className="inline-flex items-center gap-2.5 px-4 sm:px-5 py-3.5 min-h-[52px] rounded-md bg-[#C59348] hover:bg-[#B38239] text-[#0F0F10] font-bold text-sm border border-[#0F0F10]/20 shadow-lg shadow-black/25 transition-transform duration-150 ease-out active:scale-[0.97]"
      >
        {/* SVG propio de WhatsApp */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-5 h-5 shrink-0"
          aria-hidden="true"
        >
          <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
          <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
        </svg>
        <span>Pedir turno</span>
      </a>
    </div>
  );
}