import type { TeamMember } from '../types/academy';

/**
 * Central editable configuration for Fusion AI Skill Academy.
 * Contact channels, exact street address, map embed, and analytics IDs
 * remain empty or marked as placeholders until finalized by the academy.
 */
export const ACADEMY_CONFIG = {
  name: 'Fusion AI Skill Academy',
  shortName: 'Fusion AI',
  tagline: 'Learn AI. Build with AI. Think Beyond AI.',
  city: 'Varanasi',
  state: 'Uttar Pradesh',
  country: 'India',
  locationSummary: 'Varanasi, Uttar Pradesh, India',
  // Editable contact fields: leave empty until verified details are ready to publish publicly.
  addressLine: '',
  addressPlaceholder: 'Varanasi campus street address (to be updated upon centre finalisation)',
  phoneNumber: '',
  whatsappNumber: '', // Format when configured: '919XXXXXXXXX' (without +)
  publicEmail: '',
  googleMapsEmbedUrl: '',
  googleBusinessProfileUrl: '',
  socialLinks: {
    linkedin: '',
    instagram: '',
    youtube: '',
    x: '',
  },
  seo: {
    googleSearchConsoleVerification: '',
    googleAnalyticsId: '',
  },
  assets: {
    logoEmblem: '/assets/aistudio/Gradient_rounded-diamond_spiral_logo_179edd0c.png',
    heroStudio: '/src/assets/images/hero_academy_studio_1797582631000.jpg',
    schoolClassroom: '/src/assets/images/school_classroom_workshop_1797582652439.jpg',
    offlineLab: '/src/assets/images/offline_courses_lab_1797582634686.jpg',
    projectsShowcase: '/src/assets/images/projects_prototype_showcase_1797582635848.jpg',
    aboutVaranasi: '/src/assets/images/about_academy_varanasi_1797582635199.jpg',
    resourcesHub: '/src/assets/images/resources_learning_hub_1797582634640.jpg',
  },
} as const;

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'founder-lead',
    name: '[Founder Name — Editable Placeholder]',
    role: 'Founder & Lead AI Educator',
    bio: 'Editable biography placeholder: Add background in practical technology education, curriculum design, and mentorship philosophy for Varanasi schools and learners.',
    photoUrl: '',
    isPlaceholder: true,
  },
  {
    id: 'academic-coordinator',
    name: '[Academic Coordinator — Editable Placeholder]',
    role: 'School Partnerships & Curriculum Lead',
    bio: 'Editable biography placeholder: Add details on school outreach, teacher orientation coordination, and classroom workshop facilitation across Classes 8–10.',
    photoUrl: '',
    isPlaceholder: true,
  },
  {
    id: 'mentor-instructor',
    name: '[Practical Lab Mentor — Editable Placeholder]',
    role: 'Hands-On Projects & No-Code Facilitator',
    bio: 'Editable biography placeholder: Add focus areas in prompt design, research workflows, no-code prototyping, and responsible AI practices.',
    photoUrl: '',
    isPlaceholder: true,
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
