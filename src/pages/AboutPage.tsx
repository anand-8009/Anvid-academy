import { Link } from 'react-router-dom';
import {
  ArrowRight,
  GraduationCap,
  Briefcase,
  Target,
  Compass,
  Laptop,
  MessageCircle,
  Eye,
  Rocket,
  ShieldCheck,
  PhoneCall,
} from 'lucide-react';
import { ACADEMY_CONFIG, TEAM_MEMBERS } from '../data/academyConfig';
import { SeoHead } from '../components/seo/SeoHead';
import { ResilientImage } from '../components/ui/ResilientImage';
import { useEnquiryDrawer } from '../context/EnquiryDrawerContext';

const WHY_JOIN_REASONS = [
  {
    number: '01.',
    title: 'Classes Directly by IITian & NITian',
    description:
      'Every workshop and studio cohort is guided by Anand Gupta (IIT BHU Alumni) and Dipanshu Mishra (NIT Agartala Alumni), uniting real software engineering experience with strong AI domain expertise.',
  },
  {
    number: '02.',
    title: 'In-Person Mentorship in Varanasi',
    description:
      'Small face-to-face batches where mentors review your prompts, projects, and questions live—no impersonal pre-recorded videos or crowded online webinars.',
  },
  {
    number: '03.',
    title: 'Plain English, Zero Coding Required',
    description:
      'Whether you are a Class 8–12 student, an arts, commerce, or science graduate, or a working professional, concepts are taught step by step without intimidating jargon.',
  },
  {
    number: '04.',
    title: 'Real Projects & Responsible AI Habits',
    description:
      'Instead of passive copy-pasting, learners build verified study assistants, no-code web prototypes, and practical workflows—backed by fact-checking and privacy discipline.',
  },
];

