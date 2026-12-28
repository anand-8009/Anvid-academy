import { ACADEMY_CONFIG } from '../../data/academyConfig';

interface BrochureFooterProps {
  enquiryPath: string;
  note: string;
  pageLabel?: string;
}

export function BrochureFooter({ enquiryPath, note, pageLabel }: BrochureFooterProps) {
  const contactItems: string[] = [];
  if (ACADEMY_CONFIG.phoneNumber) contactItems.push(`Phone: ${ACADEMY_CONFIG.phoneNumber}`);
  if (ACADEMY_CONFIG.whatsappNumber) {
    contactItems.push(
      `WhatsApp: +${ACADEMY_CONFIG.whatsappNumber.slice(0, 2)} ${ACADEMY_CONFIG.whatsappNumber.slice(2, 7)} ${ACADEMY_CONFIG.whatsappNumber.slice(7)}`
    );
  }
  if (ACADEMY_CONFIG.publicEmail) contactItems.push(`Email: ${ACADEMY_CONFIG.publicEmail}`);
  if (ACADEMY_CONFIG.addressLine) contactItems.push(ACADEMY_CONFIG.addressLine);

  const onlineUrl =
    typeof window !== 'undefined' ? `${window.location.origin}${enquiryPath}` : enquiryPath;

  return (
    <footer className="mt-8 pt-4 border-t border-brand-border flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-xs text-slate-500">
      <div className="space-y-1">
        <p className="font-semibold text-brand-navy">
          {ACADEMY_CONFIG.name} · {ACADEMY_CONFIG.locationSummary}
        </p>
        {contactItems.length > 0 ? (
          <p>{contactItems.join(' · ')}</p>
        ) : (
          <p>Enquiries &amp; meetings: {onlineUrl}</p>
        )}
        <p className="text-slate-500">{note}</p>
      </div>
      {pageLabel && <p className="font-mono text-slate-400 shrink-0 tabular-nums">{pageLabel}</p>}
    </footer>
  );
}
