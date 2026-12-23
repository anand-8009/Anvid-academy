import { Link } from 'react-router-dom';
import { BRAND } from '../../config/brand';
import {
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  X,
  Check,
  BookOpen,
  Brain,
  SearchCheck,
  Lock,
  Sparkles,
} from 'lucide-react';

const COMPARISON_ROWS = [
  {
    icon: BookOpen,
    topic: 'Homework',
    shortcut: 'Copies AI answers word for word.',
    responsible: 'Drafts own outline, then improves with AI.',
  },
  {
    icon: Brain,
    topic: 'Exam Prep',
    shortcut: 'Skims passive summaries.',
    responsible: 'Uses active-recall quizzes to test mastery.',
  },
  {
    icon: SearchCheck,
    topic: 'Fact-Checking',
    shortcut: 'Trusts every generated paragraph.',
    responsible: 'Cross-checks dates & formulas in textbooks.',
  },
  {
    icon: Lock,
    topic: 'Privacy & Safety',
    shortcut: 'Uploads personal info into public tools.',
    responsible: 'Keeps private data safe & spots deepfakes.',
  },
  {
    icon: Sparkles,
    topic: 'Long-Term Skill',
    shortcut: 'Weaker thinking without AI.',
    responsible: 'Stronger judgment & real project work.',
  },
];

export function CopyingVsThinkingStrip() {
  return (
    <section
      id="responsible-ai"
      aria-labelledby="responsible-ai-heading"
      className="py-16 lg:py-20 bg-brand-surface-alt border-b border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-10">
          <p className="text-xs font-semibold tracking-wider uppercase text-brand-primary mb-2">
            For Parents &amp; Principals
          </p>
          <h2
            id="responsible-ai-heading"
            className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight text-balance"
          >
            Shortcut copying vs. real thinking.
          </h2>
        </div>

        {/* Visual Split Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Left: Shortcut */}
          <div className="bg-white border border-amber-200/80 rounded-3xl overflow-hidden shadow-sm">
            <div className="px-6 py-5 bg-gradient-to-r from-amber-50 to-orange-50 border-b border-amber-200/60 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                  <AlertCircle className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-brand-navy">Shortcut AI Use</h3>
                  <p className="text-xs text-amber-800/80">What we teach students to avoid</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold">
                Risky
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {COMPARISON_ROWS.map((row) => {
                const Icon = row.icon;
                return (
                  <div key={row.topic} className="px-6 py-4 flex items-center gap-3.5">
                    <div className="w-9 h-9 rounded-lg bg-slate-100 text-slate-500 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        {row.topic}
                      </p>
                      <p className="text-sm font-medium text-slate-700">{row.shortcut}</p>
                    </div>
                    <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Anvid Academy Standard */}
          <div className="bg-brand-navy text-white border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
            <div className="px-6 py-5 bg-gradient-to-r from-brand-navy-elevated to-brand-navy-mid border-b border-slate-800 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-primary text-white flex items-center justify-center shrink-0 shadow-lg shadow-blue-500/30">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {BRAND.identity.name} Responsible Learning
                  </h3>
                  <p className="text-xs text-blue-200">Thinking with AI, led by humans</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold border border-emerald-500/30">
                Our Standard
              </span>
            </div>

            <div className="divide-y divide-slate-800/80">
              {COMPARISON_ROWS.map((row) => {
                const Icon = row.icon;
                return (
                  <div key={row.topic} className="px-6 py-4 flex items-center gap-3.5">
                    <div className="w-9 h-9 rounded-lg bg-white/10 text-blue-300 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-blue-300">
                        {row.topic}
                      </p>
                      <p className="text-sm font-medium text-white">{row.responsible}</p>
                    </div>
                    <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm">
          <Link
            to="/schools"
            className="inline-flex items-center gap-1.5 font-semibold text-brand-primary hover:text-brand-primary-hover"
          >
            <span>See School Safeguards</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <span className="text-slate-300" aria-hidden="true">
            •
          </span>
          <Link
            to="/faqs"
            className="inline-flex items-center gap-1.5 font-semibold text-brand-navy hover:text-brand-primary"
          >
            <span>Safety FAQs</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