const PRINCIPLES = [
  {
    icon: Laptop,
    title: 'Learn by doing',
    desc: 'Hands-on exercises on real laptops from day one.',
    tileClass: 'bg-brand-primary text-white',
  },
  {
    icon: MessageCircle,
    title: 'Plain English',
    desc: 'Zero intimidating jargon for non-technical learners.',
    tileClass: 'bg-brand-navy text-white',
  },
  {
    icon: Eye,
    title: 'Live demos',
    desc: 'We test prompts openly—including where AI fails.',
    tileClass: 'bg-brand-primary text-white',
  },
  {
    icon: Rocket,
    title: 'Projects over hype',
    desc: 'Build tangible tools, sites, and study guides.',
    tileClass: 'bg-brand-navy text-white',
  },
  {
    icon: ShieldCheck,
    title: 'Responsible AI',
    desc: 'Privacy, bias checks, and deepfake awareness.',
    tileClass: 'bg-brand-primary text-white',
  },
];

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function AboutPage() {
  const { openDrawer } = useEnquiryDrawer();

  return (
    <>
      <SeoHead
        title="About Us – Founded by IIT BHU & NIT Agartala Alumni in Varanasi"
        description={`Meet Founder Anand Gupta (IIT BHU Alumni) and Co-Founder Dipanshu Mishra (NIT Agartala Alumni). Learn why ${ACADEMY_CONFIG.name} started in ${ACADEMY_CONFIG.city}, our mission, and why learners and schools join us.`}
        path="/about"
      />

      {/* 1. Editorial Hero */}
      <section className="relative overflow-hidden bg-hero-brand-gradient text-white">
        <div className="absolute inset-0 bg-grid-dark opacity-45 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs sm:text-sm font-semibold text-brand-accent-light tracking-wide">
                About {ACADEMY_CONFIG.name} · {ACADEMY_CONFIG.city} · Classes by IITian &amp; NITian
              </p>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-balance">
                Practical AI education, led by IIT &amp; NIT alumni.
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                Founded in Varanasi by an IIT BHU alumnus and an NIT Agartala alumnus to replace
                intimidating coding bootcamps and shallow social-media hype with real, hands-on
                mentorship.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => openDrawer({ sourcePage: '/about (Hero CTA)' })}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-brand-primary rounded-xl hover:bg-brand-primary-hover transition-colors whitespace-nowrap cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4" aria-hidden="true" />
                  <span>Book a Free Demo Session</span>
                </button>
                <Link
                  to="/courses"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl transition-colors whitespace-nowrap"
                >
                  <span>Explore Courses</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-white/15 bg-brand-navy-elevated aspect-[16/10]">
                <ResilientImage
                  src={ACADEMY_CONFIG.assets.aboutVaranasi}
                  alt="Modern educational campus architecture in Varanasi combining warm sandstone and glass"
                  fallbackTitle={`${ACADEMY_CONFIG.name}, ${ACADEMY_CONFIG.city}`}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Meet the Founders — IIT BHU & NIT Agartala Story */}
      <section className="py-16 lg:py-20 bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-sm font-semibold text-brand-primary">
                Founder &amp; Co-Founder Story
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight text-balance">
                Built by an IITian &amp; NITian committed to teaching AI the right way.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-brand-slate leading-relaxed">
                {ACADEMY_CONFIG.name} started from a shared conviction between two engineering
                alumni: students and professionals in Varanasi deserve the same clarity, academic
                rigour, and hands-on mentorship found at India&rsquo;s premier institutes—delivered
                in plain English right in their own city.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {TEAM_MEMBERS.map((member, idx) => {
              const isFounder = idx === 0;
              return (
                <article
                  key={member.id}
                  className="bg-brand-surface-alt border border-brand-border rounded-3xl p-7 sm:p-8 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-16 h-16 rounded-2xl flex items-center justify-center font-display text-xl font-extrabold shrink-0 ${
                            isFounder
                              ? 'bg-brand-primary text-white'
                              : 'bg-brand-navy text-white'
                          }`}
                          aria-hidden="true"
                        >
                          {getInitials(member.name)}
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-brand-primary">
                            {member.role}
                            {member.institution ? ` · ${member.institution}` : ''}
                          </p>
                          <h3 className="text-2xl font-extrabold text-brand-navy tracking-tight mt-0.5">
                            {member.name}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-brand-border">
                      {member.institution && (
                        <div className="flex items-start gap-2.5">
                          <GraduationCap
                            className="w-4 h-4 text-brand-primary shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <div>
                            <p className="text-xs text-brand-slate">Alma Mater</p>
                            <p className="text-sm font-bold text-brand-navy">{member.institution}</p>
                          </div>
                        </div>
                      )}
                      {member.experience && (
                        <div className="flex items-start gap-2.5">
                          <Briefcase
                            className="w-4 h-4 text-brand-primary shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <div>
                            <p className="text-xs text-brand-slate">Domain Background</p>
                            <p className="text-sm font-bold text-brand-navy">{member.experience}</p>
                          </div>
                        </div>
                      )}
                    </div>

                    <p className="text-sm sm:text-base text-brand-slate leading-relaxed">
                      {member.bio}
                    </p>
                  </div>

                  {member.focusAreas && member.focusAreas.length > 0 && (
                    <div className="pt-4 border-t border-brand-border">
                      <p className="text-xs text-brand-slate">
                        <span className="font-semibold text-brand-navy">Focus Areas: </span>
                        {member.focusAreas.join(' · ')}
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Why We Opened This Academy & Our Mission */}
      <section className="py-16 lg:py-20 bg-brand-surface bg-dot-light border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Why We Opened */}
          <div className="lg:col-span-7 bg-white border border-brand-border rounded-3xl p-8 sm:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-primary/10 text-brand-primary flex items-center justify-center">
                <Compass className="w-6 h-6" aria-hidden="true" />
              </div>
              <p className="text-sm font-semibold text-brand-primary">
                Why We Opened {ACADEMY_CONFIG.name}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight text-balance">
                Closing the gap between AI buzzwords and real-world capability.
              </h2>
              <p className="text-sm sm:text-base text-brand-slate leading-relaxed">
                Working directly in software engineering and applied AI, Anand and Dipanshu noticed
                the same pattern everywhere: school students, college graduates, and professionals
                already have powerful AI tools on their phones—yet almost nobody teaches them how
                to think critically with AI, verify facts, protect privacy, or build dependable
                projects.
              </p>
              <p className="text-sm sm:text-base text-brand-slate leading-relaxed">
                Most available options fall into two extremes: intimidating, code-heavy programs
                built only for computer science engineers, or flashy short-form videos selling
                copy-paste tricks. We opened {ACADEMY_CONFIG.name} in {ACADEMY_CONFIG.city} to
                create the missing middle—an honest, in-person classroom where anyone can learn
                structured AI skills directly from IIT and NIT mentors.
              </p>
            </div>

            <div className="pt-5 border-t border-brand-border flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-brand-navy">
              <span>Founded in Varanasi</span>
              <span aria-hidden="true" className="text-brand-slate">·</span>
              <span>IIT BHU &amp; NIT Agartala Mentors</span>
              <span aria-hidden="true" className="text-brand-slate">·</span>
              <span>Built for Schools &amp; Individuals</span>
            </div>
          </div>

          {/* Our Mission */}
          <div className="lg:col-span-5 bg-brand-navy text-white border border-white/10 rounded-3xl p-8 sm:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-primary text-white flex items-center justify-center">
                <Target className="w-6 h-6" aria-hidden="true" />
              </div>
              <p className="text-sm font-semibold text-brand-accent-light">Our Mission</p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight text-balance">
                Turn curious learners into confident, responsible creators.
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Our mission is to make high-quality, practical AI literacy accessible across
                Varanasi—helping school students study smarter without losing originality, and
                equipping college learners and professionals to build real workflows and prototypes
                with clarity and confidence.
              </p>
            </div>

            <div className="pt-6 border-t border-white/15 space-y-2">
              <p className="text-xs font-semibold text-brand-accent-light">Our Guiding Motto</p>
              <p className="font-display text-lg font-extrabold text-white tracking-tight">
                {ACADEMY_CONFIG.tagline}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Why You Should Join Us */}
      <section className="py-16 lg:py-20 bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-2">
            <p className="text-sm font-semibold text-brand-primary">Why Join {ACADEMY_CONFIG.name}</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight text-balance">
              Four clear reasons students, parents, and schools choose our classrooms.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {WHY_JOIN_REASONS.map((reason) => (
              <div
                key={reason.number}
                className="bg-brand-surface-alt border border-brand-border rounded-2xl p-7 space-y-3"
              >
                <p className="font-mono text-sm font-bold text-brand-primary tabular-nums">
                  {reason.number}
                </p>
                <h3 className="text-xl font-bold text-brand-navy tracking-tight">{reason.title}</h3>
                <p className="text-sm sm:text-base text-brand-slate leading-relaxed">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Teaching Philosophy Icon Grid */}
      <section className="py-16 bg-brand-surface border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <p className="text-sm font-semibold text-brand-primary">Teaching Philosophy</p>
            <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight">
              Five principles behind every lab
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {PRINCIPLES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white border border-brand-border rounded-2xl p-6 text-center flex flex-col items-center gap-3 hover:-translate-y-0.5 transition-transform duration-200"
                >
                  <div
                    className={`w-12 h-12 rounded-2xl ${item.tileClass} flex items-center justify-center`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm font-bold text-brand-navy">{item.title}</h3>
                  <p className="text-xs text-brand-slate leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Dual Audience CTA */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="text-2xl font-extrabold text-brand-navy">
              Ready to learn with our IIT &amp; NIT mentors?
            </h2>
            <p className="text-sm text-brand-slate">
              Pick the pathway built for your school or personal learning goals in Varanasi.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/schools"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-brand-navy rounded-xl hover:bg-brand-ink transition-colors whitespace-nowrap"
            >
              <span>For Schools</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-brand-primary rounded-xl hover:bg-brand-primary-hover transition-colors whitespace-nowrap"
            >
              <span>For Individuals</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
