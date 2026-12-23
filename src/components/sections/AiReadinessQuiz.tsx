import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, RotateCcw } from 'lucide-react';
import { BRAND } from '../../config/brand';
import {
  useEnquiryDrawer,
  type OpenEnquiryDrawerOptions,
} from '../../context/EnquiryDrawerContext';

interface QuizOption {
  id: string;
  label: string;
  detail: string;
  points: number;
  intent?: 'school' | 'parent' | 'individual';
}

interface QuizQuestion {
  id: string;
  prompt: string;
  options: QuizOption[];
}

const QUESTIONS: QuizQuestion[] = [
  {
    id: 'usage',
    prompt: 'How are you (or your child) using AI tools today?',
    options: [
      {
        id: 'never',
        label: 'Haven’t started yet or only tried once',
        detail: 'Curious, but unsure where to begin safely',
        points: 0,
      },
      {
        id: 'basic',
        label: 'Typing short one-line questions for answers',
        detail: 'Used occasionally for homework, emails, or quick ideas',
        points: 1,
      },
      {
        id: 'regular',
        label: 'Using AI weekly for writing, study, or office work',
        detail: 'Want structured workflows instead of trial and error',
        points: 2,
      },
      {
        id: 'building',
        label: 'Already comfortable with prompts and want to build',
        detail: 'Ready for no-code web apps, data tools, or agents',
        points: 3,
      },
    ],
  },
  {
    id: 'verification',
    prompt: 'When an AI tool gives a confident answer with dates or formulas, what happens next?',
    options: [
      {
        id: 'trust',
        label: 'Usually assume it is accurate as written',
        detail: 'Hard to tell when AI invents details',
        points: 0,
      },
      {
        id: 'skim',
        label: 'Read it quickly and copy the useful parts',
        detail: 'Works sometimes, but lacks a clear checking habit',
        points: 1,
      },
      {
        id: 'verify',
        label: 'Cross-check key facts against textbooks or primary sources',
        detail: 'Good instinct — ready to add prompt boundaries',
        points: 2,
      },
      {
        id: 'rubric',
        label: 'Give strict rules, ask for citations, and test edge cases',
        detail: 'Strong critical thinking foundation already in place',
        points: 3,
      },
    ],
  },
  {
    id: 'goal',
    prompt: 'Which outcome matters most over the next 8 to 12 weeks?',
    options: [
      {
        id: 'parent-child',
        label: 'Safe, non-copying study habits for my child',
        detail: 'Exam clarity, privacy awareness, and real thinking',
        points: 0,
        intent: 'parent',
      },
      {
        id: 'school-campus',
        label: 'Structured AI literacy for our school students & teachers',
        detail: 'Classes 8–10 workshops or adaptable 12-week model',
        points: 1,
        intent: 'school',
      },
      {
        id: 'study-work',
        label: 'Practical AI fluency for college or everyday work',
        detail: 'Structured prompts, clean research, and presentations',
        points: 1,
        intent: 'individual',
      },
      {
        id: 'build-tools',
        label: 'Shipping real no-code websites, workflows, or AI agents',
        detail: 'Portfolio-ready builds with live mentor reviews',
        points: 3,
        intent: 'individual',
      },
    ],
  },
  {
    id: 'comfort',
    prompt: 'How comfortable are you with technical tools or spreadsheets?',
    options: [
      {
        id: 'none',
        label: 'Complete beginner — prefer plain English, zero coding',
        detail: 'Step-by-step live guidance works best',
        points: 0,
      },
      {
        id: 'everyday',
        label: 'Comfortable with everyday apps, slides, and documents',
        detail: 'Ready for structured workflows and guided prototypes',
        points: 1,
      },
      {
        id: 'tools',
        label: 'Comfortable organizing spreadsheets, forms, or web tools',
        detail: 'Great fit for no-code builds and automation',
        points: 2,
      },
      {
        id: 'systems',
        label: 'Enjoy designing multi-step systems and evaluating quality',
        detail: 'Ready for applied AI systems and capstone work',
        points: 3,
      },
    ],
  },
];

interface PlacementResult {
  stageLabel: string;
  headline: string;
  summary: string;
  focusPoints: [string, string];
  recommendedTrack: string;
  primaryCta: string;
  secondaryCta: string;
  secondaryHref: string;
  drawerOptions: OpenEnquiryDrawerOptions;
}

