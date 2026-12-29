import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  FileDown,
  PhoneCall,
  GraduationCap,
  Users,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Laptop,
  Rocket,
  Eye,
  Compass,
  PlayCircle,
} from 'lucide-react';
import { ACADEMY_CONFIG, TEAM_MEMBERS } from '../data/academyConfig';
import { FAQS_DATA } from '../data/faqsData';
import { SeoHead } from '../components/seo/SeoHead';
import { ResilientImage } from '../components/ui/ResilientImage';
import { FaqAccordion } from '../components/ui/FaqAccordion';
import { PromptComparisonDemo } from '../components/sections/PromptComparisonDemo';
import { TrackSelector } from '../components/sections/TrackSelector';
import { CopyingVsThinkingStrip } from '../components/sections/CopyingVsThinkingStrip';
import { ProjectIdeaGenerator } from '../components/sections/ProjectIdeaGenerator';
import { AiReadinessQuiz } from '../components/sections/AiReadinessQuiz';
import { DemoSessionStrip } from '../components/sections/DemoSessionStrip';
import { CareerImpactSection } from '../components/sections/CareerImpactSection';
import { StudentFeedbackCarousel } from '../components/sections/StudentFeedbackCarousel';
import { useEnquiryDrawer } from '../context/EnquiryDrawerContext';

const CORE_PILLARS = [
  {
    icon: Lightbulb,
    title: 'Learn by Doing',
    desc: 'Hands-on laptop labs, not passive videos.',
    tileClass: 'bg-brand-primary text-white',
  },
  {
    icon: GraduationCap,
    title: 'Zero Jargon',
    desc: 'Plain-English lessons for every stream.',
    tileClass: 'bg-brand-navy text-white',
  },
  {
    icon: Sparkles,
    title: 'Real Projects',
    desc: 'Ship study tools, sites & workflows.',
    tileClass: 'bg-brand-primary text-white',
  },
  {
    icon: ShieldCheck,
    title: 'Responsible AI',
    desc: 'Privacy, fact-checking & safe habits.',
    tileClass: 'bg-brand-navy text-white',
  },
];

const SHOWCASE_TILES = [
  {
    title: 'Live AI Labs',
    tag: 'Varanasi Studio',
    image: ACADEMY_CONFIG.assets.courseFoundations,
    alt: `Students collaborating over laptops in the bright ${ACADEMY_CONFIG.name} studio`,
    to: '/courses',
    span: 'md:col-span-2 md:row-span-2',
    aspect: 'aspect-[4/3] md:aspect-auto md:h-full',
  },
  {
    title: 'School Workshops',
    tag: 'Classes 8–10+',
    image: ACADEMY_CONFIG.assets.schoolClassroom,
    alt: 'School classroom workshop guided by a mentor',
    to: '/schools',
    span: '',
    aspect: 'aspect-[16/10]',
  },
  {
    title: 'Creative Campaigns',
    tag: 'Design & Media',
    image: ACADEMY_CONFIG.assets.projectCreative,
    alt: 'Minimalist geometric poster mockups and color swatches',
    to: '/projects',
    span: '',
    aspect: 'aspect-[16/10]',
  },
  {
    title: 'Web Prototypes',
    tag: 'No-Code Builds',
    image: ACADEMY_CONFIG.assets.projectsShowcase,
    alt: 'Student desk displaying web prototypes and wireframe sketches',
    to: '/projects',
    span: 'md:col-span-2',
    aspect: 'aspect-[16/8]',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    icon: Compass,
    title: 'Grasp',
    detail: 'Live demos with everyday examples.',
    tileClass: 'bg-brand-primary text-white',
  },
  {
    step: '02',
    icon: Laptop,
    title: 'Practice',
    detail: 'Side-by-side mentor lab coaching.',
    tileClass: 'bg-brand-navy-elevated border border-white/15 text-brand-accent-light',
  },
  {
    step: '03',
    icon: Rocket,
    title: 'Build',
    detail: 'Ship a working guide or web app.',
    tileClass: 'bg-brand-primary text-white',
  },
  {
    step: '04',
    icon: Eye,
    title: 'Verify',
    detail: 'Fact-check accuracy & safety.',
    tileClass: 'bg-brand-navy-elevated border border-white/15 text-brand-accent-light',
  },
];

