/**
 * ============================================================================
 * CENTRAL BRAND SYSTEM — SINGLE SOURCE OF TRUTH
 * ============================================================================
 * Official Anvid Academy Brand Style Guide tokens and visual guidelines.
 * Reference sheet: /assets/aistudio/Anvid_Academy_Brand_Guidelines_e90ed45d.html
 *
 * Update brand identity, logo, colors, typography, or imagery here once,
 * and every page, component, brochure, and interactive section across the
 * website updates automatically.
 *
 * - Colors & fonts are synced to CSS custom properties on app boot via
 *   `applyBrandTheme()` (called in `src/main.tsx`) and mapped to Tailwind
 *   utilities (`bg-brand-primary`, `text-brand-navy`, `text-brand-slate`,
 *   `border-brand-border`, `font-display`, etc.) in `src/index.css`.
 * - Keep `:root` fallback values in `src/index.css` aligned for instant
 *   pre-hydration color matching on initial load.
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

  contact: {
    email: 'anvidacademy@gmail.com',
    social: {
      facebook: 'https://www.facebook.com/profile.php?id=61597952851055',
      instagram: 'https://www.instagram.com/anvidacademy/',
    },
  },

  logo: {
    primary: '/assets/aistudio/Anvid_Academy_Logo_Primary_07f253d1.png',
    alt: 'Anvid Academy Logo',
    /** Clean flat #FFFFFF logo container background per official style guide */
    surfaceBg: '#FFFFFF',
  },

  colors: {
    /** Primary — Warm Vermilion · RGB(224, 90, 43) */
    primary: '#E05A2B',
    /** Hover/pressed shade of Warm Vermilion */
    primaryHover: '#C54B20',
    /** Light Warm Vermilion highlight for text/icons on Deep Obsidian surfaces */
    accentLight: '#F2845C',
    /** Secondary highlight for dark surfaces (kept strictly in Warm Vermilion family) */
    secondary: '#F2845C',
    /** Secondary — Deep Obsidian · RGB(17, 19, 24) */
    navy: '#111318',
    /** Deeper Obsidian shade for dark framing and footer bands */
    navyDeep: '#0B0D11',
    /** Mid Obsidian shade for dark panels and matte dividers */
    navyMid: '#1A1D25',
    /** Elevated Obsidian surface used inside dark interactive cards */
    navyElevated: '#171A21',
    /** Primary body ink — Deep Obsidian */
    ink: '#111318',
    /** Accent / Secondary Text — Muted Slate · RGB(74, 78, 90) */
    slate: '#4A4E5A',
    /** Official warm neutral border for cards, dividers, and logo containers */
    border: '#E2DFD7',
    /** Background — Warm Off-White · RGB(247, 245, 240) */
    surface: '#F7F5F0',
    /** Alternate soft warm section surface */
    surfaceAlt: '#FBF9F5',
    /** Flat 2D logo container background (no drop shadow, 1px #E2DFD7 border) */
    logoBg: '#FFFFFF',
    /** WhatsApp action colors */
    whatsapp: '#25D366',
    whatsappHover: '#20bc5a',
    whatsappDark: '#1F9E4E',
    whatsappDarkHover: '#198240',
  },

  typography: {
    displayFont: 'Montserrat',
    bodyFont: 'Inter',
    monoFont: 'JetBrains Mono',
    displayStack: '"Montserrat", ui-sans-serif, system-ui, sans-serif',
    bodyStack: '"Inter", ui-sans-serif, system-ui, sans-serif',
    monoStack: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
    /** Google Fonts stylesheet URL loaded dynamically when fonts change */
    googleFontsUrl:
      'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Montserrat:wght@600;700;800&display=swap',
  },

  guidelines: {
    documentPath: '/assets/aistudio/Anvid_Academy_Brand_Guidelines_e90ed45d.html',
    palette: [
      { role: 'Primary', name: 'Warm Vermilion', hex: '#E05A2B', rgb: 'RGB(224, 90, 43)' },
      { role: 'Secondary', name: 'Deep Obsidian', hex: '#111318', rgb: 'RGB(17, 19, 24)' },
      { role: 'Background', name: 'Warm Off-White', hex: '#F7F5F0', rgb: 'RGB(247, 245, 240)' },
      { role: 'Accent', name: 'Muted Slate', hex: '#4A4E5A', rgb: 'RGB(74, 78, 90)' },
    ],
    typographySpec: {
      heading: {
        family: 'Montserrat',
        weight: 'Bold (700)',
        usage: 'Use for headlines, poster titles, slide headers, and callouts.',
      },
      body: {
        family: 'Inter',
        weight: 'Regular (400)',
        usage: 'Use for body copy, labels, and digital interfaces.',
      },
    },
    visualDos: [
      'Feature the signature split-stroke Anvid Academy monogram and geometric upward-arrow motif as clean, flat graphic accents.',
      'Keep photography bright, grounded, and human-centered with natural daylight, tidy workspaces, laptops, and youth actively building with AI tools.',
      'Place the flat 2D Anvid Academy logo cleanly in a top or bottom corner with generous negative space, never as a 3D object inside a scene.',
      'Use bold geometric typographic hierarchy, crisp grids, and matte color panels with ample breathing room.',
    ],
    visualDonts: [
      'Never use glowing neon brains, futuristic blue holograms, generic robot clichés, or glossy 3D gradients.',
      'Never redraw, distort, add drop shadows to, or recolor the Anvid Academy logo.',
      'Avoid cluttered layouts or artificial stock visuals disconnected from real hands-on learning.',
    ],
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
    '--brand-accent-light': colors.accentLight,
    '--brand-secondary': colors.secondary,
    '--brand-navy': colors.navy,
    '--brand-navy-deep': colors.navyDeep,
    '--brand-navy-mid': colors.navyMid,
    '--brand-navy-elevated': colors.navyElevated,
    '--brand-ink': colors.ink,
    '--brand-slate': colors.slate,
    '--brand-border': colors.border,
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