function evaluatePlacement(answers: Record<string, QuizOption>): PlacementResult {
  const goalOption = answers.goal;
  const totalScore = Object.values(answers).reduce((sum, opt) => sum + opt.points, 0);

  if (goalOption?.intent === 'school') {
    return {
      stageLabel: 'Institutional Track · School Readiness',
      headline: 'Start with a Campus Briefing or Introductory Workshop',
      summary:
        'The fastest way to build faculty confidence and parent trust is a focused 90-minute starter session before mapping a 12-week Classes 8–10 timetable.',
      focusPoints: [
        'Align teachers and parents on non-copying academic integrity standards first.',
        'Co-design an age-appropriate schedule that fits existing lab periods cleanly.',
      ],
      recommendedTrack: 'School Partnership Programme (Classes 8–10+)',
      primaryCta: 'Book a 20-Min School Briefing',
      secondaryCta: 'Open 2-Page School PDF',
      secondaryHref: '/brochure/school-overview',
      drawerOptions: {
        track: 'school',
        schoolProgramme: 'Introductory AI Awareness Workshop',
        defaultMessage:
          'Completed the AI Readiness Check — interested in exploring a starter AI workshop or 12-week module for our school.',
        sourcePage: '/ (AI Readiness Quiz · School)',
      },
    };
  }

  const isParent = goalOption?.intent === 'parent';

  if (totalScore <= 4 || isParent) {
    return {
      stageLabel: 'Stage 1 · AI Explorer',
      headline: 'Build Clear, Responsible Foundations First',
      summary: isParent
        ? `Your priority is helping your child use AI to think sharper—not copy shortcuts. Our small-batch ${BRAND.identity.city} lab teaches plain-English prompt clarity, textbook verification, and privacy habits from day one.`
        : `You don’t need a coding background to get strong results. Starting with structured prompting, fact-checking, and everyday study or work workflows will build lasting confidence fast.`,
      focusPoints: [
        'Replace vague one-line questions with the 4-part Context, Role, Task, and Boundaries method.',
        'Build a daily fact-checking and privacy habit before moving to complex apps.',
      ],
      recommendedTrack: 'AI Foundations & Practical Literacy (Beginner)',
      primaryCta: isParent ? 'Book Free Parent Demo & Call' : 'Book Free Demo Lab Seat',
      secondaryCta: 'View Beginner Syllabus',
      secondaryHref: '/courses/ai-foundations-and-practical-literacy',
      drawerOptions: {
        track: 'individual',
        courseSlug: 'ai-foundations-and-practical-literacy',
        enquiryType: 'counselling_call',
        learnerProfile: isParent
          ? 'Parent / Guardian Enquiring for Learner'
          : 'Beginner (No Tech Background)',
        defaultMessage: `AI Readiness Check placement: Stage 1 (AI Explorer). Interested in a free demo session and upcoming Beginner batch details in ${BRAND.identity.city}.`,
        sourcePage: '/ (AI Readiness Quiz · Stage 1)',
      },
    };
  }

  if (totalScore <= 8) {
    return {
      stageLabel: 'Stage 2 · Guided Practitioner',
      headline: 'Move From Chat Prompts to Working Prototypes',
      summary:
        'You already know the basics of prompting. The biggest leap now is combining AI with no-code web tools, structured spreadsheet workflows, and live mentor reviews to ship real projects.',
      focusPoints: [
        'Turn repetitive study, business, or research tasks into repeatable multi-step templates.',
        'Build and publish a clean no-code web tool or interactive resource in class.',
      ],
      recommendedTrack: 'Building With AI: No-Code Prototypes & Workflows (Intermediate)',
      primaryCta: 'Enquire for Intermediate Batch',
      secondaryCta: 'View Intermediate Syllabus',
      secondaryHref: '/courses/ai-builder-no-code-and-workflows',
      drawerOptions: {
        track: 'individual',
        courseSlug: 'ai-builder-no-code-and-workflows',
        enquiryType: 'counselling_call',
        learnerProfile: 'College Student',
        defaultMessage: `AI Readiness Check placement: Stage 2 (Guided Practitioner). Interested in upcoming Intermediate No-Code & Workflows batch details.`,
        sourcePage: '/ (AI Readiness Quiz · Stage 2)',
      },
    };
  }

  return {
    stageLabel: 'Stage 3 · Applied AI Builder',
    headline: 'Design Grounded Systems & Ship a Capstone',
    summary:
      'You already practice strong prompting and verification habits. You are ready for our mentor-guided capstone studio focused on structured AI agents, domain knowledge grounding, and reliability testing.',
    focusPoints: [
      'Design grounded workflows tied to verified local or subject-specific documents.',
      'Test failure modes, guardrails, and output quality with structured evaluation rubrics.',
    ],
    recommendedTrack: 'Applied AI Systems, Agents & Capstone Studio (Advanced)',
    primaryCta: 'Book Capstone Counselling Call',
    secondaryCta: 'View Advanced Syllabus',
    secondaryHref: '/courses/applied-ai-systems-and-agentic-workflows',
    drawerOptions: {
      track: 'individual',
      courseSlug: 'applied-ai-systems-and-agentic-workflows',
      enquiryType: 'counselling_call',
      learnerProfile: 'Early-Career Professional / Entrepreneur',
      defaultMessage:
        'AI Readiness Check placement: Stage 3 (Applied AI Builder). Interested in the Advanced Applied AI Systems & Capstone Studio track.',
      sourcePage: '/ (AI Readiness Quiz · Stage 3)',
    },
  };
}

