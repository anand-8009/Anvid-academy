import { ACADEMY_CONFIG } from '../../data/academyConfig';

interface BrochureHeaderProps {
  documentLabel: string;
  title: string;
  subtitle: string;
}

export function BrochureHeader({ documentLabel, title, subtitle }: BrochureHeaderProps) {
  return (
    <header className="pb-6 mb-7 border-b border-slate-200">
      <div className="flex items-start justify-between gap-6 mb-5">
        <div className="flex items-center gap-3">
          <img
            src={ACADEMY_CONFIG.assets.logoEmblem}
            alt={ACADEMY_CONFIG.name}
            referrerPolicy="no-referrer"
            className="w-12 h-12 rounded-lg bg-[#F7F6F2] border border-slate-200 p-0.5 object-contain shrink-0"
          />
          <div>
            <p className="font-display text-xl font-extrabold text-[#0B1020] tracking-tight leading-tight">
              {ACADEMY_CONFIG.name}
            </p>
            <p className="text-xs text-slate-500 mt-0.5">
              {ACADEMY_CONFIG.tagline} · {ACADEMY_CONFIG.locationSummary}
            </p>
          </div>
        </div>

        <p className="text-xs font-semibold text-[#356BFF] text-right whitespace-nowrap shrink-0">
          {documentLabel}
        </p>
      </div>

      <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1020] tracking-tight leading-tight text-balance mb-2">
        {title}
      </h1>
      <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">{subtitle}</p>
    </header>
  );
}