export function HomePage() {
  const { openDrawer } = useEnquiryDrawer();
  const homeFaqs = FAQS_DATA.slice(0, 4);

  return (
    <>
      <SeoHead
        title={`${ACADEMY_CONFIG.name} – Practical AI Education in ${ACADEMY_CONFIG.city}`}
        description="Learn AI. Build with AI. Think Beyond AI. Practical AI education in Varanasi for schools, college students, and professionals."
        path="/"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: ACADEMY_CONFIG.name,
          description: 'Practical AI education and institutional AI training in Varanasi, India.',
        }}
      />

      {/* 1. Visual-First Hero Section */}
      <section className="relative overflow-hidden bg-hero-brand-gradient text-white py-14 lg:py-20">
        <div className="absolute inset-0 bg-grid-dark opacity-50 pointer-events-none" />
        <div
          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-brand-navy-deep/55 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs sm:text-sm font-semibold text-brand-accent-light tracking-wide">
                In-Person AI Academy · Varanasi · Classes by IITians &amp; NITians
              </p>

              <h1 className="text-4xl sm:text-6xl lg:text-[4.25rem] font-extrabold tracking-tight leading-[1.04] text-balance">
                Learn AI.{' '}
                <span className="text-brand-primary">
                  Build with AI.
                </span>{' '}
                Think Beyond AI.
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-lg leading-relaxed">
                The future of study and work is moving toward AI rapidly. Master practical AI tools
                and real-world workflows with{' '}
                <strong className="text-white font-semibold">IITians &amp; NITians</strong>
                —so you stay relevant, work smarter, and build real career momentum.
              </p>

              <div className="flex flex-wrap gap-3.5 pt-1">
                <Link
                  to="/schools"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-brand-primary rounded-xl hover:bg-brand-primary-hover transition-colors duration-200 whitespace-nowrap"
                >
                  <Users className="w-4 h-4" aria-hidden="true" />
                  <span>For Schools</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/courses"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <PlayCircle className="w-4 h-4 text-brand-accent-light" aria-hidden="true" />
                  <span>AI Courses</span>
                </Link>
                <button
                  type="button"
                  onClick={() => openDrawer({ sourcePage: '/ (Hero Callback)' })}
                  className="inline-flex items-center gap-2 px-4 py-3.5 text-sm font-medium text-brand-accent-light hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  <PhoneCall className="w-4 h-4" aria-hidden="true" />
                  <span>Request Callback</span>
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5 border-t border-white/10">
                <div className="rounded-xl bg-brand-primary/15 border border-brand-primary/40 px-3.5 py-3">
                  <p className="font-display font-extrabold text-white text-base sm:text-lg leading-none">
                    IIT &amp; NIT
                  </p>
                  <p className="text-[11px] sm:text-xs text-brand-accent-light font-medium mt-1">
                    Alumni Mentors
                  </p>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-3">
                  <p className="font-display font-extrabold text-white text-base sm:text-lg leading-none tabular-nums">
                    8–10+
                  </p>
                  <p className="text-[11px] sm:text-xs text-slate-300 mt-1">School Grades</p>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-3">
                  <p className="font-display font-extrabold text-white text-base sm:text-lg leading-none tabular-nums">
                    3 Tracks
                  </p>
                  <p className="text-[11px] sm:text-xs text-slate-300 mt-1">Offline Studio</p>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-3">
                  <p className="font-display font-extrabold text-white text-base sm:text-lg leading-none tabular-nums">
                    100%
                  </p>
                  <p className="text-[11px] sm:text-xs text-slate-300 mt-1">Hands-On Labs</p>
                </div>
              </div>
            </div>

            {/* Layered Visual Collage Right Column */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-xl lg:max-w-none">
                <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-brand-navy-elevated">
                  <ResilientImage
                    src={ACADEMY_CONFIG.assets.heroStudio}
                    alt="Students collaborating in Varanasi AI learning studio"
                    fallbackTitle={`${ACADEMY_CONFIG.name} Studio`}
                    className="w-full h-full object-cover aspect-[4/3]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/70 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Floating IITians & NITians Credential Callout */}
                <div className="hidden sm:flex items-center gap-3 absolute -top-5 -left-5 bg-brand-navy border border-brand-primary/40 rounded-2xl px-4 py-3 animate-float-slow">
                  <div className="w-9 h-9 rounded-xl bg-brand-primary flex items-center justify-center text-white shrink-0">
                    <GraduationCap className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white leading-tight">
                      Classes by IITians &amp; NITians
                    </p>
                    <p className="text-[11px] text-brand-accent-light">
                      In-Person AI Mentorship
                    </p>
                  </div>
                </div>

                {/* Floating Mini Photo Card */}
                <div className="hidden sm:block absolute -bottom-6 -right-4 w-48 rounded-2xl overflow-hidden border-2 border-white/25 shadow-2xl bg-slate-900 animate-float-slow-delay">
                  <div className="relative aspect-[16/10]">
                    <ResilientImage
                      src={ACADEMY_CONFIG.assets.projectsShowcase}
                      alt="Student web prototype preview"
                      fallbackTitle="Live Builds"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/85 via-transparent to-transparent flex items-end p-2.5">
                      <span className="text-[11px] font-semibold text-white">
                        Live Mentor Lab
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Classes by IITians & NITians — Founders Credibility Strip */}
      <section className="py-12 lg:py-14 bg-brand-surface border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-sm font-semibold text-brand-primary">
                Classes by IITians &amp; NITians
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight text-balance">
                Learn directly from IITians &amp; NITians—right here in Varanasi.
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary hover:text-brand-primary-hover whitespace-nowrap shrink-0"
            >
              <span>Read Our Story &amp; Mission</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TEAM_MEMBERS.map((member, idx) => (
              <div
                key={member.id}
                className="bg-white border border-brand-border rounded-2xl p-6 flex flex-col sm:flex-row items-start gap-5"
              >
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center font-display text-lg font-extrabold shrink-0 ${
                    idx === 0 ? 'bg-brand-primary text-white' : 'bg-brand-navy text-white'
                  }`}
                  aria-hidden="true"
                >
                  {member.name
                    .split(' ')
                    .slice(0, 2)
                    .map((n) => n[0])
                    .join('')}
                </div>
                <div className="space-y-1.5 min-w-0">
                  <p className="text-xs font-semibold text-brand-primary">
                    {member.role}
                    {member.institution ? ` · ${member.institution}` : ''}
                  </p>
                  <h3 className="text-lg font-extrabold text-brand-navy leading-tight">
                    {member.name}
                  </h3>
                  {member.experience && (
                    <p className="text-xs font-semibold text-brand-ink">{member.experience}</p>
                  )}
                  <p className="text-sm text-brand-slate leading-relaxed pt-1">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Why Join & Career Transformation — Outcome-First AI Tool Application */}
      <CareerImpactSection />

      {/* 4. Student & Parent Feedback Carousel */}
      <StudentFeedbackCarousel />

      {/* 5. Visual Bento Gallery — Inside Anvid Academy */}
      <section className="py-14 lg:py-18 bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-brand-primary mb-1.5">
                See It in Action
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
                Real rooms. Real mentors. Real builds.
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary hover:text-brand-primary-hover whitespace-nowrap"
            >
              <span>Explore Project Gallery</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:grid-rows-[200px_200px]">
            {SHOWCASE_TILES.map((tile) => (
              <Link
                key={tile.title}
                to={tile.to}
                className={`group relative rounded-2xl overflow-hidden border border-brand-border bg-slate-900 shadow-sm hover:shadow-xl transition-all duration-300 ${tile.span} ${tile.aspect}`}
              >
                <ResilientImage
                  src={tile.image}
                  alt={tile.alt}
                  fallbackTitle={tile.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/85 via-brand-navy/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 flex items-end justify-between gap-3">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-sm text-[11px] font-semibold text-white mb-1.5">
                      {tile.tag}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-white leading-tight">
                      {tile.title}
                    </h3>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-white/95 text-brand-navy flex items-center justify-center shrink-0 group-hover:bg-brand-primary group-hover:text-white transition-colors">
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Compact 2-Step "Which Track Fits Me?" Selector (Parents, Schools, Students, Professionals) */}
      <TrackSelector />

      {/* 7. Visual Pillars Strip */}
      <section className="py-12 bg-brand-surface bg-dot-light border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CORE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-white border border-brand-border rounded-2xl p-5 flex items-center gap-4 shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-all"
                >
                  <div
                    className={`w-12 h-12 rounded-xl ${pillar.tileClass} flex items-center justify-center shrink-0`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-brand-navy">{pillar.title}</h3>
                    <p className="text-xs text-brand-slate mt-0.5 leading-snug">{pillar.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Dedicated Pathways — Image-Driven Cards */}
      <section className="py-16 lg:py-20 bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold tracking-wider uppercase text-brand-primary mb-2">
              Two Clear Paths
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight text-balance">
              Built for schools and individual learners.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* School Card */}
            <div className="group bg-brand-surface-alt border border-brand-border rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="relative aspect-[16/9] overflow-hidden bg-slate-900">
                  <ResilientImage
                    src={ACADEMY_CONFIG.assets.schoolClassroom}
                    alt="School students and educator in classroom"
                    fallbackTitle="School Partnership Programme"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/75 via-brand-navy/15 to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 text-brand-navy text-xs font-bold shadow-sm">
                    Classes 8–10+
                  </span>
                  <h3 className="absolute bottom-4 left-5 right-5 text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    School Partnerships
                  </h3>
                </div>

                <div className="p-6 sm:p-7">
                  <div className="flex flex-wrap gap-2 mb-5">
                    {['4-Stage Journey', '12-Week Option', 'Teacher Briefings', 'Parent Safety'].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-brand-border text-xs font-semibold text-slate-700"
                        >
                          <Check className="w-3.5 h-3.5 text-brand-primary" aria-hidden="true" />
                          {tag}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-7 flex flex-col sm:flex-row items-center gap-3">
                <Link
                  to="/schools"
                  className="inline-flex items-center justify-center gap-2 w-full sm:flex-1 py-3.5 px-5 text-sm font-semibold text-white bg-brand-navy rounded-xl hover:bg-slate-800 transition-colors"
                >
                  <span>Explore Schools</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/brochure/school-overview"
                  className="inline-flex items-center justify-center gap-1.5 w-full sm:w-auto py-3.5 px-4 text-xs font-semibold text-slate-700 bg-white border border-brand-border rounded-xl hover:border-brand-primary hover:text-brand-primary transition-colors whitespace-nowrap"
                >
                  <FileDown className="w-4 h-4" aria-hidden="true" />
                  <span>PDF Overview</span>
                </Link>
              </div>
            </div>

            {/* Individual Courses Card */}
            <div className="group bg-brand-surface-alt border border-brand-border rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="relative aspect-[16/9] overflow-hidden bg-slate-900">
                  <ResilientImage
                    src={ACADEMY_CONFIG.assets.offlineLab}
                    alt="Learners in offline Varanasi seminar room"
                    fallbackTitle="Offline AI Skills Training"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/75 via-brand-navy/15 to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-brand-primary text-white text-xs font-bold shadow-sm">
                    In-Person · Varanasi
                  </span>
                  <h3 className="absolute bottom-4 left-5 right-5 text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    Offline AI Courses
                  </h3>
                </div>

                <div className="p-6 sm:p-7">
                  <div className="flex flex-wrap gap-2 mb-5">
                    {['Beginner → Advanced', 'Prompt Labs', 'No-Code Apps', 'Mentor Reviews'].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-brand-border text-xs font-semibold text-slate-700"
                        >
                          <Check className="w-3.5 h-3.5 text-brand-primary" aria-hidden="true" />
                          {tag}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-7 flex flex-col sm:flex-row items-center gap-3">
                <Link
                  to="/courses"
                  className="inline-flex items-center justify-center gap-2 w-full sm:flex-1 py-3.5 px-5 text-sm font-semibold text-white bg-brand-primary rounded-xl hover:bg-brand-primary-hover transition-colors"
                >
                  <span>Explore Courses</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/brochure/course-syllabus"
                  className="inline-flex items-center justify-center gap-1.5 w-full sm:w-auto py-3.5 px-4 text-xs font-semibold text-slate-700 bg-white border border-brand-border rounded-xl hover:border-brand-primary hover:text-brand-primary transition-colors whitespace-nowrap"
                >
                  <FileDown className="w-4 h-4" aria-hidden="true" />
                  <span>PDF Syllabus</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Free Demo Lab & School Leadership Briefing Conversion Strip */}
      <DemoSessionStrip sourcePage="/ (Home Demo Strip)" />

      {/* 7. Visual 4-Step Lab Process Timeline */}
      <section className="relative overflow-hidden py-16 lg:py-20 bg-brand-navy text-white">
        <div className="absolute inset-0 bg-grid-dark opacity-50 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="text-xs font-semibold tracking-wider uppercase text-brand-accent-light mb-2">
              How Sessions Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              From curiosity to working prototype.
            </h2>
          </div>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div
              className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-px bg-white/15 pointer-events-none"
              aria-hidden="true"
            />
            {PROCESS_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.step}
                  className="relative bg-brand-navy-elevated border border-white/10 rounded-2xl p-6 hover:border-brand-primary/60 transition-colors overflow-hidden"
                >
                  <span
                    className="absolute -top-3 right-3 font-display text-6xl font-extrabold text-white/[0.04] select-none pointer-events-none"
                    aria-hidden="true"
                  >
                    {step.step}
                  </span>
                  <div
                    className={`w-12 h-12 rounded-2xl ${step.tileClass} flex items-center justify-center mb-5 relative z-10`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <p className="font-mono text-xs text-brand-accent-light mb-1">Step {step.step}</p>
                  <h3 className="text-xl font-bold text-white mb-1">{step.title}</h3>
                  <p className="text-sm text-slate-300">{step.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Interactive Weak vs. Structured Prompt Demo */}
      <PromptComparisonDemo />

      {/* 9. Visual Copying vs. Thinking With AI Trust Strip */}
      <CopyingVsThinkingStrip />

      {/* 10. 60-Second AI Readiness Self-Check */}
      <AiReadinessQuiz />

      {/* 11. Interactive Project Idea Generator */}
      <ProjectIdeaGenerator />

      {/* 10. FAQ Section */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-10">
            <p className="text-xs font-semibold tracking-wider uppercase text-brand-primary mb-2">
              Got Questions?
            </p>
            <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight">
              Quick answers
            </h2>
          </div>

          <FaqAccordion items={homeFaqs} />

          <div className="mt-8 text-center">
            <Link
              to="/faqs"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-primary hover:text-brand-primary-hover"
            >
              <span>View All FAQs</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 11. Atmospheric Photo-Backed Final CTA */}
      <section className="relative overflow-hidden py-20 lg:py-24 bg-brand-navy-deep text-white">
        <div className="absolute inset-0 opacity-25 pointer-events-none">
          <ResilientImage
            src={ACADEMY_CONFIG.assets.aboutVaranasi}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-brand-navy/90 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5 relative z-10">
          <p className="text-xs sm:text-sm font-semibold text-brand-accent-light tracking-wide">
            In-Person AI Studio · Varanasi · Classes by IITians &amp; NITians
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-balance">
            Ready to make practical AI your lifelong advantage?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Move beyond passive browsing. Join an in-person batch in Varanasi to master AI tools,
            ship real projects, and stay ahead in your studies and career.
          </p>
          <div className="flex flex-wrap justify-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={() => openDrawer({ sourcePage: '/ (Final CTA)' })}
              className="inline-flex items-center gap-2 px-7 py-4 text-sm font-semibold text-white bg-brand-primary rounded-xl hover:bg-brand-primary-hover transition-colors cursor-pointer whitespace-nowrap"
            >
              <PhoneCall className="w-4 h-4" aria-hidden="true" />
              <span>Request a Callback</span>
            </button>
            <Link
              to="/schools#enquiry"
              className="px-6 py-4 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl transition-colors whitespace-nowrap"
            >
              School Partnership
            </Link>
            <Link
              to="/courses"
              className="px-6 py-4 text-sm font-semibold text-brand-navy bg-white rounded-xl hover:bg-slate-100 transition-colors whitespace-nowrap"
            >
              Explore Courses
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
