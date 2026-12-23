import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  FileDown,
  Clock,
  Calendar,
  Wallet,
  GraduationCap,
  Briefcase,
  Lightbulb,
  BookOpen,
  MessageSquare,
  Globe,
  BarChart3,
  Workflow,
  ShieldCheck,
  Sparkles,
  Users,
  Laptop,
  MessageCircle,
  Play,
} from 'lucide-react';
import { ACADEMY_CONFIG } from '../data/academyConfig';
import { COURSES_DATA } from '../data/coursesData';
import { FAQS_DATA } from '../data/faqsData';
import { SeoHead } from '../components/seo/SeoHead';
import { ResilientImage } from '../components/ui/ResilientImage';
import { FaqAccordion } from '../components/ui/FaqAccordion';
import { CourseEnquiryForm } from '../components/forms/CourseEnquiryForm';
import type { CourseLevel } from '../types/academy';

const LEVEL_FILTERS: ('All' | CourseLevel)[] = ['All', 'Beginner', 'Intermediate', 'Advanced'];

const COURSE_VISUALS: Record<string, { image: string; accent: string; badge: string }> = {
  'ai-foundations-and-practical-literacy': {
    image: ACADEMY_CONFIG.assets.courseFoundations,
    accent: 'from-blue-500 to-cyan-500',
    badge: 'bg-blue-600 text-white',
  },
  'ai-builder-no-code-and-workflows': {
    image: ACADEMY_CONFIG.assets.projectsShowcase,
    accent: 'from-violet-500 to-fuchsia-500',
    badge: 'bg-violet-600 text-white',
  },
  'applied-ai-systems-and-agentic-workflows': {
    image: ACADEMY_CONFIG.assets.heroStudio,
    accent: 'from-emerald-500 to-teal-500',
    badge: 'bg-emerald-600 text-white',
  },
};

const SKILL_TILES = [
  { icon: BookOpen, label: 'AI Fundamentals', color: 'bg-blue-50 text-blue-600' },
  { icon: MessageSquare, label: 'Prompt Design', color: 'bg-indigo-50 text-indigo-600' },
  { icon: Lightbulb, label: 'Study & Research', color: 'bg-amber-50 text-amber-600' },
  { icon: Sparkles, label: 'Creative Workflows', color: 'bg-pink-50 text-pink-600' },
  { icon: Globe, label: 'No-Code Websites', color: 'bg-violet-50 text-violet-600' },
  { icon: BarChart3, label: 'Data & Charts', color: 'bg-emerald-50 text-emerald-600' },
  { icon: Workflow, label: 'AI Agents & Flows', color: 'bg-cyan-50 text-cyan-600' },
  { icon: ShieldCheck, label: 'Responsible AI', color: 'bg-slate-100 text-slate-700' },
];

const AUDIENCE_CHIPS = [
  { icon: GraduationCap, title: 'College Students', sub: 'Arts, Commerce, Science & Engg' },
  { icon: Sparkles, title: 'Fresh Graduates', sub: 'Job-ready digital fluency' },
  { icon: Lightbulb, title: 'Complete Beginners', sub: 'Zero coding required' },
  { icon: Briefcase, title: 'Professionals & Founders', sub: 'Faster daily workflows' },
];

