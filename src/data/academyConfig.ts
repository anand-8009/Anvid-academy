import type { TeamMember } from '../types/academy';

/**
 * Central editable configuration for Anvid Academy.
 * Contact channels, exact street address, map embed, and analytics IDs
 * remain empty or marked as placeholders until finalized by the academy.
 */
export const ACADEMY_CONFIG = {
  name: 'Anvid Academy',
  shortName: 'Anvid Academy',
  tagline: 'Learn AI. Build with AI. Think Beyond AI.',
  city: 'Varanasi',
  state: 'Uttar Pradesh',
  country: 'India',
  locationSummary: 'Varanasi, Uttar Pradesh, India',
  // Editable contact fields: leave empty until verified details are ready to publish publicly.
  addressLine: '',
  addressPlaceholder: 'Varanasi training centre — exact campus visit details shared upon enquiry',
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
    logoEmblem: '/assets/aistudio/Anvid_Academy_Logo_Primary_07f253d1.png',
    heroStudio: '/src/assets/images/hero_academy_studio_1797582631000.jpg',
    schoolClassroom: '/src/assets/images/school_classroom_workshop_1797582652439.jpg',
    offlineLab: '/src/assets/images/offline_courses_lab_1797582634686.jpg',
    projectsShowcase: '/src/assets/images/projects_prototype_showcase_1797582635848.jpg',
    aboutVaranasi: '/src/assets/images/about_academy_varanasi_1797582635199.jpg',
    resourcesHub: '/src/assets/images/resources_learning_hub_1797582634640.jpg',
    courseFoundations: '/src/assets/images/course_foundations.jpg',
    projectCreative: '/src/assets/images/project_creative_campaign.jpg',
  },
} as const;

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
