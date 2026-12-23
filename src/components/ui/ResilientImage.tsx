import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { BRAND } from '../../config/brand';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = BRAND.identity.name,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-brand-navy via-brand-navy-mid to-brand-navy-mid text-white p-6 text-center ${className}`}
      >
        <BookOpen className="w-8 h-8 text-brand-secondary mb-3" aria-hidden="true" />
        <span className="text-sm font-medium tracking-tight text-slate-200">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
