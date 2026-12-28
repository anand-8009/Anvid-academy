import { useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  GraduationCap,
  PhoneCall,
  BookOpen,
  XCircle,
} from 'lucide-react';
import { useEnquiryDrawer } from '../../context/EnquiryDrawerContext';

type AudienceKey = 'students' | 'college' | 'professionals';

interface TransformationTrack {
  id: AudienceKey;
  tabLabel: string;
  headline: string;
  beforeTitle: string;
  beforePoints: string[];
  afterTitle: string;
  afterPoints: string[];
  careerImpact: string;
  toolsApplied: string[];
  recommendedCourse: string;
  recommendedCourseSlug: string;
  learnerProfile: string;
  ctaLabel: string;
}

const TRANSFORMATION_TRACKS: TransformationTrack[] = [
  {
    id: 'college',
    tabLabel: 'College & Freshers',
    headline: 'Stand out in interviews with real AI workflows—not just another textbook degree.',
    beforeTitle: 'Without Practical AI Tool Skills',
    beforePoints: [
      'Competing with thousands of graduates who share the same syllabus and resume.',
      'Using AI only for basic text answers instead of solving real workplace tasks.',
      'Feeling left behind as companies expect AI-literate hires across every stream.',
    ],
    afterTitle: 'After Anvid Academy',
    afterPoints: [
      'Apply modern AI tools across research, documentation, presentations, and no-code apps.',
      'Build a real portfolio of working prototypes mentored by IITians & NITians.',
      'Walk into interviews able to demonstrate live AI workflows that save employers time.',
    ],
    careerImpact:
      'Shifts you from a hesitant job applicant to an AI-ready problem solver recruiters actively look for—even without a coding degree.',
    toolsApplied: [
      'Structured Prompting',
      'AI Research & Analysis',
      'No-Code Web Prototypes',
      'Workflow Automation',
    ],
    recommendedCourse: 'AI Builder: No-Code & Workflows',
    recommendedCourseSlug: 'ai-builder-no-code-and-workflows',
    learnerProfile: 'College Student / Fresh Graduate',
    ctaLabel: 'Book a Career Counselling Session',
  },
  {
    id: 'professionals',
    tabLabel: 'Working Professionals',
    headline: 'Turn hours of routine office work into sharp, high-value output every single week.',
    beforeTitle: 'Without Practical AI Tool Skills',
    beforePoints: [
      'Losing hours weekly to repetitive emails, reports, slide decks, and spreadsheet prep.',
      'Unsure which AI tools are genuinely useful—and which risk client or company privacy.',
      'Watching AI-fluent peers deliver faster work and get noticed for leadership roles.',
    ],
    afterTitle: 'After Anvid Academy',
    afterPoints: [
      'Use repeatable AI tool workflows for writing, planning, data summaries, and client decks.',
      'Follow clear privacy and verification rules so your work stays accurate and confidential.',
      'Reclaim focused time for strategy, client growth, and decisions that drive promotions.',
    ],
    careerImpact:
      'Positions you as the practical AI problem-solver on your team—staying relevant and indispensable as industries evolve.',
    toolsApplied: [
      'Workplace AI Assistants',
      'Automated Reporting',
      'Data & Document Workflows',
      'Privacy-Safe AI Habits',
    ],
    recommendedCourse: 'Applied AI Systems & Agentic Workflows',
    recommendedCourseSlug: 'applied-ai-systems-and-agentic-workflows',
    learnerProfile: 'Working Professional',
    ctaLabel: 'Request a Professional Batch Call',
  },
  {
    id: 'students',
    tabLabel: 'School Students (8–12)',
    headline: 'Build sharp thinking habits and real digital creations years ahead of your peers.',
    beforeTitle: 'Without Guided AI Literacy',
    beforePoints: [
      'Copy-pasting AI homework answers without understanding core concepts.',
      'Unable to spot AI hallucinations, biased claims, or online deepfakes.',
      'Treating technology only as entertainment instead of a creative building tool.',
    ],
    afterTitle: 'After Anvid Academy',
    afterPoints: [
      'Use AI as a step-by-step study companion for revision, quizzes, and textbook clarity.',
      'Verify facts, question outputs, and follow safe digital privacy practices.',
      'Create real science explainers, visual campaigns, and beginner web projects.',
    ],
    careerImpact:
      'Prepares students for future college streams and careers with genuine analytical strength, safe habits, and early builder confidence.',
    toolsApplied: [
      'Study & Revision Workflows',
      'Fact-Checking & Safety',
      'Visual Storytelling',
      'Beginner Prototypes',
    ],
    recommendedCourse: 'AI Foundations & Practical Literacy',
    recommendedCourseSlug: 'ai-foundations-and-practical-literacy',
    learnerProfile: 'School Student (Classes 8–12)',
    ctaLabel: 'Book a Student Demo Lab',
  },
];

const CORE_SHIFTS = [
  {
    step: '01.',
    title: 'Stay Relevant as Careers Evolve',
    detail:
      'Every major field—from business and education to design and engineering—is adopting AI tools. Learning them early keeps your skills future-ready.',
  },
  {
    step: '02.',
    title: 'Master Real Tool Application, Not Theory',
    detail:
      'We focus on how to actually apply AI tools to real tasks—writing, research, no-code building, and daily workflows—not abstract slides.',
  },
  {
    step: '03.',
    title: 'Real Change in Your Output & Confidence',
    detail:
      'People do not join a course for lectures—they join for faster work, clearer thinking, stronger portfolios, and lasting career confidence.',
  },
];

