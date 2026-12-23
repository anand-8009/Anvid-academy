import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, RotateCcw, Building2, GraduationCap, Briefcase, Users } from 'lucide-react';
import {
  useEnquiryDrawer,
  type OpenEnquiryDrawerOptions,
} from '../../context/EnquiryDrawerContext';

type RoleId = 'parent' | 'school_leader' | 'college_student' | 'professional';

interface GoalOption {
  id: string;
  label: string;
  hint: string;
  recommendation: {
    kicker: string;
    title: string;
    summary: string;
    primaryCta: string;
    drawerOptions: OpenEnquiryDrawerOptions;
    secondaryCta: string;
    secondaryHref: string;
  };
}

interface RoleConfig {
  id: RoleId;
  label: string;
  sublabel: string;
  icon: typeof Building2;
  goals: GoalOption[];
}

const ROLE_CONFIGS: RoleConfig[] = [
  {
    id: 'parent',
    label: 'Parent / Guardian',
    sublabel: 'Classes 8–12 & college families',
    icon: Users,
    goals: [
      {
        id: 'parent-safe-habits',
        label: 'Build safe, non-copying AI habits',
        hint: 'Stop shortcuts, strengthen thinking',
        recommendation: {
          kicker: 'Parent Counselling · Responsible AI',
          title: 'Free Demo Lab & Parent Orientation Call',
          summary:
            'See firsthand how our Varanasi mentors teach students to fact-check against textbooks, protect privacy, and think independently with AI.',
          primaryCta: 'Book Parent Counselling Call',
          drawerOptions: {
            track: 'individual',
            courseSlug: 'ai-foundations-and-practical-literacy',
            enquiryType: 'counselling_call',
            learnerProfile: 'Parent / Guardian Enquiring for Learner',
            defaultMessage:
              'I am a parent looking for safe, structured AI learning and non-copying study habits for my child in Varanasi.',
            sourcePage: '/ (Track Selector · Parent)',
          },
          secondaryCta: 'Read Safety FAQs',
          secondaryHref: '/faqs',
        },
      },
      {
        id: 'parent-exam-skills',
        label: 'Help my child build real skills',
        hint: 'Beginner offline lab (no coding)',
        recommendation: {
          kicker: 'Offline Course · Beginner Level',
          title: 'AI Foundations & Practical Literacy',
          summary:
            'In-person small-batch sessions in Varanasi where students build active study workflows, clear presentations, and guided mini-projects.',
          primaryCta: 'Ask About Next Batch',
          drawerOptions: {
            track: 'individual',
            courseSlug: 'ai-foundations-and-practical-literacy',
            enquiryType: 'course_admission',
            learnerProfile: 'Parent / Guardian Enquiring for Learner',
            defaultMessage:
              'Enquiring as a parent for the Beginner AI Foundations offline batch in Varanasi.',
            sourcePage: '/ (Track Selector · Parent)',
          },
          secondaryCta: 'View Syllabus PDF',
          secondaryHref: '/brochure/course-syllabus?course=ai-foundations-and-practical-literacy',
        },
      },
      {
        id: 'parent-recommend-school',
        label: 'Introduce this to my child’s school',
        hint: 'Share overview with principal',
        recommendation: {
          kicker: 'School Partnership · Parent Referral',
          title: 'Share Our 2-Page School Overview PDF',
          summary:
            'Download a concise overview written for school principals and coordinators—or introduce us so we can arrange a free awareness briefing.',
          primaryCta: 'Connect Us With Your School',
          drawerOptions: {
            track: 'school',
            schoolProgramme: 'Introductory AI Awareness Workshop',
            defaultMessage:
              'I am a parent who would like to introduce your School AI Workshop to our school principal/coordinator.',
            sourcePage: '/ (Track Selector · Parent Referral)',
          },
          secondaryCta: 'Download School PDF',
          secondaryHref: '/brochure/school-overview',
        },
      },
    ],
  },
  {
    id: 'school_leader',
    label: 'School Leader',
    sublabel: 'Principal, Director, Teacher',
    icon: Building2,
    goals: [
      {
        id: 'intro-workshop',
        label: 'Run a starter AI workshop',
        hint: '90-min or half-day session',
        recommendation: {
          kicker: 'School Partnership · Introductory',
          title: 'Introductory AI Awareness Workshop',
          summary:
            'Let faculty and students experience practical, responsible AI in a single focused session before planning a full term.',
          primaryCta: 'Enquire for Your School',
          drawerOptions: {
            track: 'school',
            schoolProgramme: 'Introductory AI Awareness Workshop',
            sourcePage: '/ (Track Selector)',
          },
          secondaryCta: 'View School Programme',
          secondaryHref: '/schools',
        },
      },
      {
        id: 'term-programme',
        label: 'Add Classes 8–10 AI classes',
        hint: 'Adaptable 12-week model',
        recommendation: {
          kicker: 'School Partnership · Full Track',
          title: '12-Week Structured AI Literacy Programme',
          summary:
            'A four-stage journey (Understand, Use, Create, Responsible AI) adapted to your timetable, ending with a student showcase.',
          primaryCta: 'Discuss School Partnership',
          drawerOptions: {
            track: 'school',
            schoolProgramme: '12-Week Structured AI Literacy Programme (Classes 8–10)',
            sourcePage: '/ (Track Selector)',
          },
          secondaryCta: 'See 12-Week Structure',
          secondaryHref: '/schools#curriculum',
        },
      },
      {
        id: 'teacher-parent',
        label: 'Align teachers & parents',
        hint: 'Safety, bias & integrity',
        recommendation: {
          kicker: 'School Partnership · Orientation',
          title: 'Teacher Orientation & Parent Awareness Session',
          summary:
            'Practical briefings on classroom AI guidelines, student data privacy, deepfakes, and encouraging honest learning habits.',
          primaryCta: 'Request a Briefing',
          drawerOptions: {
            track: 'school',
            schoolProgramme: 'Teacher Orientation & Parent Awareness Session',
            sourcePage: '/ (Track Selector)',
          },
          secondaryCta: 'Explore School Details',
          secondaryHref: '/schools',
        },
      },
    ],
  },
  {
    id: 'college_student',
    label: 'College Student',
    sublabel: 'Any stream or fresh graduate',
    icon: GraduationCap,
    goals: [
      {
        id: 'student-beginner',
        label: 'Start from zero (no coding)',
        hint: 'Study, prompts & verification',
        recommendation: {
          kicker: 'Offline Course · Beginner Level',
          title: 'AI Foundations & Practical Literacy',
          summary:
            'Build real confidence in plain English—learn prompt frameworks, active study workflows, and responsible fact-checking in Varanasi.',
          primaryCta: 'Ask About Beginner Batch',
          drawerOptions: {
            track: 'individual',
            courseSlug: 'ai-foundations-and-practical-literacy',
            enquiryType: 'course_admission',
            sourcePage: '/ (Track Selector)',
          },
          secondaryCta: 'View Syllabus',
          secondaryHref: '/courses/ai-foundations-and-practical-literacy',
        },
      },
      {
        id: 'student-builder',
        label: 'Build websites & workflows',
        hint: 'Hands-on no-code projects',
        recommendation: {
          kicker: 'Offline Course · Intermediate Level',
          title: 'Building With AI: No-Code Prototypes & Workflows',
          summary:
            'Move past basic chat prompts to design working educational web prototypes, clean data summaries, and repeatable workflows.',
          primaryCta: 'Ask About Intermediate Batch',
          drawerOptions: {
            track: 'individual',
            courseSlug: 'ai-builder-no-code-and-workflows',
            enquiryType: 'course_admission',
            sourcePage: '/ (Track Selector)',
          },
          secondaryCta: 'View Syllabus',
          secondaryHref: '/courses/ai-builder-no-code-and-workflows',
        },
      },
      {
        id: 'student-advanced',
        label: 'Build an applied capstone',
        hint: 'Systems, agents & evaluation',
        recommendation: {
          kicker: 'Offline Course · Advanced Level',
          title: 'Applied AI Systems, Agents & Capstone Studio',
          summary:
            'Mentor-guided studio track focused on structured multi-step workflows, grounding outputs in verified sources, and reliability checks.',
          primaryCta: 'Enquire for Capstone Studio',
          drawerOptions: {
            track: 'individual',
            courseSlug: 'applied-ai-systems-and-agentic-workflows',
            enquiryType: 'counselling_call',
            sourcePage: '/ (Track Selector)',
          },
          secondaryCta: 'View Syllabus',
          secondaryHref: '/courses/applied-ai-systems-and-agentic-workflows',
        },
      },
    ],
  },
  {
    id: 'professional',
    label: 'Professional',
    sublabel: 'Working, creator, or founder',
    icon: Briefcase,
    goals: [
      {
        id: 'pro-productivity',
        label: 'Save time on daily tasks',
        hint: 'Research, writing & clarity',
        recommendation: {
          kicker: 'Offline Course · Beginner Level',
          title: 'AI Foundations & Practical Literacy',
          summary:
            'Turn everyday reporting, meeting summaries, and research notes into structured, privacy-safe workflows you control.',
          primaryCta: 'Enquire for Upcoming Batch',
          drawerOptions: {
            track: 'individual',
            courseSlug: 'ai-foundations-and-practical-literacy',
            enquiryType: 'counselling_call',
            sourcePage: '/ (Track Selector)',
          },
          secondaryCta: 'View Syllabus',
          secondaryHref: '/courses/ai-foundations-and-practical-literacy',
        },
      },
      {
        id: 'pro-automation',
        label: 'Prototype & automate workflows',
        hint: 'No-code pages & data sheets',
        recommendation: {
          kicker: 'Offline Course · Intermediate Level',
          title: 'Building With AI: No-Code Prototypes & Workflows',
          summary:
            'Create practical web pages, clean spreadsheet insights, and multi-step workflows with clear human review checkpoints.',
          primaryCta: 'Enquire for Upcoming Batch',
          drawerOptions: {
            track: 'individual',
            courseSlug: 'ai-builder-no-code-and-workflows',
            enquiryType: 'counselling_call',
            sourcePage: '/ (Track Selector)',
          },
          secondaryCta: 'View Syllabus',
          secondaryHref: '/courses/ai-builder-no-code-and-workflows',
        },
      },
      {
        id: 'pro-systems',
        label: 'Design reliable AI systems',
        hint: 'Agents & evaluation rubrics',
        recommendation: {
          kicker: 'Offline Course · Advanced Level',
          title: 'Applied AI Systems, Agents & Capstone Studio',
          summary:
            'Build grounded domain assistants and structured automation blueprints tailored to real operational or community problems.',
          primaryCta: 'Book Counselling Call',
          drawerOptions: {
            track: 'individual',
            courseSlug: 'applied-ai-systems-and-agentic-workflows',
            enquiryType: 'counselling_call',
            sourcePage: '/ (Track Selector)',
          },
          secondaryCta: 'View Syllabus',
          secondaryHref: '/courses/applied-ai-systems-and-agentic-workflows',
        },
      },
    ],
  },
];

