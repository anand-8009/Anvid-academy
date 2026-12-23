import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  RefreshCw,
  FlaskConical,
  TrendingUp,
  Landmark,
  Store,
  Check,
  ShieldCheck,
} from 'lucide-react';

import { ACADEMY_CONFIG } from '../../data/academyConfig';
import { ResilientImage } from '../ui/ResilientImage';

type SubjectId = 'science' | 'commerce' | 'history' | 'local-business';

interface MiniProjectIdea {
  title: string;
  level: string;
  timeframe: string;
  audience: string;
  summary: string;
  output: string;
  steps: [string, string, string];
  verificationCheck: string;
  ctaLabel: string;
  ctaTo: string;
}

interface SubjectMeta {
  id: SubjectId;
  label: string;
  icon: typeof FlaskConical;
  image: string;
  accent: string;
  ideas: MiniProjectIdea[];
}

const SUBJECTS: SubjectMeta[] = [
  {
    id: 'science',
    label: 'Science',
    icon: FlaskConical,
    image: ACADEMY_CONFIG.assets.courseFoundations,
    accent: 'from-blue-500 to-cyan-500',
    ideas: [
      {
        title: 'Chapter-Based Active Recall Quiz Page',
        level: 'Beginner-Friendly',
        timeframe: '2 Lab Sessions',
        audience: 'Classes 8–10 & Science Teachers',
        summary:
          'Turn a single textbook chapter (such as Light, Electricity, or Cell Structure) into a simple, interactive self-test webpage where classmates answer concept questions and review short hints.',
        output: 'A clean one-page quiz prototype with 10 textbook-aligned questions and explanations.',
        steps: [
          'Pick key definitions and diagrams from your chapter notes first.',
          'Use structured prompts to draft varied MCQ and reasoning questions.',
          'Review every answer in class and assemble the quiz inside a simple no-code page.',
        ],
        verificationCheck:
          'Every formula, unit, and answer explanation is checked directly against NCERT textbook lines before sharing.',
        ctaLabel: 'Explore School Workshops',
        ctaTo: '/schools#enquiry',
      },
      {
        title: 'Everyday Physics Misconception Buster',
        level: 'Beginner-Friendly',
        timeframe: '1–2 Lab Sessions',
        audience: 'Students & Peer Study Groups',
        summary:
          'Build a visual comparison sheet explaining five common science myths (like “heavy objects fall faster” or “electricity gets used up in a wire”) using relatable daily examples.',
        output: 'A printable 2-page visual explainer or classroom poster presentation.',
        steps: [
          'Collect five confusing questions classmates actually get wrong in tests.',
          'Ask AI for everyday analogies tailored to your grade level.',
          'Refine the language and lay out side-by-side “Myth vs Reality” cards.',
        ],
        verificationCheck:
          'Verify diagrams and definitions with your subject teacher so analogies do not introduce subtle errors.',
        ctaLabel: 'Explore School Workshops',
        ctaTo: '/schools#enquiry',
      },
      {
        title: 'Local Air & Water Observation Log',
        level: 'Intermediate',
        timeframe: '2–3 Lab Sessions',
        audience: 'Science Clubs & College Students',
        summary:
          'Record simple weekly observations from home or campus—like water hardness notes, plant growth, or weather patterns—and use AI-assisted spreadsheets to organize trends and graphs.',
        output: 'A structured observation sheet with charts and a concise student findings brief.',
        steps: [
          'Collect your own real measurements in a clean table over one week.',
          'Structure prompts to spot simple patterns, averages, and missing entries.',
          'Turn the final verified table into readable charts for a showcase talk.',
        ],
        verificationCheck:
          'Confirm every calculated average and chart label matches the raw spreadsheet numbers manually.',
        ctaLabel: 'See Beginner AI Course',
        ctaTo: '/courses/ai-foundations-and-practical-literacy#course-enquiry',
      },
    ],
  },
  {
    id: 'commerce',
    label: 'Commerce',
    icon: TrendingUp,
    image: ACADEMY_CONFIG.assets.offlineLab,
    accent: 'from-emerald-500 to-teal-500',
    ideas: [
      {
        title: 'Personal Monthly Budget & Expense Tracker',
        level: 'Beginner-Friendly',
        timeframe: '2 Lab Sessions',
        audience: 'Commerce Students & Fresh Graduates',
        summary:
          'Design a realistic sample student budget spreadsheet covering travel, books, snacks, and savings goals—then practice summarizing spending habits without uploading real bank details.',
        output: 'A categorized budget sheet with automated totals and a 1-page savings summary.',
        steps: [
          'Create fictional sample expense rows for a typical month in Varanasi.',
          'Design prompt templates to categorize items and suggest savings trade-offs.',
          'Build clear formulas and chart snapshots in your spreadsheet.',
        ],
        verificationCheck:
          'Always use mock sample figures during class exercises—never paste personal bank statements or account numbers.',
        ctaLabel: 'See Beginner AI Course',
        ctaTo: '/courses/ai-foundations-and-practical-literacy#course-enquiry',
      },
      {
        title: 'Product Pricing & Margin Comparison Brief',
        level: 'Intermediate',
        timeframe: '2 Lab Sessions',
        audience: 'B.Com / BBA Students & Founders',
        summary:
          'Compare two realistic small-product ideas (like handmade stationery or snack packs) by mapping unit costs, packaging, delivery, and break-even quantities in a clear decision memo.',
        output: 'A structured 1-page pricing worksheet plus a short presentation summary.',
        steps: [
          'List estimated material, packaging, and local delivery costs yourself.',
          'Use structured prompts to test “what-if” scenarios for bulk orders.',
          'Check break-even math and format the recommendation cleanly.',
        ],
        verificationCheck:
          'Re-calculate profit margins and break-even units using spreadsheet formulas rather than trusting text summaries.',
        ctaLabel: 'See Intermediate Track',
        ctaTo: '/courses/ai-builder-no-code-and-workflows#course-enquiry',
      },
      {
        title: 'Business Concept Case-Study Deck',
        level: 'Beginner-Friendly',
        timeframe: '1–2 Lab Sessions',
        audience: 'Commerce Classrooms & Seminar Prep',
        summary:
          'Break down how a familiar Indian retail or tea brand serves customers—mapping strengths, risks, and customer segments into a crisp 6-slide classroom deck.',
        output: 'A focused 6-slide case study outline with speaker notes and discussion questions.',
        steps: [
          'Draft your own core thesis and key facts before prompting.',
          'Use AI to organize slides logically and tighten wordy bullet points.',
          'Add one critical counter-argument or risk slide for balanced analysis.',
        ],
        verificationCheck:
          'Cross-check revenue figures, founding years, and market claims against public annual reports or reputable news.',
        ctaLabel: 'See Beginner AI Course',
        ctaTo: '/courses/ai-foundations-and-practical-literacy#course-enquiry',
      },
    ],
  },
  {
    id: 'history',
    label: 'History',
    icon: Landmark,
    image: ACADEMY_CONFIG.assets.aboutVaranasi,
    accent: 'from-amber-500 to-orange-500',
    ideas: [
      {
        title: 'Varanasi Heritage Walking Guide Prototype',
        level: 'Beginner-Friendly',
        timeframe: '2–3 Lab Sessions',
        audience: 'School Students & Humanities Learners',
        summary:
          'Plan a clean informational webpage highlighting 5–6 historic ghats, literary figures, or craft traditions of Varanasi with timeline notes, visitor etiquette, and student-written reflections.',
        output: 'A readable multi-section heritage guide prototype suitable for school showcases.',
        steps: [
          'Research dates and cultural context from verified books or museum notes.',
          'Structure summaries cleanly for young visitors or out-of-town guests.',
          'Build a simple informational layout with clear headings and map notes.',
        ],
        verificationCheck:
          'Fact-check every century, dynasty, and local legend against standard historical references so myths are labelled clearly.',
        ctaLabel: 'Explore School Workshops',
        ctaTo: '/schools#enquiry',
      },
      {
        title: 'Interactive Event Timeline Builder',
        level: 'Beginner-Friendly',
        timeframe: '1–2 Lab Sessions',
        audience: 'Classes 8–10 & History Teachers',
        summary:
          'Transform a dense textbook chapter (like the Indian National Movement) into a chronological cause-and-effect timeline showing what triggered each milestone and why it mattered.',
        output: 'A clean vertical timeline study sheet linking dates, key people, and outcomes.',
        steps: [
          'List mandatory chapter dates and events from your syllabus first.',
          'Ask AI to organize concise “Cause → Event → Outcome” summaries.',
          'Review tone and sequence before printing as a class revision guide.',
        ],
        verificationCheck:
          'Double-check exact years and participant names against NCERT history chapters—language models often swap nearby dates.',
        ctaLabel: 'Explore School Workshops',
        ctaTo: '/schools#enquiry',
      },
      {
        title: 'Compare Two Historical Perspectives Brief',
        level: 'Intermediate',
        timeframe: '2 Lab Sessions',
        audience: 'College Humanities & Debate Clubs',
        summary:
          'Draft a balanced 2-column comparison showing how two groups (for example, artisans vs factory owners during industrialisation) experienced the same historical turning point differently.',
        output: 'A structured perspective comparison sheet with three classroom debate prompts.',
        steps: [
          'Select two distinct viewpoints supported by your course readings.',
          'Use role-neutral prompts to avoid one-sided or biased phrasing.',
          'Edit outputs into crisp comparisons with source citations.',
        ],
        verificationCheck:
          'Remove anachronistic claims and label generated dialogue or quotes clearly as illustrative, never as primary quotes.',
        ctaLabel: 'See Beginner AI Course',
        ctaTo: '/courses/ai-foundations-and-practical-literacy#course-enquiry',
      },
    ],
  },
  {
    id: 'local-business',
    label: 'Local Business',
    icon: Store,
    image: ACADEMY_CONFIG.assets.projectCreative,
    accent: 'from-violet-500 to-fuchsia-500',
    ideas: [
      {
        title: 'Simple Showcase Website for a Local Shop',
        level: 'Intermediate',
        timeframe: '2–3 Lab Sessions',
        audience: 'Entrepreneurs, Students & Creators',
        summary:
          'Prototype a clean, mobile-friendly informational page for a fictional or family-run Varanasi business—such as a bookstore, coaching centre, bakery, or handicraft workshop.',
        output: 'A working single-page web prototype with services, FAQs, and enquiry callouts.',
        steps: [
          'Write down the real services, hours, and top five customer questions first.',
          'Structure clear, plain-language copy without exaggerated sales hype.',
          'Assemble and test the layout on both laptop and phone widths.',
        ],
        verificationCheck:
          'Ensure addresses, prices, and product descriptions reflect real facts and never publish placeholder text as live claims.',
        ctaLabel: 'See Intermediate Track',
        ctaTo: '/courses/ai-builder-no-code-and-workflows#course-enquiry',
      },
      {
        title: 'Bilingual Customer FAQ & WhatsApp Reply Kit',
        level: 'Beginner-Friendly',
        timeframe: '1–2 Lab Sessions',
        audience: 'Shop Owners & Operations Staff',
        summary:
          'Turn the 10 most frequent customer messages (directions, timings, bulk orders, delivery estimates) into polite, reusable reply templates in clear English and Hinglish/Hindi.',
        output: 'A copy-ready FAQ sheet and polite quick-reply bank reviewed by the owner.',
        steps: [
          'Collect common everyday questions customers actually ask.',
          'Draft concise, warm response templates tailored to local tone.',
          'Review every line manually to ensure natural phrasing and accuracy.',
        ],
        verificationCheck:
          'Remove customer phone numbers or private order details before drafting prompts, and review return/price policies personally.',
        ctaLabel: 'See Beginner AI Course',
        ctaTo: '/courses/ai-foundations-and-practical-literacy#course-enquiry',
      },
      {
        title: 'Festival Campaign & Catalogue Planner',
        level: 'Beginner-Friendly',
        timeframe: '2 Lab Sessions',
        audience: 'Local Retailers & Freelancers',
        summary:
          'Plan a 3-week seasonal catalogue outline for a local craft or sweets business—mapping key messages, photo shot checklists, and simple inquiry posts before busy festival periods.',
        output: 'A 3-week content calendar table plus a DIY product photography checklist.',
        steps: [
          'List your hero products, stock limits, and key delivery dates first.',
          'Use structured prompts to map calm, helpful posts instead of generic spam.',
          'Pair each post slot with a real photo idea you can shoot on a phone.',
        ],
        verificationCheck:
          'Verify all offer dates, stock quantities, and disclaimer wording before posting publicly to customers.',
        ctaLabel: 'See Intermediate Track',
        ctaTo: '/courses/ai-builder-no-code-and-workflows#course-enquiry',
      },
    ],
  },
];

