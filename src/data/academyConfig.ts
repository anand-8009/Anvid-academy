import type { TeamMember } from '../types/academy';
import { BRAND } from '../config/brand';

export { BRAND };

/**
 * Central editable configuration for the academy.
 * Brand name, tagline, logo, colors, typography, and media assets live in
 * `src/config/brand.ts` and are re-exported here for backwards compatibility.
 */
export const ACADEMY_CONFIG = {
  name: BRAND.identity.name,
  shortName: BRAND.identity.shortName,
  tagline: BRAND.identity.tagline,
  city: BRAND.identity.city,
  state: BRAND.identity.state,
  country: BRAND.identity.country,
  locationSummary: BRAND.identity.locationSummary,
  // Editable contact fields: leave empty until verified details are ready to publish publicly.
  addressLine: '',
  addressPlaceholder: 'Varanasi training centre — exact campus visit details shared upon enquiry',
  phoneNumber: '',
  whatsappNumber: '917408769190', // Format when configured: '919XXXXXXXXX' (without +)
  publicEmail: BRAND.contact.email,
  googleMapsEmbedUrl: '',
  googleBusinessProfileUrl: '',
  socialLinks: {
    facebook: BRAND.contact.social.facebook,
    instagram: BRAND.contact.social.instagram,
    linkedin: '',
    youtube: '',
    x: '',
  },
  seo: {
    googleSearchConsoleVerification: '',
    googleAnalyticsId: '',
  },
  assets: BRAND.assets,
} as const;

export interface SocialChannel {
  key: 'facebook' | 'instagram' | 'linkedin' | 'youtube' | 'x';
  label: string;
  handle: string;
  url: string;
}

export function getConfiguredSocialChannels(): SocialChannel[] {
  const channels: SocialChannel[] = [
    {
      key: 'instagram',
      label: 'Instagram',
      handle: '@anvidacademy',
      url: ACADEMY_CONFIG.socialLinks.instagram,
    },
    {
      key: 'facebook',
      label: 'Facebook',
      handle: 'Anvid Academy',
      url: ACADEMY_CONFIG.socialLinks.facebook,
    },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      handle: 'Anvid Academy',
      url: ACADEMY_CONFIG.socialLinks.linkedin,
    },
    {
      key: 'youtube',
      label: 'YouTube',
      handle: 'Anvid Academy',
      url: ACADEMY_CONFIG.socialLinks.youtube,
    },
    {
      key: 'x',
      label: 'X',
      handle: '@anvidacademy',
      url: ACADEMY_CONFIG.socialLinks.x,
    },
  ];
  return channels.filter((c) => Boolean(c.url));
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'founder-lead',
    name: 'Curriculum & Mentorship Lead',
    role: 'Practical AI Education · Varanasi',
    bio: 'Leads syllabus design, plain-language AI literacy modules, and responsible-use frameworks tailored for school and college learners in Varanasi.',
    photoUrl: '',
    isPlaceholder: false,
  },
  {
    id: 'academic-coordinator',
    name: 'School Partnerships Coordinator',
    role: 'Institutional Programmes · Classes 8–10+',
    bio: 'Coordinates academic briefings with principals and directors, adapts 12-week schedules to school timetables, and facilitates teacher and parent orientations.',
    photoUrl: '',
    isPlaceholder: false,
  },
  {
    id: 'mentor-instructor',
    name: 'Offline Lab & Project Mentor',
    role: 'Hands-On Prototypes & Workflows',
    bio: 'Guides small in-person cohorts through prompt frameworks, textbook-verified research exercises, no-code web prototypes, and capstone showcases.',
    photoUrl: '',
    isPlaceholder: false,
  },
];

export function buildWhatsAppUrl(prefilledMessage: string): string | null {
  const num = ACADEMY_CONFIG.whatsappNumber.replace(/[^0-9]/g, '');
  if (!num) return null;
  return `https://wa.me/${num}?text=${encodeURIComponent(prefilledMessage)}`;
}

export function hasConfiguredContactChannels(): boolean {
  return Boolean(
    ACADEMY_CONFIG.phoneNumber ||
      ACADEMY_CONFIG.whatsappNumber ||
      ACADEMY_CONFIG.publicEmail ||
      ACADEMY_CONFIG.addressLine
  );
}
