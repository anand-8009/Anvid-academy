import type { ReactNode } from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../../data/academyConfig';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';

interface PageLayoutProps {
  children: ReactNode;
}

export function PageLayout({ children }: PageLayoutProps) {
  const mobileWhatsAppHref = buildWhatsAppUrl(
    'Hello Fusion AI Skill Academy, I would like to enquire about your AI programmes in Varanasi.'
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FC] text-[#182033]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#0B1020] focus:text-white focus:rounded-lg focus:text-sm"
      >
        Skip to main content
      </a>

      <SiteHeader />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <SiteFooter />

      {/* Persistent mobile WhatsApp action only appears after real WhatsApp number is configured */}
      {mobileWhatsAppHref && (
        <a
          href={mobileWhatsAppHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Talk on WhatsApp"
          className="md:hidden fixed bottom-4 right-4 z-30 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#0B1020] text-white text-sm font-medium shadow-lg border border-slate-700 hover:bg-[#182033] transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-emerald-400" aria-hidden="true" />
          <span>Talk on WhatsApp</span>
        </a>
      )}
    </div>
  );
}