export function ProjectIdeaGenerator() {
  const [activeSubjectId, setActiveSubjectId] = useState<SubjectId>('science');
  const [ideaIndex, setIdeaIndex] = useState<Record<SubjectId, number>>({
    science: 0,
    commerce: 0,
    history: 0,
    'local-business': 0,
  });

  const activeSubject = SUBJECTS.find((s) => s.id === activeSubjectId) ?? SUBJECTS[0];
  const currentIdx = ideaIndex[activeSubject.id] % activeSubject.ideas.length;
  const currentIdea = activeSubject.ideas[currentIdx];

  const handleSubjectChange = (id: SubjectId) => {
    setActiveSubjectId(id);
  };

  const handleNextIdea = () => {
    setIdeaIndex((prev) => ({
      ...prev,
      [activeSubject.id]: (prev[activeSubject.id] + 1) % activeSubject.ideas.length,
    }));
  };

  return (
    <section
      id="project-idea-generator"
      aria-labelledby="project-idea-heading"
      className="py-20 bg-brand-surface-alt border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl mx-auto text-center mb-10">
          <p className="text-xs font-semibold tracking-wider uppercase text-brand-primary mb-2">
            Try It Now
          </p>
          <h2
            id="project-idea-heading"
            className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight text-balance mb-3"
          >
            See what you could actually build in our lab.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Pick a subject below to explore a concrete, mentor-guided mini-project students and
            teachers can create without prior coding experience.
          </p>
        </div>

        {/* Interactive Subject Selector Tabs */}
        <div className="flex justify-center mb-8">
          <div
            role="group"
            aria-label="Choose a subject"
            className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 bg-white border border-slate-200 rounded-2xl shadow-sm"
          >
            {SUBJECTS.map((subject) => {
              const Icon = subject.icon;
              const isActive = subject.id === activeSubjectId;
              return (
                <button
                  key={subject.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleSubjectChange(subject.id)}
                  className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-brand-navy text-white shadow-sm'
                      : 'text-slate-600 hover:text-brand-navy hover:bg-brand-surface-alt'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{subject.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Generated Mini-Project Card */}
        <div
          aria-live="polite"
          className="max-w-5xl mx-auto bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Primary Project Brief */}
            <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 mb-3">
                  <p>
                    <span className="font-semibold text-brand-primary">{activeSubject.label}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{currentIdea.level}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{currentIdea.timeframe}</span>
                  </p>
                  <span className="font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap">
                    Idea {currentIdx + 1} of {activeSubject.ideas.length}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-brand-navy tracking-tight text-balance mb-3">
                  {currentIdea.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                  {currentIdea.summary}
                </p>

                <div className="pt-5 border-t border-slate-200 space-y-2 text-sm">
                  <p className="text-xs font-semibold text-slate-500">What You Finish With</p>
                  <p className="font-medium text-brand-navy leading-relaxed">{currentIdea.output}</p>
                  <p className="text-xs text-slate-500 pt-1">
                    Best suited for: <span className="text-slate-700 font-medium">{currentIdea.audience}</span>
                  </p>
                </div>
              </div>

              <div className="pt-7 mt-7 border-t border-slate-200 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleNextIdea}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-brand-navy bg-brand-surface-alt border border-slate-300 rounded-xl hover:bg-slate-100 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4 text-brand-primary" aria-hidden="true" />
                  <span>Try Another Idea</span>
                </button>

                <Link
                  to={currentIdea.ctaTo}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-brand-primary rounded-xl hover:bg-brand-primary-hover transition-colors whitespace-nowrap"
                >
                  <span>{currentIdea.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right Photo-Backed 3-Step Lab Plan & Verification Check */}
            <div className="lg:col-span-5 bg-brand-navy text-white flex flex-col justify-between overflow-hidden">
              <div className="relative aspect-[16/9] overflow-hidden bg-slate-900">
                <ResilientImage
                  src={activeSubject.image}
                  alt={`${activeSubject.label} AI mini-project visual preview`}
                  fallbackTitle={activeSubject.label}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/30 to-transparent" />
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r ${activeSubject.accent} text-white text-xs font-bold absolute top-4 left-4 shadow-md`}
                >
                  {activeSubject.label} Lab Build
                </span>
              </div>

              <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                <div>
                  <p className="text-xs font-semibold text-blue-300 mb-4">
                    3 Steps in the Lab
                  </p>
                  <ol className="space-y-3.5">
                    {currentIdea.steps.map((step, idx) => (
                      <li key={step} className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-300 font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <p className="text-sm text-slate-100 leading-snug">{step}</p>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="pt-4 border-t border-slate-800 space-y-1.5">
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                    <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Safety &amp; Accuracy Check</span>
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-300 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{currentIdea.verificationCheck}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-5 text-center text-xs text-slate-500">
          Curated sample mini-projects showing our hands-on teaching approach.{' '}
          <Link
            to="/projects"
            className="font-semibold text-brand-primary hover:text-brand-primary-hover underline underline-offset-2"
          >
            Browse full conceptual examples
          </Link>
        </p>
      </div>
    </section>
  );
}
