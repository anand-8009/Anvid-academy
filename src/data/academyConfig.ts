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
    id: 'anand-gupta',
    name: 'Anand Gupta',
    role: 'Founder',
    institution: 'IIT BHU Alumni',
    experience: '1 Year of Industry Experience in Software Engineering',
    bio: 'An IIT BHU alumnus with hands-on software engineering industry experience, Anand founded Anvid Academy to bridge real-world technology practices with plain-English classroom mentorship for Varanasi schools, students, and early-career learners.',
    focusAreas: ['Software Engineering', 'Curriculum Design', 'Hands-On AI Labs'],
    photoUrl: '',
    isPlaceholder: false,
  },
  {
    id: 'dipanshu-mishra',
    name: 'Dipanshu Mishra',
    role: 'Co-Founder',
    institution: 'NIT Agartala Alumni',
    experience: 'Strong Experience in AI & Applied Machine Learning Domains',
    bio: 'An NIT Agartala alumnus with strong practical experience across Artificial Intelligence and related domains, Dipanshu leads AI systems instruction, applied workflows, and capstone project mentorship so learners build dependable real-world solutions.',
    focusAreas: ['Artificial Intelligence', 'Applied AI Workflows', 'Capstone Mentorship'],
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
