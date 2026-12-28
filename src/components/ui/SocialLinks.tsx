import { ArrowUpRight } from 'lucide-react';
import { getConfiguredSocialChannels, type SocialChannel } from '../../data/academyConfig';

interface SocialLinksProps {
  variant: 'dark' | 'light';
}

function SocialPlatformIcon({ network, className }: { network: SocialChannel['key']; className?: string }) {
  if (network === 'facebook') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
        aria-hidden="true"
      >
        <path d="M22 12.06C22 6.504 17.523 2 12 2S2 6.504 2 12.06c0 5.022 3.657 9.184 8.438 9.94v-7.03H7.898v-2.91h2.54V9.845c0-2.522 1.492-3.915 3.777-3.915 1.094 0 2.238.197 2.238.197v2.476h-1.26c-1.243 0-1.63.776-1.63 1.572v1.885h2.773l-.443 2.91h-2.33V22C18.343 21.244 22 17.082 22 12.06Z" />
      </svg>
    );
  }

  if (network === 'instagram') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }

  return null;
}

export function SocialLinks({ variant }: SocialLinksProps) {
  const channels = getConfiguredSocialChannels();
  if (channels.length === 0) return null;

  if (variant === 'dark') {
    return (
      <div className="flex flex-wrap items-center gap-2.5">
        {channels.map((channel) => (
          <a
            key={channel.key}
            href={channel.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Follow Anvid Academy on ${channel.label}`}
            className="group inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-brand-primary border border-white/10 hover:border-brand-primary text-slate-200 hover:text-white text-xs font-semibold transition-all duration-200"
          >
            <SocialPlatformIcon
              network={channel.key}
              className="w-4 h-4 text-brand-accent-light group-hover:text-white transition-colors shrink-0"
            />
            <span>{channel.label}</span>
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {channels.map((channel) => (
        <a
          key={channel.key}
          href={channel.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-brand-surface hover:bg-white border border-brand-border hover:border-brand-primary/50 transition-all duration-200"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-lg bg-white border border-brand-border group-hover:border-brand-primary/40 group-hover:bg-brand-primary/5 flex items-center justify-center shrink-0 transition-colors">
              <SocialPlatformIcon
                network={channel.key}
                className="w-4 h-4 text-brand-navy group-hover:text-brand-primary transition-colors"
              />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-bold text-brand-navy leading-tight">{channel.label}</p>
              <p className="text-[11px] text-brand-slate truncate">{channel.handle}</p>
            </div>
          </div>
          <ArrowUpRight
            className="w-3.5 h-3.5 text-brand-slate group-hover:text-brand-primary shrink-0 transition-colors"
            aria-hidden="true"
          />
        </a>
      ))}
    </div>
  );
}
