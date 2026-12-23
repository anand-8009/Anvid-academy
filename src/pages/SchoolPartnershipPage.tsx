import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  FileDown,
  Building2,
  GraduationCap,
  Users,
  HeartHandshake,
  Lightbulb,
  Wrench,
  Rocket,
  ShieldCheck,
  Sparkles,
  Calendar,
  Award,
  MessageSquare,
} from 'lucide-react';
import { ACADEMY_CONFIG } from '../data/academyConfig';
import { FAQS_DATA } from '../data/faqsData';
import {
  FOUR_STAGES,
  IMPLEMENTATION_STEPS,
  SAMPLE_12_WEEKS,
  STAKEHOLDER_VALUES,
} from '../data/schoolProgrammeData';
import { SeoHead } from '../components/seo/SeoHead';
import { ResilientImage } from '../components/ui/ResilientImage';
import { FaqAccordion } from '../components/ui/FaqAccordion';
import { SchoolEnquiryForm } from '../components/forms/SchoolEnquiryForm';
import { useEnquiryDrawer } from '../context/EnquiryDrawerContext';

const STAKEHOLDER_ICONS = [
  { icon: Building2, tileClass: 'bg-brand-primary text-white' },
  { icon: Users, tileClass: 'bg-brand-navy text-white' },
  { icon: HeartHandshake, tileClass: 'bg-brand-slate text-white' },
  { icon: GraduationCap, tileClass: 'bg-brand-primary text-white' },
];

const STAGE_VISUALS = [
  { icon: Lightbulb, image: ACADEMY_CONFIG.assets.schoolClassroom },
  { icon: Wrench, image: ACADEMY_CONFIG.assets.courseFoundations },
  { icon: Rocket, image: ACADEMY_CONFIG.assets.projectsShowcase },
  { icon: ShieldCheck, image: ACADEMY_CONFIG.assets.resourcesHub },
];

const WEEK_COLORS = [
  { bar: 'w-1/4 bg-brand-primary', text: 'text-brand-primary' },
  { bar: 'w-2/4 bg-brand-navy', text: 'text-brand-navy' },
  { bar: 'w-3/4 bg-brand-slate', text: 'text-brand-slate' },
  { bar: 'w-full bg-brand-primary', text: 'text-brand-primary' },
];

