import { BRAND } from '../../config/brand';
import { ResilientImage } from './ResilientImage';

interface BrandLogoProps {
  /** Visual size preset for header, footer, or printable brochures */
  size?: 'sm' | 'md' | 'lg';
  /** Dark surface variant uses a subtle dark border instead of light border */
  tone?: 'light' | 'dark';
  /** Show the academy wordmark next to the logo mark */
  showName?: boolean;
  /** Optional extra classes on the outer container */
  className?: string;
}

const SIZE_MAP = {
  sm: 'w-10 h-10 rounded-xl',
  md: 'w-10 h-10 sm:w-11 sm:h-11 rounded-xl',
  lg: 'w-12 h-12 rounded-lg',
} as const;

export function BrandLogo({
  size = 'md',
  tone = 'light',
  showName = false,
  className = '',
}: BrandLogoProps) {
  const borderClass =
    tone === 'dark' ? 'border-slate-700/60' : 'border-slate-200 shadow-sm';
  const nameClass = tone === 'dark' ? 'text-white' : 'text-brand-navy';

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span
        className={`${SIZE_MAP[size]} overflow-hidden border ${borderClass} bg-brand-logo-bg p-0.5 shrink-0 block transition-transform group-hover:scale-105`}
      >
        <ResilientImage
          src={BRAND.logo.primary}
          alt={BRAND.logo.alt}
          fallbackTitle={BRAND.identity.initials}
          className="w-full h-full object-contain"
        />
      </span>
      {showName && (
        <span
          className={`font-display text-xl sm:text-2xl font-extrabold tracking-tight ${nameClass}`}
        >
          {BRAND.identity.name}
        </span>
      )}
    </span>
  );
}
