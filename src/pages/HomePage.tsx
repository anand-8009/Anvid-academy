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
} from 'lucide-react';
import { ACADEMY_CONFIG } from '../data/academyConfig';
import { FAQS_DATA } from '../data/faqsData';
import { SeoHead } from '../components/seo/SeoHead';
import { ResilientImage } from '../components/ui/ResilientImage';
import { FaqAccordion } from '../components/ui/FaqAccordion';
import { PromptComparisonDemo } from '../components/sections/PromptComparisonDemo';
import { TrackSelector } from '../components/sections/TrackSelector';
import { CopyingVsThinkingStrip } from '../components/sections/CopyingVsThinkingStrip';
import { ProjectIdeaGenerator } from '../components/sections/ProjectIdeaGenerator';
import { useEnquiryDrawer } from '../context/EnquiryDrawerContext';

const CORE_PILLARS = [
  {
    icon: Lightbulb,
    title: 'Learn by Doing',
    desc: 'Hands-on laptop practice in Varanasi—not passive video watching.',
  },
  {
    icon: GraduationCap,
    title: 'Plain Language',
    desc: 'Zero intimidating jargon. Clear concepts for beginners and students.',
  },
  {
    icon: Sparkles,
    title: 'Real Prototypes',
    desc: 'Build study tools, web prototypes, and repeatable workflows.',
  },
  {
    icon: ShieldCheck,
    title: 'Responsible AI',
    desc: 'Protect privacy, verify claims critically, and spot misinformation.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Grasp Concepts',
    detail: 'Clear explanations and live demonstrations using everyday scenarios.',
  },
  {
    step: '02',
    title: 'Practice in Lab',
    detail: 'Side-by-side mentor guidance in our Varanasi offline training studio.',
  },
  {
    step: '03',
    title: 'Build Prototype',
    detail: 'Create a tangible study tool, research brief, or no-code webpage.',
  },
  {
    step: '04',
    title: 'Refine & Verify',
    detail: 'Audit accuracy, check limitations, and strengthen critical judgment.',
  },
];