export function SchoolPartnershipPage() {
  const { openDrawer } = useEnquiryDrawer();
  const [selectedStage, setSelectedStage] = useState(0);
  const schoolFaqs = FAQS_DATA.filter((f) => f.category === 'School Partnership Questions');
  const activeStageVisual = STAGE_VISUALS[selectedStage] ?? STAGE_VISUALS[0];

  return (
    <>
      <SeoHead
        title="School Partnership Programme – AI Education for Schools in Varanasi"
        description="Bring practical, responsible AI education to your school in Varanasi. Structured AI workshops, teacher orientation, and 12-week adaptable literacy programmes for Classes 8–10."
        path="/schools"
      />

      {/* Visual Hero */}
      <section className="relative overflow-hidden bg-brand-navy text-white">
        <div className="absolute inset-0 bg-grid-dark opacity-50 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-brand-accent-light">
                <Building2 className="w-3.5 h-3.5 text-brand-accent-light" aria-hidden="true" />
                <span>School Partnerships · Classes 8–10+</span>
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-balance">
                Bring Practical AI Education to Your School.
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-lg">
                Responsible AI workshops and term-long modules built around your timetable—no
                disruption to core academics.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    openDrawer({
                      track: 'school',
                      schoolProgramme: 'Introductory AI Awareness Workshop',
                      defaultMessage:
                        'We would like to book a 20-minute School Leadership Briefing to explore an AI workshop or term module.',
                      sourcePage: '/schools (Hero Briefing)',
                    })
                  }
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-brand-primary rounded-xl hover:bg-brand-primary-hover transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Book a School Briefing</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <Link
                  to="/brochure/school-overview"
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-white/10 border border-white/20 rounded-xl hover:bg-white/20 transition-colors whitespace-nowrap"
                >
                  <FileDown className="w-4 h-4" aria-hidden="true" />
                  <span>PDF Overview</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-white/20 shadow-2xl aspect-[16/10]">
                <ResilientImage
                  src={ACADEMY_CONFIG.assets.schoolClassroom}
                  alt="Educator guiding high school students during a practical classroom AI session"
                  fallbackTitle="Practical AI Classrooms"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stakeholders Benefit Grid */}
      <section className="py-16 bg-brand-surface bg-dot-light border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-primary mb-2">
              For the Whole School
            </p>
            <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight">
              Designed for leaders, teachers, parents &amp; students.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STAKEHOLDER_VALUES.map((card, idx) => {
              const meta = STAKEHOLDER_ICONS[idx] ?? STAKEHOLDER_ICONS[0];
              const Icon = meta.icon;
              return (
                <div
                  key={card.title}
                  className="bg-white border border-brand-border rounded-2xl p-6 shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-all"
                >
                  <div
                    className={`w-11 h-11 rounded-xl ${meta.tileClass} flex items-center justify-center mb-4`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-brand-navy mb-3">{card.title}</h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-brand-slate leading-relaxed">
                    {card.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive 4-Stage Student Journey with Dynamic Visual Photo */}
      <section className="py-16 lg:py-20 bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-primary mb-2">
              Student Journey
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
              4 progressive stages
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 space-y-3 flex flex-col justify-center">
              {FOUR_STAGES.map((stage, idx) => {
                const Icon = (STAGE_VISUALS[idx] ?? STAGE_VISUALS[0]).icon;
                const isSelected = selectedStage === idx;
                return (
                  <button
                    key={stage.stage}
                    type="button"
                    onClick={() => setSelectedStage(idx)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all flex items-center gap-4 cursor-pointer ${
                      isSelected
                        ? 'bg-brand-navy text-white border-brand-navy shadow-lg'
                        : 'bg-brand-surface-alt text-brand-ink border-brand-border hover:border-brand-primary/50'
                    }`}
                  >
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                        isSelected ? 'bg-brand-primary text-white' : 'bg-white border border-brand-border text-brand-primary'
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <span
                        className={`block font-mono text-xs mb-0.5 ${
                          isSelected ? 'text-brand-accent-light' : 'text-brand-primary'
                        }`}
                      >
                        {stage.stage}
                      </span>
                      <span className="block text-base font-bold">{stage.title}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 bg-brand-surface-alt border border-brand-border rounded-3xl overflow-hidden shadow-sm flex flex-col">
              <div className="relative aspect-[16/8] overflow-hidden bg-slate-900">
                <ResilientImage
                  src={activeStageVisual.image}
                  alt={FOUR_STAGES[selectedStage].title}
                  fallbackTitle={FOUR_STAGES[selectedStage].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-brand-navy/20 to-transparent" />
                <div className="absolute bottom-4 left-6 right-6">
                  <p className="font-mono text-xs text-brand-accent-light mb-1">
                    {FOUR_STAGES[selectedStage].stage}
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                    {FOUR_STAGES[selectedStage].title}
                  </h3>
                </div>
              </div>
              <div className="p-7 sm:p-8 flex-1">
                <p className="text-base text-slate-700 font-medium mb-5">
                  {FOUR_STAGES[selectedStage].summary}
                </p>
                <ul className="space-y-3">
                  {FOUR_STAGES[selectedStage].points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-sm text-brand-ink bg-white border border-brand-border rounded-xl px-4 py-3"
                    >
                      <Check className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sample 12-Week Structure with Visual Progress Bars */}
      <section id="curriculum" className="py-16 lg:py-20 bg-brand-surface border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-primary mb-2">
              Curriculum Model
            </p>
            <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight mb-2">
              Sample 12-week roadmap
            </h2>
            <p className="text-sm text-brand-slate">
              Adaptable to your school&apos;s grade levels, lab hours, and calendar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {SAMPLE_12_WEEKS.map((block, idx) => {
              const color = WEEK_COLORS[idx] ?? WEEK_COLORS[0];
              return (
                <div
                  key={block.phase}
                  className="bg-white border border-brand-border rounded-2xl p-6 shadow-sm"
                >
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden mb-4">
                    <div className={`h-full rounded-full ${color.bar}`} />
                  </div>
                  <p className={`font-mono text-xs font-semibold mb-1 ${color.text}`}>
                    {block.phase}
                  </p>
                  <h3 className="text-lg font-bold text-brand-navy mb-2">{block.focus}</h3>
                  <p className="text-sm text-brand-slate leading-relaxed">{block.activities}</p>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Sparkles,
                title: 'Introductory Workshop',
                text: 'Start with a 90-minute or half-day session before committing to a full term.',
              },
              {
                icon: Award,
                title: 'Project-Based Showcase',
                text: 'Students finish with live demos and checklists—not rote tests.',
              },
              {
                icon: Users,
                title: 'Teacher & Parent Briefings',
                text: 'Practical safety guidelines for classrooms and home habits.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white border border-brand-border rounded-2xl p-6 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-brand-navy mb-1">{item.title}</h3>
                    <p className="text-sm text-brand-slate leading-relaxed">{item.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Implementation Process */}
      <section className="py-16 bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-primary mb-2">
              How We Collaborate
            </p>
            <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight">
              Launch in 4 easy steps
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[MessageSquare, Calendar, Users, Award].map((Icon, idx) => {
              const step = IMPLEMENTATION_STEPS[idx];
              return (
                <div
                  key={step.num}
                  className="bg-brand-surface-alt border border-brand-border rounded-2xl p-6 text-center flex flex-col items-center gap-2.5"
                >
                  <div className="w-12 h-12 rounded-2xl bg-brand-navy text-white flex items-center justify-center shadow-sm mb-1">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <p className="font-mono text-xs font-bold text-brand-primary">Step {step.num}</p>
                  <h3 className="text-base font-bold text-brand-navy">{step.title}</h3>
                  <p className="text-xs sm:text-sm text-brand-slate">{step.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Enquiry Form */}
      <section id="enquiry" className="py-16 lg:py-24 bg-brand-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-primary mb-2">
                  School Decision Makers
                </p>
                <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight mb-3 text-balance">
                  Let&apos;s tailor a programme for your school.
                </h2>
                <Link
                  to="/brochure/school-overview"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-brand-primary hover:text-brand-primary-hover"
                >
                  <FileDown className="w-4 h-4" aria-hidden="true" />
                  <span>Open printable 2-page PDF overview</span>
                </Link>
              </div>
              <FaqAccordion items={schoolFaqs} />
            </div>

            <div className="lg:col-span-7">
              <SchoolEnquiryForm
                sourcePage="/schools"
                ctaLabel="Discuss an AI Programme for Your School"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
