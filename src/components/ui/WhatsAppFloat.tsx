import { useState } from 'react';
import { buildWhatsAppUrl, ACADEMY_CONFIG } from '../../data/academyConfig';

export function WhatsAppFloat() {
  const [hovered, setHovered] = useState(false);

  const href = buildWhatsAppUrl(
    'Hello Fusion AI Skill Academy, I would like to enquire about your AI programmes in Varanasi.'
  );

  // If no number configured yet, still show the button but point to a wa.me generic link
  const finalHref =
    href ??
    `https://wa.me/?text=${encodeURIComponent(
      'Hello Fusion AI Skill Academy, I would like to enquire about your AI programmes in Varanasi.'
    )}`;

  const isConfigured = Boolean(ACADEMY_CONFIG.whatsappNumber);

  return (
    <a
      href={finalHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 group"
    >
      {/* Tooltip */}
      <span
        className={`
          whitespace-nowrap text-sm font-medium text-white bg-[#111b21] px-3 py-1.5 rounded-lg shadow-md
          transition-all duration-200
          ${hovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2 pointer-events-none'}
        `}
        aria-hidden="true"
      >
        {isConfigured ? 'Chat with us' : 'WhatsApp us'}
      </span>

      {/* Button */}
      <span className="relative flex items-center justify-center w-14 h-14 rounded-full shadow-lg bg-[#25D366] hover:bg-[#20bc5a] transition-colors duration-200 active:scale-95">
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 animate-ping" />

        {/* WhatsApp SVG icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 48 48"
          className="w-7 h-7 relative z-10"
          aria-hidden="true"
          fill="white"
        >
          <path d="M24 4C13 4 4 13 4 24c0 3.6 1 7 2.7 10L4 44l10.3-2.7C17.1 43 20.5 44 24 44c11 0 20-9 20-20S35 4 24 4zm0 36c-3.1 0-6.1-.8-8.7-2.4l-.6-.4-6.1 1.6 1.6-5.9-.4-.6C8.1 30.1 7.3 27.1 7.3 24 7.3 14.8 14.8 7.3 24 7.3S40.7 14.8 40.7 24 33.2 40 24 40zm11-14.8c-.6-.3-3.5-1.7-4-1.9-.5-.2-.9-.3-1.3.3s-1.5 1.9-1.8 2.3c-.3.4-.7.4-1.2.1-3.3-1.6-5.4-2.9-7.6-6.6-.6-1 .6-.9 1.6-3.1.2-.4.1-.8-.1-1.1-.2-.3-1.3-3.1-1.7-4.3-.5-1.1-.9-1-1.3-1h-1.1c-.4 0-1 .1-1.5.7-.5.6-2 2-2 4.8s2.1 5.6 2.4 5.9c.3.4 4.1 6.2 9.9 8.7 5.8 2.5 5.8 1.6 6.9 1.5 1-.1 3.3-1.4 3.8-2.7.5-1.3.5-2.5.3-2.7-.1-.4-.5-.6-1.1-.9z" />
        </svg>
      </span>
    </a>
  );
}