export function OfflineCoursesPage() {
  const [selectedLevel, setSelectedLevel] = useState<'All' | CourseLevel>('All');

  const visibleCourses =
    selectedLevel === 'All'
      ? COURSES_DATA
      : COURSES_DATA.filter((course) => course.level === selectedLevel);

  const courseFaqs = FAQS_DATA.filter(
    (f) => f.category === 'Offline Courses' || f.category === 'Admission and Fees'
  );

  return (
    <>
      <SeoHead
        title="Offline AI Courses in Varanasi – Practical Hands-On Training"
        description="Join in-person offline AI courses in Varanasi for college students, graduates, and beginners. Learn practical AI tools, prompt engineering, and no-code prototypes."
        path="/courses"
      />

      {/* 1. Visual Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-navy-deep via-brand-navy to-brand-navy-mid text-white">
        <div className="absolute inset-0 bg-grid-dark opacity-50 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-blue-200">
                <Laptop className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
                <span>In-Person Labs · Varanasi</span>
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-balance">
                Stop Hearing About AI. Start Building.
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-lg">
                Small-batch offline training turning beginners into confident AI builders—no coding
                background needed.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="#courses-list"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-brand-primary rounded-xl hover:bg-brand-primary-hover transition-colors shadow-lg shadow-blue-500/25 whitespace-nowrap"
                >
                  <span>Browse 3 Tracks</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <Link
                  to="/brochure/course-syllabus"
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-white/10 border border-white/20 rounded-xl hover:bg-white/20 transition-colors whitespace-nowrap"
                >
                  <FileDown className="w-4 h-4" aria-hidden="true" />
                  <span>PDF Syllabus</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-white/20 shadow-2xl aspect-[16/10]">
                <ResilientImage
                  src={ACADEMY_CONFIG.assets.offlineLab}
                  alt="Learners practicing AI workflows and web prototypes in an offline Varanasi classroom"
                  fallbackTitle="In-Person AI Training Lab"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Course Tracks — Visual Cover Cards */}
      <section id="courses-list" className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-primary mb-2">
                Structured Pathways
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
                Pick your track
              </h2>
            </div>

            <div className="flex items-center gap-1 p-1 bg-brand-surface border border-slate-200 rounded-xl w-fit">
              {LEVEL_FILTERS.map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setSelectedLevel(level)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    selectedLevel === level
                      ? 'bg-brand-navy text-white shadow-sm'
                      : 'text-slate-600 hover:text-brand-navy'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {visibleCourses.map((course) => {
              const visual = COURSE_VISUALS[course.slug] ?? {
                image: ACADEMY_CONFIG.assets.offlineLab,
                accent: 'from-blue-500 to-indigo-500',
                badge: 'bg-brand-primary text-white',
              };
              return (
                <article
                  key={course.slug}
                  className="group bg-brand-surface-alt border border-slate-200 rounded-3xl overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                      <ResilientImage
                        src={visual.image}
                        alt={course.title}
                        fallbackTitle={course.level}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-brand-navy/20 to-transparent" />
                      <span
                        className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold shadow-sm ${visual.badge}`}
                      >
                        {course.level} Track
                      </span>
                      <span className="absolute bottom-3 left-4 right-4 text-xs font-medium text-blue-200">
                        Offline Lab · Varanasi
                      </span>
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-bold text-brand-navy mb-2 leading-snug">
                        {course.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-5">
                        {course.shortDescription}
                      </p>

                      <div className="space-y-2.5 text-xs text-slate-700 border-t border-slate-200 pt-4">
                        <p className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-brand-primary shrink-0" aria-hidden="true" />
                          <span>{course.duration}</span>
                        </p>
                        <p className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-brand-primary shrink-0" aria-hidden="true" />
                          <span>{course.batchSchedule}</span>
                        </p>
                        <p className="flex items-center gap-2">
                          <Wallet className="w-4 h-4 text-brand-primary shrink-0" aria-hidden="true" />
                          <span>{course.feesPlaceholder}</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 flex items-center gap-3">
                    <Link
                      to={`/courses/${course.slug}`}
                      className="inline-flex items-center justify-center gap-2 flex-1 px-4 py-3 text-sm font-semibold text-white bg-brand-navy rounded-xl hover:bg-slate-800 transition-colors whitespace-nowrap"
                    >
                      <span>View Syllabus</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <Link
                      to={`/brochure/course-syllabus?course=${course.slug}`}
                      className="inline-flex items-center gap-1.5 px-3 py-3 text-xs font-semibold text-brand-primary bg-white border border-slate-200 rounded-xl hover:border-brand-primary whitespace-nowrap"
                    >
                      <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>PDF</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Visual Who Should Join + Skill Tiles */}
      <section className="py-16 bg-brand-surface bg-dot-light border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-primary mb-2">
              Who It&apos;s For
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy mb-6">
              Built for everyday learners—not just coders.
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {AUDIENCE_CHIPS.map((chip) => {
                const Icon = chip.icon;
                return (
                  <div
                    key={chip.title}
                    className="bg-white border border-slate-200 rounded-2xl p-5 flex items-start gap-3.5 shadow-sm"
                  >
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-brand-primary flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-brand-navy">{chip.title}</h3>
                      <p className="text-xs text-slate-600 mt-0.5">{chip.sub}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-primary mb-2">
              Skills You&apos;ll Build
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {SKILL_TILES.map((tile) => {
                const Icon = tile.icon;
                return (
                  <div
                    key={tile.label}
                    className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col items-start gap-3 hover:-translate-y-0.5 hover:shadow-md transition-all"
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${tile.color}`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-sm font-bold text-brand-navy">{tile.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Visual Admission Steps Strip */}
      <section className="py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-primary mb-1.5">
              How to Join
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy">
              4 simple steps to start
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: MessageCircle, step: '01', title: 'Send Enquiry', sub: 'Pick your track interest' },
              { icon: Users, step: '02', title: 'Quick Call', sub: 'Find the right level' },
              { icon: Calendar, step: '03', title: 'Choose Batch', sub: 'Weekday or weekend' },
              { icon: Play, step: '04', title: 'Start Building', sub: 'Hands-on Varanasi lab' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="bg-brand-surface-alt border border-slate-200 rounded-2xl p-6 text-center flex flex-col items-center gap-3"
                >
                  <div className="w-12 h-12 rounded-2xl bg-brand-navy text-white flex items-center justify-center shadow-sm">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <p className="font-mono text-xs font-bold text-brand-primary">Step {item.step}</p>
                  <h3 className="text-base font-bold text-brand-navy">{item.title}</h3>
                  <p className="text-xs text-slate-600 flex items-center gap-1">
                    <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                    {item.sub}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. FAQs & Enquiry Form */}
      <section id="enquiry" className="py-16 lg:py-24 bg-brand-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-primary mb-2">
                  Admissions
                </p>
                <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight mb-3 text-balance">
                  Ask about upcoming Varanasi batches.
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Unsure which track fits you? Send a quick enquiry for a friendly counselling call.
                </p>
              </div>
              <FaqAccordion items={courseFaqs} />
            </div>

            <div className="lg:col-span-7">
              <CourseEnquiryForm
                sourcePage="/courses"
                ctaLabel="Ask About Upcoming Batches"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
