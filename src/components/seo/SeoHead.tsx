import { useEffect } from 'react';
import {
  ACADEMY_CONFIG,
  TEAM_MEMBERS,
  getConfiguredSocialChannels,
} from '../../data/academyConfig';
import { BRAND, getBrandSlug } from '../../config/brand';

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  noIndex?: boolean;
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoHead({
  title,
  description,
  path,
  type = 'website',
  noIndex = false,
  structuredData,
}: SeoHeadProps) {
  useEffect(() => {
    const fullTitle = title.includes(ACADEMY_CONFIG.name)
      ? title
      : `${title} | ${ACADEMY_CONFIG.name}`;
    document.title = fullTitle;

    const origin = window.location.origin;
    const normalizedPath = path === '/' ? '/' : path.replace(/\/+$/, '');
    const canonicalUrl = `${origin}${normalizedPath}`;
    const ogImageUrl = `${origin}${BRAND.logo.primary}`;

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:locale', 'en_IN');
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:site_name', ACADEMY_CONFIG.name);
    upsertMeta('property', 'og:image', ogImageUrl);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', ogImageUrl);

    if (ACADEMY_CONFIG.seo.googleSearchConsoleVerification) {
      upsertMeta(
        'name',
        'google-site-verification',
        ACADEMY_CONFIG.seo.googleSearchConsoleVerification
      );
    }

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const scriptId = `${getBrandSlug().toLowerCase()}-structured-data`;
    const existingScript = document.getElementById(scriptId);
    if (existingScript) {
      existingScript.remove();
    }

    const socialUrls = getConfiguredSocialChannels().map((channel) => channel.url);
    const formattedPhone = ACADEMY_CONFIG.whatsappNumber
      ? `+${ACADEMY_CONFIG.whatsappNumber.slice(0, 2)}-${ACADEMY_CONFIG.whatsappNumber.slice(2)}`
      : undefined;

    const baseOrganization: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'EducationalOrganization',
      name: ACADEMY_CONFIG.name,
      description:
        'In-person practical AI education, tool application courses, and school workshops in Varanasi taught by IITians and NITians.',
      url: origin,
      logo: ogImageUrl,
      ...(ACADEMY_CONFIG.publicEmail ? { email: ACADEMY_CONFIG.publicEmail } : {}),
      ...(formattedPhone ? { telephone: formattedPhone } : {}),
      founder: TEAM_MEMBERS.map((member) => ({
        '@type': 'Person',
        name: member.name,
        ...(member.institution ? { alumniOf: member.institution.replace(/\s*Alumni$/i, '') } : {}),
      })),
      ...(socialUrls.length > 0 ? { sameAs: socialUrls } : {}),
      address: {
        '@type': 'PostalAddress',
        addressLocality: ACADEMY_CONFIG.city,
        addressRegion: ACADEMY_CONFIG.state,
        addressCountry: 'IN',
      },
      areaServed: {
        '@type': 'City',
        name: ACADEMY_CONFIG.city,
      },
    };

    const jsonLdPayload = structuredData
      ? Array.isArray(structuredData)
        ? [baseOrganization, ...structuredData]
        : [baseOrganization, structuredData]
      : [baseOrganization];

    const script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(jsonLdPayload);
    document.head.appendChild(script);
  }, [title, description, path, type, noIndex, structuredData]);

  return null;
}
