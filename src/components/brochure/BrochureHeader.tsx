import { ACADEMY_CONFIG } from '../../data/academyConfig';
import { BrandLogo } from '../ui/BrandLogo';

interface BrochureHeaderProps {
  documentLabel: string;
  title: string;
  subtitle: string;
}

export function BrochureHeader({ documentLabel, title, subtitle }: BrochureHeaderProps) {
  return (
    <header className="pb-6 mb-7 border-b border-brand-border">
      <div className="flex items-start justify-between gap-6 mb-5">
        <div className="flex items-center gap-3">
          <BrandLogo size="lg" />
          <div>
            <p className="font-display text-xl font-extrabold text-brand-navy tracking-tight leading-tight">
              {ACADEMY_CONFIG.name}
            </p>
            <p className="text-xs text-slate-500 mt-0.5">
              {ACADEMY_CONFIG.tagline} · {ACADEMY_CONFIG.locationSummary}
            </p>
          </div>
        </div>

        <p className="text-xs font-semibold text-brand-primary text-right whitespace-nowrap shrink-0">
          {documentLabel}
        </p>
      </div>

      <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight leading-tight text-balance mb-2">
        {title}
      </h1>
      <p className="text-sm text-brand-slate leading-relaxed max-w-2xl">{subtitle}</p>
    </header>
  );
}