export function CareerImpactSection() {
  const [activeAudience, setActiveAudience] = useState<AudienceKey>('college');
  const { openDrawer } = useEnquiryDrawer();

  const current =
    TRANSFORMATION_TRACKS.find((track) => track.id === activeAudience) ?? TRANSFORMATION_TRACKS[0];

  const getTabIcon = (id: AudienceKey) => {
    if (id === 'students') return BookOpen;
    if (id === 'professionals') return Briefcase;
    return GraduationCap;
  };

  return (
    <section className="py-16 lg:py-20 bg-white border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Outcome-First Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
          <div className="lg:col-span-7 space-y-2.5">
            <p className="text-sm font-semibold text-brand-primary">
              Why Join Anvid Academy · Career &amp; Life Impact
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight leading-[1.12] text-balance">
              The future is moving toward AI rapidly. Don&rsquo;t just watch it—grow with it.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-brand-slate leading-relaxed">
              People don&rsquo;t join a programme for tool names or theory—they join for the real
              change it brings to their career and daily life. Select your stage below to see what
              shifts when you master practical AI tool application.
            </p>
          </div>
        </div>

        {/* Interactive Audience Transformation Switcher */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 bg-brand-surface border border-brand-border rounded-2xl w-full sm:w-fit mb-8">
          {TRANSFORMATION_TRACKS.map((track) => {
            const Icon = getTabIcon(track.id);
            const isActive = track.id === activeAudience;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => setActiveAudience(track.id)}
                aria-pressed={isActive}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-brand-navy text-white'
                    : 'text-brand-slate hover:text-brand-navy hover:bg-white/80'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-brand-accent-light' : 'text-brand-slate'
                  }`}
                  aria-hidden="true"
                />
                <span>{track.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Before -> After Transformation Card */}
        <div className="rounded-3xl border border-brand-border overflow-hidden bg-brand-surface-alt mb-10">
          <div className="px-6 sm:px-8 py-6 bg-white border-b border-brand-border flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1 max-w-3xl">
              <p className="text-xs font-semibold text-brand-primary">
                Real-World Transformation · {current.tabLabel}
              </p>
              <h3 className="text-xl sm:text-2xl font-extrabold text-brand-navy tracking-tight">
                {current.headline}
              </h3>
            </div>
            <button
              type="button"
              onClick={() =>
                openDrawer({
                  track: 'individual',
                  enquiryType: 'counselling_call',
                  courseSlug: current.recommendedCourseSlug,
                  learnerProfile: current.learnerProfile,
                  defaultMessage: `I am exploring how practical AI tools can help my growth (${current.tabLabel}) and would like to attend a demo session.`,
                  sourcePage: `/ (Career Impact - ${current.tabLabel})`,
                })
              }
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-brand-primary hover:bg-brand-primary-hover rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <PhoneCall className="w-4 h-4" aria-hidden="true" />
              <span>{current.ctaLabel}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Before Column */}
            <div className="p-6 sm:p-8 bg-brand-surface border-b lg:border-b-0 lg:border-r border-brand-border space-y-5">
              <p className="text-xs font-bold text-brand-slate tracking-wide">
                Where Most People Stay Stuck · {current.beforeTitle}
              </p>
              <ul className="space-y-4">
                {current.beforePoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm sm:text-base text-brand-slate leading-relaxed">
                    <XCircle
                      className="w-5 h-5 text-slate-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* After Column */}
            <div className="p-6 sm:p-8 bg-brand-navy text-white space-y-5">
              <p className="text-xs font-bold text-brand-accent-light tracking-wide">
                What Changes With Practical AI Mastery · {current.afterTitle}
              </p>
              <ul className="space-y-4">
                {current.afterPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm sm:text-base text-slate-200 leading-relaxed">
                    <CheckCircle2
                      className="w-5 h-5 text-brand-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Career Impact Summary Row */}
          <div className="px-6 sm:px-8 py-5 bg-white border-t border-brand-border flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1 max-w-3xl">
              <p className="text-sm text-brand-navy font-semibold leading-relaxed">
                <span className="text-brand-primary">Career &amp; Life Impact: </span>
                {current.careerImpact}
              </p>
              <p className="text-xs text-brand-slate">
                <span className="font-semibold text-brand-navy">Applied AI Focus: </span>
                {current.toolsApplied.join(' · ')}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                openDrawer({
                  track: 'individual',
                  enquiryType: 'course_admission',
                  courseSlug: current.recommendedCourseSlug,
                  learnerProfile: current.learnerProfile,
                  sourcePage: `/ (Career Impact Track - ${current.tabLabel})`,
                })
              }
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary hover:text-brand-primary-hover whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Enquire for {current.recommendedCourse}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 3 Core Shifts Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CORE_SHIFTS.map((item) => (
            <div
              key={item.step}
              className="bg-brand-surface-alt border border-brand-border rounded-2xl p-6 space-y-2.5"
            >
              <p className="font-mono text-xs font-bold text-brand-primary tabular-nums">
                {item.step}
              </p>
              <h3 className="text-base font-bold text-brand-navy tracking-tight">{item.title}</h3>
              <p className="text-sm text-brand-slate leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
