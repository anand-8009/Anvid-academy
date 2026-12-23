import type { ReactNode } from 'react';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { WhatsAppFloat } from '../ui/WhatsAppFloat';

interface PageLayoutProps {
  children: ReactNode;
}

export function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-brand-surface text-brand-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-brand-navy focus:text-white focus:rounded-lg focus:text-sm"
      >
        Skip to main content
      </a>

      <div className="print:hidden">
        <SiteHeader />
      </div>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <div className="print:hidden">
        <SiteFooter />
      </div>

      <div className="print:hidden">
        <WhatsAppFloat />
      </div>
    </div>
  );
}
