import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Printer, Share2, Link2, Check } from 'lucide-react';

interface BrochureToolbarProps {
  backTo: string;
  backLabel: string;
  documentTitle: string;
  whatsappMessage: string;
  filterControls?: ReactNode;
}

export function BrochureToolbar({
  backTo,
  backLabel,
  documentTitle,
  whatsappMessage,
  filterControls,
}: BrochureToolbarProps) {
  const [copied, setCopied] = useState(false);

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(
    shareUrl ? `${whatsappMessage}\n${shareUrl}` : whatsappMessage
  )}`;

  const handlePrint = () => {
    const prevTitle = document.title;
    document.title = documentTitle;
    window.print();
    // Restore title shortly after print dialog opens
    window.setTimeout(() => {
      document.title = prevTitle;
    }, 800);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback silently if clipboard API is blocked in an iframe
      setCopied(false);
    }
  };

  return (
    <div className="print:hidden sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-brand-border">
      <div className="max-w-[210mm] mx-auto px-4 sm:px-6 py-3 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to={backTo}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-slate hover:text-brand-navy transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{backLabel}</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-brand-ink bg-brand-surface border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy Link</span>
                </>
              )}
            </button>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-brand-whatsapp-dark rounded-lg hover:bg-brand-whatsapp-dark-hover transition-colors whitespace-nowrap"
            >
              <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Share on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-brand-primary rounded-lg hover:bg-brand-primary-hover transition-colors whitespace-nowrap cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Save as PDF / Print</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
          {filterControls ? (
            <div>{filterControls}</div>
          ) : (
            <span>Ready for A4 printing and sharing with trustees, directors, or parents.</span>
          )}
          <span className="hidden sm:inline">
            Tip: In the print dialog, choose “Save as PDF” with A4 paper size.
          </span>
        </div>
      </div>
    </div>
  );
}