export function TrackSelector() {
  const { openDrawer } = useEnquiryDrawer();
  const [selectedRole, setSelectedRole] = useState<RoleId | null>(null);
  const [selectedGoalId, setSelectedGoalId] = useState<string | null>(null);

  const activeRole = ROLE_CONFIGS.find((r) => r.id === selectedRole) ?? null;
  const activeGoal = activeRole?.goals.find((g) => g.id === selectedGoalId) ?? null;

  function handleSelectRole(roleId: RoleId) {
    setSelectedRole(roleId);
    setSelectedGoalId(null);
  }

  function handleReset() {
    setSelectedRole(null);
    setSelectedGoalId(null);
  }

  const currentStep = !activeRole ? 1 : !activeGoal ? 2 : 3;

  return (
    <section
      id="track-finder"
      aria-labelledby="track-finder-heading"
      className="bg-brand-surface-alt border-b border-brand-border py-8 sm:py-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-brand-border rounded-2xl p-6 sm:p-8 shadow-sm">
          {/* Top bar: Heading + Step indicator + Reset */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-6 border-b border-slate-100">
            <div>
              <h2
                id="track-finder-heading"
                className="text-lg sm:text-xl font-bold text-brand-navy tracking-tight"
              >
                Which Track Fits Me?
              </h2>
              <p className="text-xs sm:text-sm text-brand-slate mt-0.5">
                Answer 2 quick questions to jump straight to the right programme.
              </p>
            </div>

            <div className="flex items-center gap-4 text-xs shrink-0">
              <div className="flex items-center gap-2 text-slate-500">
                <span className={currentStep === 1 ? 'font-semibold text-brand-primary' : 'text-slate-500'}>
                  1. Role
                </span>
                <span aria-hidden="true">·</span>
                <span className={currentStep === 2 ? 'font-semibold text-brand-primary' : 'text-slate-500'}>
                  2. Goal
                </span>
                <span aria-hidden="true">·</span>
                <span className={currentStep === 3 ? 'font-semibold text-brand-primary' : 'text-slate-500'}>
                  Match
                </span>
              </div>

              {selectedRole && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 text-xs font-medium text-brand-slate hover:text-brand-navy transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          {/* Step 1: Role Chooser */}
          <div>
            <p className="text-xs font-medium text-slate-500 mb-3">
              Step 1 · Choose who you are exploring for
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {ROLE_CONFIGS.map((role) => {
                const Icon = role.icon;
                const isSelected = selectedRole === role.id;
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => handleSelectRole(role.id)}
                    aria-pressed={isSelected}
                    className={`flex items-center gap-3.5 p-4 rounded-xl border text-left transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-brand-navy text-white border-brand-navy shadow-sm'
                        : 'bg-brand-surface-alt text-brand-ink border-brand-border hover:border-brand-primary/50 hover:bg-white'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        isSelected ? 'bg-brand-primary text-white' : 'bg-white border border-brand-border text-brand-primary'
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-sm font-bold leading-snug">{role.label}</span>
                      <span
                        className={`block text-xs mt-0.5 truncate ${
                          isSelected ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {role.sublabel}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Goal Chooser (reveals once Role is selected) */}
          {activeRole && (
            <div className="mt-6 pt-5 border-t border-slate-100">
              <p className="text-xs font-medium text-slate-500 mb-3">
                Step 2 · What is your main goal right now?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {activeRole.goals.map((goal) => {
                  const isSelected = selectedGoalId === goal.id;
                  return (
                    <button
                      key={goal.id}
                      type="button"
                      onClick={() => setSelectedGoalId(goal.id)}
                      aria-pressed={isSelected}
                      className={`p-4 rounded-xl border text-left transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? 'bg-brand-primary/8 text-brand-navy border-brand-primary'
                          : 'bg-white text-brand-ink border-brand-border hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <span className="block text-sm font-semibold leading-snug">{goal.label}</span>
                      <span className="block text-xs text-slate-500 mt-1">{goal.hint}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Instant Recommendation Result */}
          {activeGoal && (
            <div
              role="status"
              aria-live="polite"
              className="mt-6 bg-brand-navy text-white rounded-xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
            >
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-brand-accent-light mb-1">
                  Recommended Match · {activeGoal.recommendation.kicker}
                </p>
                <h3 className="text-lg sm:text-xl font-bold tracking-tight mb-1.5">
                  {activeGoal.recommendation.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {activeGoal.recommendation.summary}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => openDrawer(activeGoal.recommendation.drawerOptions)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-brand-primary rounded-lg hover:bg-brand-primary-hover transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>{activeGoal.recommendation.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <Link
                  to={activeGoal.recommendation.secondaryHref}
                  className="inline-flex items-center justify-center px-4 py-3 text-sm font-medium text-slate-200 border border-slate-700 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap"
                >
                  {activeGoal.recommendation.secondaryCta}
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
