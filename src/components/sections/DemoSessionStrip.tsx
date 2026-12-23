import { Link } from 'react-router-dom';
import { ArrowRight, CalendarCheck, FileDown, Building2, Check } from 'lucide-react';
import { BRAND } from '../../config/brand';
import { useEnquiryDrawer } from '../../context/EnquiryDrawerContext';

interface DemoSessionStripProps {
  sourcePage?: string;
}

export function DemoSessionStrip({ sourcePage = '/ (Demo Strip)' }: DemoSessionStripProps) {
  const { openDrawer } = useEnquiryDrawer();

  return (
    <section
      aria-labelledby="demo-session-heading"
      className="py-16 lg:py-20 bg-brand-surface border-b border-brand-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold text-brand-primary mb-2">
            Try Before You Commit · {BRAND.identity.city}
          </p>
          <h2
            id="demo-session-heading"
            className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight text-balance"
          >
            Experience a live session before deciding.
          </h2>
          <p className="text-sm sm:text-base text-brand-slate mt-2 leading-relaxed">
            Whether you are a parent evaluating our classroom approach or a principal exploring a
            school workshop, start with a low-pressure walkthrough.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Students & Parents: Free Demo Lab */}
          <div className="bg-white border border-brand-border rounded-2xl p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center shrink-0">
                  <CalendarCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Students &amp; Parents · 45 Minutes · Free
                  </p>
                  <h3 className="text-xl font-bold text-brand-navy leading-snug">
                    Attend a Live Demo Lab
                  </h3>
                </div>
              </div>

              <p className="text-sm text-brand-slate leading-relaxed mb-5">
                Visit our {BRAND.identity.city} lab or join a guided counselling call to watch how
                beginners move from simple prompts to verified mini-projects—no coding needed.
              </p>

              <ul className="space-y-2.5 text-sm text-brand-ink mb-7">
                {[
                  'Live demonstration of our 4-part prompt & fact-checking method',
                  'Parents welcome to review safety habits, fees, and batch timings',
                  'Honest guidance on whether Beginner or Intermediate fits best',
                ].map((point) => (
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

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() =>
                  openDrawer({
                    track: 'individual',
                    courseSlug: 'ai-foundations-and-practical-literacy',
                    enquiryType: 'counselling_call',
                    defaultMessage: `I would like to reserve a seat for the next Free 45-Minute Demo Lab in ${BRAND.identity.city} and learn about upcoming batch timings.`,
                    sourcePage: `${sourcePage} · Free Demo Lab`,
                  })
                }
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-brand-primary rounded-xl hover:bg-brand-primary-hover transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Reserve Free Demo Seat</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <Link
                to="/brochure/course-syllabus"
                className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-semibold text-brand-navy hover:text-brand-primary transition-colors whitespace-nowrap"
              >
                <FileDown className="w-4 h-4" aria-hidden="true" />
                <span>Course Syllabus PDF</span>
              </Link>
            </div>
          </div>

          {/* Principals & Coordinators: Campus Briefing */}
          <div className="bg-brand-navy text-white border border-slate-800 rounded-2xl p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 rounded-xl bg-brand-primary text-white flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-brand-accent-light">
                    Principals &amp; Coordinators · 20 Minutes · On-Campus or Call
                  </p>
                  <h3 className="text-xl font-bold text-white leading-snug">
                    Book a School Leadership Briefing
                  </h3>
                </div>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed mb-5">
                Walk through our Classes 8–10 AI literacy roadmap, teacher orientation options, and
                non-copying academic safeguards tailored to your school calendar.
              </p>

              <ul className="space-y-2.5 text-sm text-slate-200 mb-7">
                {[
                  'Start with a single 90-minute awareness workshop before a full term',
                  'Includes dedicated teacher guidance and parent safety briefing options',
                  'Shareable 2-page PDF overview ready for trustees and academic boards',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-brand-accent-light shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-800">
              <button
                type="button"
                onClick={() =>
                  openDrawer({
                    track: 'school',
                    schoolProgramme: 'Introductory AI Awareness Workshop',
                    defaultMessage:
                      'We would like to schedule a 20-minute School Leadership Briefing to discuss a starter AI workshop or Classes 8–10 module.',
                    sourcePage: `${sourcePage} · School Briefing`,
                  })
                }
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-brand-primary rounded-xl hover:bg-brand-primary-hover transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Schedule Campus Briefing</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <Link
                to="/brochure/school-overview"
                className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-semibold text-slate-200 hover:text-white transition-colors whitespace-nowrap"
              >
                <FileDown className="w-4 h-4" aria-hidden="true" />
                <span>School Overview PDF</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
