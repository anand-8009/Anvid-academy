import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, AlertCircle, X, Check } from 'lucide-react';

interface ComparisonRow {
  topic: string;
  shortcut: string;
  responsible: string;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    topic: 'Homework & Assignments',
    shortcut: 'Pastes the question into AI and submits the unedited answer word for word.',
    responsible: 'Writes their own outline first, then asks AI to critique clarity and spot gaps.',
  },
  {
    topic: 'Study & Exam Prep',
    shortcut: 'Skims generated summaries passively without testing real understanding.',
    responsible: 'Uses AI for active recall quizzes and explains concepts back in their own words.',
  },
  {
    topic: 'Facts & Sources',
    shortcut: 'Trusts confident-sounding paragraphs blindly—even dates and citations.',
    responsible: 'Cross-checks key claims against NCERT textbooks, class notes, and primary sources.',
  },
  {
    topic: 'Privacy & Safety',
    shortcut: 'Uploads personal photos, phone numbers, or school documents into public tools.',
    responsible: 'Understands data hygiene, deepfakes, bias, and protects private information.',
  },
  {
    topic: 'Learning Outcome',
    shortcut: 'Shorter effort today, weaker thinking skills when AI is not available.',
    responsible: 'Stronger independent judgement, clear questioning, and verifiable project work.',
  },
];

export function CopyingVsThinkingStrip() {
  return (
    <section
      id="responsible-ai"
      aria-labelledby="responsible-ai-heading"
      className="py-20 bg-[#F8FAFC] border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#356BFF] mb-2">
            For Parents &amp; School Principals
          </p>
          <h2
            id="responsible-ai-heading"
            className="text-3xl sm:text-4xl font-extrabold text-[#0B1020] tracking-tight text-balance mb-3"
          >
            “Will AI make students stop thinking?”
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            It depends entirely on how they are taught to use it. Here is the difference between
            unsupervised shortcut habits and the responsible approach practiced in our classrooms.
          </p>
        </div>

        {/* Crisp 2-Column Visual Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Left Column: Shortcut AI Use */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
            <div className="px-6 sm:px-8 py-5 bg-amber-50/60 border-b border-slate-200 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-white border border-amber-200 text-amber-700 flex items-center justify-center shrink-0">
                  <AlertCircle className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#0B1020]">
                    Shortcut AI Use
                  </h3>
                  <p className="text-xs text-slate-600">Copying answers without guidance</p>
                </div>
              </div>
              <span className="text-xs font-medium text-amber-800 whitespace-nowrap shrink-0">
                Avoided
              </span>
            </div>

            <div className="divide-y divide-slate-100 flex-1">
              {COMPARISON_ROWS.map((row) => (
                <div key={row.topic} className="px-6 sm:px-8 py-4 flex items-start gap-3">
                  <span
                    className="w-5 h-5 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    <X className="w-3.5 h-3.5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-slate-500 mb-0.5">{row.topic}</p>
                    <p className="text-sm text-slate-700 leading-relaxed">{row.shortcut}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Fusion AI Responsible Learning */}
          <div className="bg-[#0B1020] text-white border border-slate-800 rounded-2xl overflow-hidden flex flex-col shadow-lg">
            <div className="px-6 sm:px-8 py-5 bg-[#131C38] border-b border-slate-800 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-[#356BFF] text-white flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    Fusion AI Responsible Learning
                  </h3>
                  <p className="text-xs text-blue-200">Thinking with AI, guided by humans</p>
                </div>
              </div>
              <span className="text-xs font-medium text-emerald-300 whitespace-nowrap shrink-0">
                Our Standard
              </span>
            </div>

            <div className="divide-y divide-slate-800/80 flex-1">
              {COMPARISON_ROWS.map((row) => (
                <div key={row.topic} className="px-6 sm:px-8 py-4 flex items-start gap-3">
                  <span
                    className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-blue-300 mb-0.5">{row.topic}</p>
                    <p className="text-sm text-slate-100 leading-relaxed">{row.responsible}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Calm Footer Action Bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
          <span className="text-sm text-slate-600">
            Academic integrity and student safety are built into every school and offline module.
          </span>
          <div className="flex items-center gap-4">
            <Link
              to="/schools"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#356BFF] hover:text-[#2755D8] whitespace-nowrap"
            >
              <span>For Principals &amp; Schools</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <span className="text-slate-300" aria-hidden="true">
              |
            </span>
            <Link
              to="/faqs"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1020] hover:text-[#356BFF] whitespace-nowrap"
            >
              <span>Safety FAQs</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
