import { useEffect } from 'react';
import { ACADEMY_CONFIG, getConfiguredSocialChannels } from '../../data/academyConfig';
import { getBrandSlug } from '../../config/brand';

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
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
  structuredData,
}: SeoHeadProps) {
  useEffect(() => {
    const fullTitle = title.includes(ACADEMY_CONFIG.name)
      ? title
      : `${title} | ${ACADEMY_CONFIG.name}`;
    document.title = fullTitle;

    const origin = window.location.origin;
    const canonicalUrl = `${origin}${path}`;

    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:site_name', ACADEMY_CONFIG.name);
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);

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

    const baseOrganization: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'EducationalOrganization',
      name: ACADEMY_CONFIG.name,
      description:
        'Practical AI education in Varanasi for schools, students, graduates, and working professionals.',
      url: origin,
      ...(ACADEMY_CONFIG.publicEmail ? { email: ACADEMY_CONFIG.publicEmail } : {}),
      ...(socialUrls.length > 0 ? { sameAs: socialUrls } : {}),
      address: {
        '@type': 'PostalAddress',
        addressLocality: ACADEMY_CONFIG.city,
        addressRegion: ACADEMY_CONFIG.state,
        addressCountry: 'IN',
      },
      areaServed: {
        '@type': 'City',
        name: 'Varanasi',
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
  }, [title, description, path, type, structuredData]);

  return null;
}
