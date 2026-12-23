import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, AlertTriangle, CheckCircle2, Layers } from 'lucide-react';
import { BRAND } from '../../config/brand';

interface PromptScenario {
  id: string;
  label: string;
  audience: string;
  contextNote: string;
  weak: {
    prompt: string;
    outputTitle: string;
    outputBody: string[];
    issues: string[];
  };
  structured: {
    parts: { label: string; text: string }[];
    outputTitle: string;
    outputBody: string[];
    whyItWorks: string[];
  };
}

const SCENARIOS: PromptScenario[] = [
  {
    id: 'exam-revision',
    label: 'Exam Revision',
    audience: 'Students · Classes 8–12 & College',
    contextNote: 'Preparing for a Science or Economics test without blindly copying notes.',
    weak: {
      prompt: 'Explain electricity.',
      outputTitle: 'Generic Textbook Paragraph',
      outputBody: [
        'Electricity is the set of physical phenomena associated with the presence and motion of matter that has an electric charge. It includes lightning, static electricity, and electric currents...',
      ],
      issues: [
        'Too broad—no grade level or syllabus focus',
        'Passive wall of text with zero active recall',
        'No check for common exam mistakes',
      ],
    },
    structured: {
      parts: [
        { label: 'Context', text: 'I am a Class 10 student revising Current Electricity for a class test tomorrow.' },
        { label: 'Role', text: 'Act as a patient science tutor using simple everyday examples.' },
        { label: 'Task', text: 'Compare voltage, current, and resistance in a 3-row table using a water-pipe analogy, then ask me 3 short self-test questions.' },
        { label: 'Boundaries', text: 'Do not reveal the answers yet. Keep explanations under 120 words and flag any formulas I should verify in my NCERT textbook.' },
      ],
      outputTitle: 'Focused Study Guide + Self-Test',
      outputBody: [
        'Water-Pipe Comparison: Voltage = water pressure pushing flow · Current = amount of water flowing · Resistance = narrow pipe slowing flow.',
        'Self-Test: (1) If resistance doubles at constant voltage, what happens to current? (2) Which unit measures charge flow per second? (3) Why do thick wires heat less?',
        'Textbook Check: Confirm exact SI unit symbols and Ohm’s Law formula (V = I × R) against your class notes.',
      ],
      whyItWorks: [
        'Active recall questions instead of passive reading',
        'Clear analogy built specifically for Class 10 level',
        'Built-in reminder to cross-check official textbook',
      ],
    },
  },
  {
    id: 'school-project',
    label: 'School Project',
    audience: 'Schools & Student Teams',
    contextNote: 'Turning a vague science or social-studies project brief into a clear plan.',
    weak: {
      prompt: 'Give me an idea for a water conservation project.',
      outputTitle: 'Overused Generic List',
      outputBody: [
        '1. Save water while brushing teeth. 2. Fix leaky taps. 3. Rainwater harvesting model. 4. Make a poster saying "Save Water, Save Earth." 5. Spread awareness in school.',
      ],
      issues: [
        'Repeats clichés every other team already picks',
        'No materials list, time limit, or steps',
        'Does not help students measure real impact',
      ],
    },
    structured: {
      parts: [
        { label: 'Context', text: 'Our team of 4 Class 9 students in Varanasi has 2 weeks for a school exhibition project on water conservation.' },
        { label: 'Role', text: 'Act as a practical project mentor guiding beginner students.' },
        { label: 'Task', text: 'Suggest 1 realistic campus water-audit project using only notebooks and phone timers. Outline Week 1 and Week 2 milestones plus a simple chart idea.' },
        { label: 'Boundaries', text: 'Avoid expensive hardware or complex coding. Include one privacy note about not photographing students without permission.' },
      ],
      outputTitle: 'Actionable 2-Week Exhibition Plan',
      outputBody: [
        'Project: "Campus Tap & Tank Loss Audit" — measure dripping taps over 60 seconds with a measuring cup and calculate estimated daily water waste.',
        'Week 1: Map taps across 2 blocks, record 3 timed readings per tap, verify math in a spreadsheet. Week 2: Draw a bar chart comparing blocks and present low-cost washer-fix recommendations.',
        'Safety Note: Record only location labels (e.g., Floor 1 West) — never include student photos or personal details.',
      ],
      whyItWorks: [
        'Uses real local measurements instead of copied posters',
        'Sized realistically for a 4-student team in 2 weeks',
        'Integrates data ethics and privacy habits naturally',
      ],
    },
  },
  {
    id: 'office-email',
    label: 'Office Email',
    audience: 'Graduates & Professionals',
    contextNote: 'Drafting a crisp follow-up email that sounds human and respects confidentiality.',
    weak: {
      prompt: 'Write an email to follow up on my workshop proposal.',
      outputTitle: 'Robotic, Wordy Template',
      outputBody: [
        'Dear Sir/Madam, I hope this email finds you well in this dynamic era. I am writing to kindly follow up on the transformative proposal I sent earlier. Please revert at your earliest convenience. Thanking you in anticipation.',
      ],
      issues: [
        'Stiff phrases like "I hope this email finds you well"',
        'No specific action or easy time slots for the reader',
        'Sounds obviously copy-pasted and impersonal',
      ],
    },
    structured: {
      parts: [
        { label: 'Context', text: 'I emailed a school principal in Varanasi 5 days ago proposing a 90-minute introductory AI awareness workshop for teachers.' },
        { label: 'Role', text: 'Write as a respectful, straightforward education coordinator.' },
        { label: 'Task', text: 'Draft a polite follow-up email asking for a brief 15-minute call next week to see if the topic fits their academic calendar.' },
        { label: 'Boundaries', text: 'Keep it under 85 words. Plain, warm English. Do not use buzzwords like "synergy" or "revolutionary". Use [Bracketed Placeholders] instead of inventing dates.' },
      ],
      outputTitle: 'Crisp, Ready-to-Review Follow-Up',
      outputBody: [
        'Subject: Quick follow-up — 90-minute AI awareness workshop for faculty',
        'Dear [Principal Name], I wanted to briefly check in on the workshop outline I shared on [Date Sent]. If a practical 90-minute session on classroom AI literacy and student safety could be useful for your teachers this term, I would be happy to walk you through it on a 15-minute call.',
        'Would [Option A] or [Option B] work for you? Warm regards, [Your Name].',
      ],
      whyItWorks: [
        'Respects a busy reader’s time in under 85 words',
        'Uses placeholders so no private data or fake dates slip in',
        'Natural, credible tone with one clear next step',
      ],
    },
  },
];