export function AiReadinessQuiz() {
  const { openDrawer } = useEnquiryDrawer();
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, QuizOption>>({});

  const isComplete = stepIndex >= QUESTIONS.length;
  const activeQuestion = QUESTIONS[stepIndex];
  const placement = isComplete ? evaluatePlacement(answers) : null;

  function handleChooseOption(option: QuizOption) {
    if (!activeQuestion) return;
    setAnswers((prev) => ({ ...prev, [activeQuestion.id]: option }));
    setStepIndex((prev) => prev + 1);
  }

  function handleBack() {
    setStepIndex((prev) => Math.max(0, prev - 1));
  }

  function handleRestart() {
    setAnswers({});
    setStepIndex(0);
  }

  return (
    <section
      id="readiness-check"
      aria-labelledby="readiness-check-heading"
      className="py-16 lg:py-20 bg-white border-b border-brand-border"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-brand-primary mb-2">
              60-Second Self-Check · Plain-English Placement
            </p>
            <h2
              id="readiness-check-heading"
              className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight text-balance"
            >
              Where should you start with AI?
            </h2>
          </div>
          <p className="text-sm text-brand-slate max-w-sm">
            Answer four practical questions to see your current stage and the exact {BRAND.identity.city} track that fits.
          </p>
        </div>

        <div className="bg-brand-surface-alt border border-brand-border rounded-2xl p-6 sm:p-8">
          {!isComplete && activeQuestion ? (
            <div>
              {/* Unboxed progress metadata + hairline progress bar */}
              <div className="flex items-center justify-between gap-4 text-xs text-slate-500 mb-3">
                <div className="flex items-center gap-2 font-medium">
                  <span className="font-mono tabular-nums text-brand-navy font-semibold">
                    Question {stepIndex + 1} of {QUESTIONS.length}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Takes under a minute</span>
                </div>
                {stepIndex > 0 && (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex items-center gap-1 font-medium text-brand-slate hover:text-brand-navy transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Previous</span>
                  </button>
                )}
              </div>

              <div className="h-1 w-full bg-slate-200 rounded-full overflow-hidden mb-7">
                <div
                  className="h-full bg-brand-primary transition-transform duration-200 origin-left"
                  style={{
                    transform: `scaleX(${(stepIndex + 1) / QUESTIONS.length})`,
                  }}
                />
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-brand-navy tracking-tight mb-5 text-balance">
                {activeQuestion.prompt}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {activeQuestion.options.map((option) => {
                  const selectedPreviously = answers[activeQuestion.id]?.id === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => handleChooseOption(option)}
                      className={`group text-left p-5 rounded-xl border transition-all duration-150 cursor-pointer flex items-start justify-between gap-4 ${
                        selectedPreviously
                          ? 'bg-brand-navy text-white border-brand-navy'
                          : 'bg-white text-brand-ink border-brand-border hover:border-brand-primary'
                      }`}
                    >
                      <div>
                        <span className="block text-sm sm:text-base font-semibold leading-snug">
                          {option.label}
                        </span>
                        <span
                          className={`block text-xs mt-1.5 leading-relaxed ${
                            selectedPreviously ? 'text-slate-300' : 'text-brand-slate'
                          }`}
                        >
                          {option.detail}
                        </span>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 shrink-0 mt-1 transition-transform group-hover:translate-x-0.5 ${
                          selectedPreviously
                            ? 'text-brand-accent-light'
                            : 'text-slate-400 group-hover:text-brand-primary'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            placement && (
              <div role="status" aria-live="polite" className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-brand-border">
                  <div>
                    <p className="text-xs font-semibold text-brand-primary">
                      {placement.stageLabel}
                    </p>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight mt-1">
                      {placement.headline}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-slate hover:text-brand-navy transition-colors cursor-pointer whitespace-nowrap self-start sm:self-center"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Retake Check</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-7 space-y-4">
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      {placement.summary}
                    </p>
                    <div className="space-y-2.5 pt-1">
                      <p className="text-xs font-semibold text-brand-navy">
                        What to focus on next
                      </p>
                      <ul className="space-y-2 text-sm text-slate-700">
                        {placement.focusPoints.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <Check
                              className="w-4 h-4 text-brand-primary shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="lg:col-span-5 bg-brand-navy text-white rounded-xl p-6 space-y-4">
                    <div>
                      <p className="text-xs font-medium text-brand-accent-light">
                        Recommended Starting Track
                      </p>
                      <p className="text-base sm:text-lg font-bold text-white mt-1 leading-snug">
                        {placement.recommendedTrack}
                      </p>
                    </div>
                    <div className="flex flex-col gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => openDrawer(placement.drawerOptions)}
                        className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 text-sm font-semibold text-white bg-brand-primary rounded-lg hover:bg-brand-primary-hover transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>{placement.primaryCta}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <Link
                        to={placement.secondaryHref}
                        className="inline-flex items-center justify-center w-full px-4 py-2.5 text-xs font-semibold text-slate-200 border border-slate-700 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap"
                      >
                        {placement.secondaryCta}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
