/**
 * ============================================================================
 * CENTRAL BRAND SYSTEM — SINGLE SOURCE OF TRUTH
 * ============================================================================
 * Update brand identity, logo, colors, typography, or imagery here once,
 * and every page, component, brochure, and interactive section across the
 * website updates automatically.
 *
 * - Colors & fonts are synced to CSS custom properties on app boot via
 *   `applyBrandTheme()` (called in `src/main.tsx`) and mapped to Tailwind
 *   utilities (`bg-brand-primary`, `text-brand-navy`, `font-display`, etc.)
 *   in `src/index.css`.
 * - Keep `:root` fallback values in `src/index.css` aligned if you want
 *   instant pre-hydration color matching on initial load.
 */
export const BRAND = {
  identity: {
    name: 'Anvid Academy',
    shortName: 'Anvid Academy',
    initials: 'AA',
    tagline: 'Learn AI. Build with AI. Think Beyond AI.',
    city: 'Varanasi',
    state: 'Uttar Pradesh',
    country: 'India',
    locationSummary: 'Varanasi, Uttar Pradesh, India',
  },

  logo: {
    primary: '/assets/aistudio/Anvid_Academy_Logo_Primary_07f253d1.png',
    alt: 'Anvid Academy Logo',
    /** Background canvas behind the square logo mark (matches the logo backdrop) */
    surfaceBg: '#F7F6F2',
  },

  colors: {
    /** Primary brand accent — primary buttons, links, active states, highlights */
    primary: '#356BFF',
    /** Hover/pressed shade of primary accent */
    primaryHover: '#2755D8',
    /** Secondary highlight accent */
    secondary: '#8B5CF6',
    /** Primary dark brand tone — headings, dark sections, secondary dark buttons */
    navy: '#0B1020',
    /** Deepest dark gradient start for hero banners and CTA panels */
    navyDeep: '#060A17',
    /** Mid dark gradient end for hero banners and featured dark cards */
    navyMid: '#131E40',
    /** Elevated surface tone used inside dark cards (e.g., prompt demo output) */
    navyElevated: '#131C38',
    /** Default readable body text color */
    ink: '#182033',
    /** Primary soft page canvas tint */
    surface: '#F6F8FC',
    /** Alternate light section / card surface */
    surfaceAlt: '#F8FAFC',
    /** Square logo container background */
    logoBg: '#F7F6F2',
    /** WhatsApp action colors */
    whatsapp: '#25D366',
    whatsappHover: '#20bc5a',
    whatsappDark: '#1F9E4E',
    whatsappDarkHover: '#198240',
  },

  typography: {
    displayFont: 'Plus Jakarta Sans',
    bodyFont: 'DM Sans',
    monoFont: 'JetBrains Mono',
    displayStack: '"Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif',
    bodyStack: '"DM Sans", ui-sans-serif, system-ui, sans-serif',
    monoStack: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
    /** Google Fonts stylesheet URL loaded dynamically when fonts change */
    googleFontsUrl:
      'https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap',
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

/**
 * Applies `BRAND.colors` and `BRAND.typography` to document CSS custom
 * properties and ensures the configured Google Fonts stylesheet is loaded.
 * Called once in `src/main.tsx` before React mounts.
 */
export function applyBrandTheme(): void {
  if (typeof document === 'undefined') return;

  const root = document.documentElement;
  const { colors, typography } = BRAND;

  const cssVars: Record<string, string> = {
    '--brand-primary': colors.primary,
    '--brand-primary-hover': colors.primaryHover,
    '--brand-secondary': colors.secondary,
    '--brand-navy': colors.navy,
    '--brand-navy-deep': colors.navyDeep,
    '--brand-navy-mid': colors.navyMid,
    '--brand-navy-elevated': colors.navyElevated,
    '--brand-ink': colors.ink,
    '--brand-surface': colors.surface,
    '--brand-surface-alt': colors.surfaceAlt,
    '--brand-logo-bg': colors.logoBg,
    '--brand-whatsapp': colors.whatsapp,
    '--brand-whatsapp-hover': colors.whatsappHover,
    '--brand-whatsapp-dark': colors.whatsappDark,
    '--brand-whatsapp-dark-hover': colors.whatsappDarkHover,
    '--brand-font-display': typography.displayStack,
    '--brand-font-sans': typography.bodyStack,
    '--brand-font-mono': typography.monoStack,
  };

  for (const [token, value] of Object.entries(cssVars)) {
    root.style.setProperty(token, value);
  }

  if (typography.googleFontsUrl) {
    const existing = document.getElementById('brand-google-fonts') as HTMLLinkElement | null;
    if (existing) {
      if (existing.href !== typography.googleFontsUrl) {
        existing.href = typography.googleFontsUrl;
      }
    } else {
      const link = document.createElement('link');
      link.id = 'brand-google-fonts';
      link.rel = 'stylesheet';
      link.href = typography.googleFontsUrl;
      document.head.appendChild(link);
    }
  }
}

/** Formats a kebab-case file/slug prefix from the configured brand name. */
export function getBrandSlug(): string {
  return BRAND.identity.name
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