type ViewMode = 'compare' | 'weak' | 'structured';

export function PromptComparisonDemo() {
  const [selectedId, setSelectedId] = useState<string>(SCENARIOS[0].id);
  const [viewMode, setViewMode] = useState<ViewMode>('compare');

  const scenario = SCENARIOS.find((item) => item.id === selectedId) ?? SCENARIOS[0];

  const showWeak = viewMode === 'compare' || viewMode === 'weak';
  const showStructured = viewMode === 'compare' || viewMode === 'structured';

  return (
    <section
      id="prompt-demo"
      aria-labelledby="prompt-demo-heading"
      className="py-20 bg-brand-surface border-b border-brand-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-10">
          <p className="text-xs font-semibold tracking-wider uppercase text-brand-primary mb-2">
            Try It Yourself · Live Concept Demo
          </p>
          <h2
            id="prompt-demo-heading"
            className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight text-balance mb-3"
          >
            See the difference a structured prompt makes.
          </h2>
          <p className="text-sm sm:text-base text-brand-slate leading-relaxed">
            Pick a real scenario below and compare a typical one-line prompt against the 4-part
            clarity framework taught in our Varanasi classrooms.
          </p>
        </div>

        {/* Controls Bar: Scenario Selector + View Toggle */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          <div
            role="tablist"
            aria-label="Prompt scenarios"
            className="inline-flex flex-wrap justify-center p-1 bg-slate-100 border border-brand-border rounded-xl gap-1"
          >
            {SCENARIOS.map((item) => {
              const active = item.id === scenario.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(item.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-200 whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-brand-navy text-white shadow-sm'
                      : 'text-brand-slate hover:text-brand-navy'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label="Comparison view mode"
            className="inline-flex p-1 bg-white border border-brand-border rounded-xl gap-1"
          >
            {(
              [
                { id: 'compare', label: 'Side by Side' },
                { id: 'weak', label: 'Weak Prompt' },
                { id: 'structured', label: 'Structured Prompt' },
              ] as const
            ).map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => setViewMode(mode.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors duration-200 whitespace-nowrap cursor-pointer ${
                  viewMode === mode.id
                    ? 'bg-brand-primary text-white'
                    : 'text-brand-slate hover:text-brand-navy'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>
        </div>

        {/* Quiet Metadata Context Line */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 mb-5 px-1">
          <p>
            <span className="font-semibold text-brand-ink">{scenario.audience}</span>
            <span aria-hidden="true"> · </span>
            <span>{scenario.contextNote}</span>
          </p>
          <p className="inline-flex items-center gap-1.5 text-slate-500">
            <Layers className="w-3.5 h-3.5 text-brand-primary" aria-hidden="true" />
            <span>Illustrative example · Context + Role + Task + Boundaries</span>
          </p>
        </div>

        {/* Comparison Cards */}
        <div
          className={`grid gap-6 ${
            viewMode === 'compare' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1 max-w-3xl mx-auto'
          }`}
        >
          {/* Weak Prompt Card */}
          {showWeak && (
            <div className="bg-white border border-brand-border rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-200">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2 text-sm font-bold text-brand-ink">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" aria-hidden="true" />
                    <span>Weak Prompt</span>
                  </div>
                  <span className="text-xs text-slate-500">Vague one-liner</span>
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-500 mb-2">Input given to AI</p>
                  <p className="font-mono text-sm text-brand-ink bg-slate-50 border border-brand-border rounded-xl p-4">
                    “{scenario.weak.prompt}”
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-500 mb-2">
                    Typical Output · {scenario.weak.outputTitle}
                  </p>
                  <div className="bg-amber-50/40 border border-amber-200/70 rounded-xl p-4 space-y-2.5 text-sm text-slate-700 leading-relaxed">
                    {scenario.weak.outputBody.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100">
                <p className="text-xs font-semibold text-slate-700 mb-2.5">Why this falls short</p>
                <ul className="space-y-1.5 text-xs sm:text-sm text-brand-slate">
                  {scenario.weak.issues.map((issue) => (
                    <li key={issue} className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold" aria-hidden="true">
                        –
                      </span>
                      <span>{issue}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Structured Prompt Card */}
          {showStructured && (
            <div className="bg-brand-navy text-white border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-lg transition-all duration-200">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-800">
                  <div className="flex items-center gap-2 text-sm font-bold text-white">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                    <span>Structured Prompt</span>
                  </div>
                  <span className="text-xs text-brand-accent-light">
                    4-part {BRAND.identity.name} framework
                  </span>
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-400 mb-2">Input given to AI</p>
                  <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-2.5 text-xs sm:text-sm leading-relaxed">
                    {scenario.structured.parts.map((part) => {
                      const badgeColors: Record<string, string> = {
                        Context: 'bg-brand-primary/20 text-brand-accent-light border-brand-primary/40',
                        Role: 'bg-white/10 text-white border-white/20',
                        Task: 'bg-brand-primary/20 text-brand-accent-light border-brand-primary/40',
                        Boundaries: 'bg-white/10 text-slate-200 border-white/20',
                      };
                      const cls =
                        badgeColors[part.label] ?? 'bg-slate-700 text-slate-200 border-slate-600';
                      return (
                        <div key={part.label} className="flex items-start gap-2.5 text-slate-200">
                          <span
                            className={`inline-flex px-2 py-0.5 rounded-md border font-mono text-[10px] font-semibold uppercase tracking-wide shrink-0 mt-0.5 ${cls}`}
                          >
                            {part.label}
                          </span>
                          <span>{part.text}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-400 mb-2">
                    Resulting Output · {scenario.structured.outputTitle}
                  </p>
                  <div className="bg-brand-navy-elevated border border-brand-primary/35 rounded-xl p-4 space-y-2.5 text-sm text-slate-100 leading-relaxed">
                    {scenario.structured.outputBody.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-800">
                <p className="text-xs font-semibold text-brand-accent-light mb-2.5">Why this works better</p>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300">
                  {scenario.structured.whyItWorks.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="text-emerald-400 font-bold" aria-hidden="true">
                        +
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Quiet Action Footer */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
          <span className="text-sm text-brand-slate">
            Learners practice frameworks like this live in our Varanasi sessions.
          </span>
          <div className="flex items-center gap-4">
            <Link
              to="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary hover:text-brand-primary-hover whitespace-nowrap"
            >
              <span>Explore AI Courses</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <span className="text-slate-300" aria-hidden="true">
              |
            </span>
            <Link
              to="/schools"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-navy hover:text-brand-primary whitespace-nowrap"
            >
              <span>School Workshops</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
