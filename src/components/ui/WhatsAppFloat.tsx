import { useState } from 'react';
import { buildWhatsAppUrl, ACADEMY_CONFIG } from '../../data/academyConfig';

export function WhatsAppFloat() {
  const [hovered, setHovered] = useState(false);

  const defaultMessage = `Namaste ${ACADEMY_CONFIG.name} team! I came across your website and would love to learn more about your practical AI courses and school programmes in ${ACADEMY_CONFIG.city}. Could you please share upcoming details or a good time to connect?`;
  const href = buildWhatsAppUrl(defaultMessage);

  // Fallback keeps the button functional even if whatsappNumber is ever cleared
  const finalHref = href ?? `https://wa.me/?text=${encodeURIComponent(defaultMessage)}`;

  return (
    <a
      href={finalHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${ACADEMY_CONFIG.name} on WhatsApp`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex items-center gap-3 group focus:outline-none print:hidden"
    >
      {/* Refined Hover/Focus Tooltip Card */}
      <span
        className={`hidden sm:flex flex-col text-right whitespace-nowrap bg-brand-navy text-white border border-white/15 px-3.5 py-2 rounded-xl shadow-xl transition-all duration-200 ${
          hovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2 pointer-events-none'
        }`}
        aria-hidden="true"
      >
        <span className="font-display text-xs font-bold leading-tight">Chat on WhatsApp</span>
        <span className="text-[11px] text-slate-300 leading-tight mt-0.5">
          Quick help · {ACADEMY_CONFIG.city} Team
        </span>
      </span>

      {/* Enhanced Floating Circular WhatsApp Button */}
      <span className="relative flex items-center justify-center w-14 h-14 sm:w-[60px] sm:h-[60px] rounded-full bg-brand-whatsapp text-white border-2 border-white shadow-xl transition-all duration-200 group-hover:bg-brand-whatsapp-hover group-hover:-translate-y-0.5 group-hover:scale-105 group-active:scale-95 group-focus-visible:ring-4 group-focus-visible:ring-brand-whatsapp/40">
        {/* Subtle ambient breathing ring */}
        <span
          className="absolute -inset-1 rounded-full border-2 border-brand-whatsapp/45 opacity-75 animate-pulse pointer-events-none"
          aria-hidden="true"
        />

        {/* Crisp Official-Proportion WhatsApp Emblem */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          className="w-7 h-7 sm:w-8 sm:h-8 relative z-10 fill-current"
          aria-hidden="true"
        >
          <path d="M16.004 3.2C8.94 3.2 3.2 8.938 3.2 16c0 2.258.59 4.462 1.71 6.404L3.092 29l6.774-1.776A12.75 12.75 0 0 0 16.004 28.8c7.064 0 12.8-5.738 12.8-12.8S23.068 3.2 16.004 3.2zm0 23.438a10.6 10.6 0 0 1-5.408-1.482l-.388-.23-4.02 1.054 1.072-3.92-.252-.402A10.58 10.58 0 0 1 5.366 16c0-5.864 4.772-10.638 10.638-10.638 2.842 0 5.512 1.108 7.52 3.118a10.57 10.57 0 0 1 3.118 7.52c0 5.866-4.774 10.638-10.638 10.638zm5.834-7.968c-.32-.16-1.894-.934-2.186-1.04-.294-.106-.508-.16-.72.16-.214.32-.826 1.04-1.014 1.254-.186.214-.374.24-.694.08-.32-.16-1.352-.498-2.574-1.588-.952-.848-1.594-1.896-1.78-2.216-.186-.32-.02-.494.14-.654.144-.144.32-.374.48-.56.16-.186.214-.32.32-.534.106-.214.054-.4-.026-.56-.08-.16-.72-1.734-.986-2.374-.26-.624-.524-.54-.72-.55l-.614-.01c-.214 0-.56.08-.854.4-.294.32-1.12 1.094-1.12 2.668s1.146 3.094 1.306 3.308c.16.214 2.256 3.446 5.466 4.832.764.33 1.36.526 1.824.674.766.244 1.464.21 2.016.126.614-.092 1.894-.774 2.16-1.52.266-.748.266-1.388.186-1.52-.08-.134-.294-.214-.614-.374z" />
        </svg>
      </span>
    </a>
  );
}
