import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, ArrowRight, PhoneCall } from 'lucide-react';
import { useEnquiryDrawer } from '../../context/EnquiryDrawerContext';
import { CourseEnquiryForm } from './CourseEnquiryForm';
import { SchoolEnquiryForm } from './SchoolEnquiryForm';

export function QuickEnquiryDrawer() {
  const { state, closeDrawer, setTrack } = useEnquiryDrawer();

  useEffect(() => {
    if (!state.isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeDrawer();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [state.isOpen, closeDrawer]);

  if (!state.isOpen) return null;

  return (
    <div
      className="print:hidden fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-enquiry-drawer-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-brand-navy-deep/60 backdrop-blur-[2px] transition-opacity"
        onClick={closeDrawer}
        aria-hidden="true"
      />

      {/* Slide-over Panel */}
      <div className="relative z-10 w-full max-w-xl bg-white h-full shadow-2xl border-l border-brand-border flex flex-col">
        {/* Sticky Drawer Header */}
        <div className="px-6 py-5 border-b border-brand-border flex items-start justify-between gap-4 shrink-0 bg-white">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-brand-primary/10 text-brand-primary flex items-center justify-center shrink-0 mt-0.5">
              <PhoneCall className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="quick-enquiry-drawer-title"
                className="text-lg font-bold text-brand-navy leading-tight"
              >
                Quick Enquiry &amp; Callback
              </h2>
              <p className="text-xs text-brand-slate mt-0.5">
                Get batch timings, fees, or a school briefing from our Varanasi team.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close quick enquiry drawer"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-brand-border text-brand-slate hover:text-brand-navy hover:bg-slate-50 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Track Switcher */}
        <div className="px-6 pt-4 pb-3 border-b border-slate-100 bg-brand-surface-alt shrink-0">
          <div
            role="tablist"
            aria-label="Choose enquiry type"
            className="grid grid-cols-2 gap-1.5 p-1 bg-white border border-brand-border rounded-xl"
          >
            <button
              type="button"
              role="tab"
              aria-selected={state.track === 'individual'}
              onClick={() => setTrack('individual')}
              className={`px-3 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                state.track === 'individual'
                  ? 'bg-brand-primary text-white'
                  : 'text-brand-slate hover:text-brand-navy'
              }`}
            >
              Course / Counselling
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={state.track === 'school'}
              onClick={() => setTrack('school')}
              className={`px-3 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                state.track === 'school'
                  ? 'bg-brand-navy text-white'
                  : 'text-brand-slate hover:text-brand-navy'
              }`}
            >
              School Partnership
            </button>
          </div>
        </div>

        {/* Scrollable Form Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {state.track === 'individual' ? (
            <CourseEnquiryForm
              key={`drawer-course-${state.courseSlug ?? 'default'}-${state.enquiryType}-${state.learnerProfile ?? ''}-${state.defaultMessage ?? ''}`}
              variant="drawer"
              sourcePage={state.sourcePage}
              defaultCourseSlug={state.courseSlug}
              defaultEnquiryType={state.enquiryType}
              defaultLearnerProfile={state.learnerProfile}
              defaultMessage={state.defaultMessage}
              ctaLabel="Request Callback & Details"
              onClose={closeDrawer}
            />
          ) : (
            <SchoolEnquiryForm
              key={`drawer-school-${state.schoolProgramme ?? 'default'}-${state.defaultMessage ?? ''}`}
              variant="drawer"
              sourcePage={state.sourcePage}
              defaultProgramme={state.schoolProgramme}
              defaultMessage={state.defaultMessage}
              ctaLabel="Request School Callback"
              onClose={closeDrawer}
            />
          )}
        </div>

        {/* Quiet Footer Link */}
        <div className="px-6 py-3.5 border-t border-brand-border bg-brand-surface-alt flex items-center justify-between gap-3 text-xs text-brand-slate shrink-0">
          <span>Prefer full contact options?</span>
          <Link
            to="/contact"
            onClick={closeDrawer}
            className="inline-flex items-center gap-1 font-semibold text-brand-primary hover:text-brand-primary-hover whitespace-nowrap"
          >
            <span>Open Contact Page</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