export function HomePage() {
  const { openDrawer } = useEnquiryDrawer();
  const homeFaqs = FAQS_DATA.slice(0, 4);

  return (
    <>
      <SeoHead
        title="Nexus AI Skill Academy – Practical AI Education in Varanasi"
        description="Learn AI. Build with AI. Think Beyond AI. Practical AI education in Varanasi for schools, college students, and professionals."
        path="/"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: ACADEMY_CONFIG.name,
          description: 'Practical AI education and institutional AI training in Varanasi, India.',
        }}
      />

      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#070B19] via-[#0B1020] to-[#131C38] text-white py-16 lg:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-600/20 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold text-blue-300 tracking-wide">
                Varanasi, Uttar Pradesh · In-Person Practical AI Academy
              </p>

              <h1 className="text-4xl sm:text-6xl lg:text-[4rem] font-extrabold tracking-tight leading-[1.06] text-balance">
                Learn AI.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-violet-400">
                  Build with AI.
                </span>{' '}
                Think Beyond AI.
              </h1>

              <p className="text-lg sm:text-xl text-slate-300 font-medium max-w-xl leading-relaxed">
                Practical, hands-on artificial intelligence education for schools, students, and
                future-ready professionals in Varanasi.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                <Link
                  to="/schools"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-semibold text-white bg-[#356BFF] rounded-xl hover:bg-[#2855D8] transition-all duration-200 shadow-lg shadow-blue-500/25 hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <Users className="w-4 h-4" aria-hidden="true" />
                  <span>Explore School Partnerships</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/courses"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-xl transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <span>Explore AI Courses</span>
                </Link>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => openDrawer({ sourcePage: '/ (Hero Callback)' })}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-blue-300 hover:text-white transition-colors cursor-pointer"
                >
                  <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Want quick batch timings or a school briefing? Request a callback</span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-5 border-t border-white/10 text-xs sm:text-sm text-slate-400">
                <div>
                  <p className="font-bold text-white text-base">Classes 8–10+</p>
                  <p>School Programmes</p>
                </div>
                <div>
                  <p className="font-bold text-white text-base">Offline Labs</p>
                  <p>Varanasi Centre</p>
                </div>
                <div>
                  <p className="font-bold text-white text-base">100% Practical</p>
                  <p>Real Projects</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative group">
                <div className="absolute -inset-1.5 bg-gradient-to-r from-blue-600 to-violet-600 rounded-3xl blur opacity-30 group-hover:opacity-50 transition duration-500" />
                <div className="relative rounded-2xl overflow-hidden border border-white/20 bg-slate-900 shadow-2xl">
                  <ResilientImage
                    src={ACADEMY_CONFIG.assets.heroStudio}
                    alt="Students collaborating in Varanasi AI learning studio"
                    fallbackTitle="Nexus AI Skill Academy Studio"
                    className="w-full h-full object-cover aspect-[4/3] transform group-hover:scale-102 transition duration-700"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Compact 2-Step "Which Track Fits Me?" Selector */}
      <TrackSelector />

      {/* 3. Dedicated Pathways + Compact 4 Teaching Principles */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#356BFF] mb-2">
              Dedicated Pathways
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1020] tracking-tight text-balance">
              Tailored for schools and individual learners.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* School Card */}
            <div className="bg-[#F8FAFC] border border-slate-200 rounded-3xl overflow-hidden hover:shadow-lg transition-all duration-200 flex flex-col justify-between">
              <div>
                <div className="aspect-[16/9] overflow-hidden bg-slate-100">
                  <ResilientImage
                    src={ACADEMY_CONFIG.assets.schoolClassroom}
                    alt="School students and educator in classroom"
                    fallbackTitle="School Partnership Programme"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-7 sm:p-8">
                  <p className="text-xs font-semibold text-[#356BFF]">
                    For Schools &amp; Educators · Classes 8–10+
                  </p>
                  <h3 className="text-2xl font-bold text-[#0B1020] mt-2 mb-3">
                    School Partnership Programme
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    Bring responsible AI literacy, teacher orientation, and structured classroom
                    workshops into your school curriculum without disrupting core academics.
                  </p>
                  <ul className="space-y-2.5 text-sm text-slate-700">
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#356BFF] shrink-0" aria-hidden="true" />
                      <span>4-stage progressive learning journey</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#356BFF] shrink-0" aria-hidden="true" />
                      <span>Adaptable 12-week schedule &amp; introductory workshops</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#356BFF] shrink-0" aria-hidden="true" />
                      <span>Parent awareness &amp; teacher briefing support</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="px-7 sm:px-8 pb-8 space-y-3">
                <Link
                  to="/schools"
                  className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 text-sm font-semibold text-white bg-[#0B1020] rounded-xl hover:bg-slate-800 transition-colors"
                >
                  <span>Explore School Programme</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <div className="text-center">
                  <Link
                    to="/brochure/school-overview"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#356BFF] transition-colors"
                  >
                    <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Download School Overview (PDF / Print)</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Individual Courses Card */}
            <div className="bg-[#F8FAFC] border border-slate-200 rounded-3xl overflow-hidden hover:shadow-lg transition-all duration-200 flex flex-col justify-between">
              <div>
                <div className="aspect-[16/9] overflow-hidden bg-slate-100">
                  <ResilientImage
                    src={ACADEMY_CONFIG.assets.offlineLab}
                    alt="Learners in offline Varanasi seminar room"
                    fallbackTitle="Offline AI Skills Training"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-7 sm:p-8">
                  <p className="text-xs font-semibold text-[#356BFF]">
                    For Students &amp; Professionals · In-Person Varanasi
                  </p>
                  <h3 className="text-2xl font-bold text-[#0B1020] mt-2 mb-3">
                    Offline AI Skills Courses
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    In-person practical training for college students and beginners wanting real
                    digital capability without coding degrees.
                  </p>
                  <ul className="space-y-2.5 text-sm text-slate-700">
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#356BFF] shrink-0" aria-hidden="true" />
                      <span>Beginner, Intermediate, &amp; Advanced studio tracks</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#356BFF] shrink-0" aria-hidden="true" />
                      <span>Prompt engineering, research &amp; no-code prototypes</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#356BFF] shrink-0" aria-hidden="true" />
                      <span>Direct in-person mentor feedback</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="px-7 sm:px-8 pb-8 space-y-3">
                <Link
                  to="/courses"
                  className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 text-sm font-semibold text-white bg-[#356BFF] rounded-xl hover:bg-[#2855D8] transition-colors"
                >
                  <span>Explore Offline AI Courses</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <div className="text-center">
                  <Link
                    to="/brochure/course-syllabus"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#356BFF] transition-colors"
                  >
                    <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Course Syllabus Sheet (PDF / Print)</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Merged 4 Core Pillars Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-8 border-t border-slate-200">
            {CORE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 text-[#356BFF] flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#0B1020] mb-0.5">{pillar.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{pillar.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Interactive Weak vs. Structured Prompt Demo */}
      <PromptComparisonDemo />

      {/* 5. Copying vs. Thinking With AI Trust Strip (For Parents & Principals) */}
      <CopyingVsThinkingStrip />

      {/* 6. 4-Step Lab Process Section */}
      <section className="py-16 lg:py-20 bg-[#0B1020] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold tracking-wider uppercase text-blue-300 mb-2">
              How Sessions Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-balance">
              A clear four-step path to real confidence.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.step}
                className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 hover:border-slate-700 transition-colors"
              >
                <span className="font-mono text-xs font-bold text-blue-400 mb-3 block tabular-nums">
                  {step.step}
                </span>
                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Interactive Project Idea Generator */}
      <ProjectIdeaGenerator />

      {/* 8. FAQ Section */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-10">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#356BFF] mb-2">
              Got Questions?
            </p>
            <h2 className="text-3xl font-extrabold text-[#0B1020] tracking-tight mb-2">
              Frequently asked questions
            </h2>
            <p className="text-sm text-slate-600">
              Clear, transparent answers about our programmes in Varanasi.
            </p>
          </div>

          <FaqAccordion items={homeFaqs} />

          <div className="mt-8 text-center">
            <Link
              to="/faqs"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#356BFF] hover:text-[#2755D8]"
            >
              <span>View All Frequently Asked Questions</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-16 lg:py-20 bg-gradient-to-r from-[#070B19] via-[#0B1020] to-[#131C38] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-balance">
            Start your practical AI journey in Varanasi today.
          </h2>
          <p className="text-slate-300 text-base max-w-xl mx-auto leading-relaxed">
            Request a quick callback from our mentors, or explore our dedicated school and course
            pathways.
          </p>
          <div className="flex flex-wrap justify-center gap-3.5 pt-3">
            <button
              type="button"
              onClick={() => openDrawer({ sourcePage: '/ (Final CTA)' })}
              className="inline-flex items-center gap-2 px-7 py-4 text-sm font-semibold text-white bg-[#356BFF] rounded-xl hover:bg-[#2855D8] transition-colors shadow-lg shadow-blue-500/25 cursor-pointer whitespace-nowrap"
            >
              <PhoneCall className="w-4 h-4" aria-hidden="true" />
              <span>Request a Quick Callback</span>
            </button>
            <Link
              to="/schools#enquiry"
              className="px-6 py-4 text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-xl transition-colors whitespace-nowrap"
            >
              Discuss School Partnership
            </Link>
            <Link
              to="/courses"
              className="px-6 py-4 text-sm font-semibold text-[#0B1020] bg-white rounded-xl hover:bg-slate-100 transition-colors whitespace-nowrap"
            >
              Explore AI Courses
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
