import { useRef, useState } from 'react';
import { CheckCircle2, AlertCircle, Loader2, MessageCircle } from 'lucide-react';
import { COURSES_DATA } from '../../data/coursesData';
import { ACADEMY_CONFIG, buildWhatsAppUrl } from '../../data/academyConfig';
import { submitCourseEnquiry } from '../../lib/enquiries';
import { validateCourseEnquiry, type CourseEnquiryInput } from '../../lib/validation';
import type { EnquiryType } from '../../types/academy';

interface CourseEnquiryFormProps {
  sourcePage: string;
  defaultCourseSlug?: string;
  defaultEnquiryType?: EnquiryType;
  defaultLearnerProfile?: string;
  defaultMessage?: string;
  heading?: string;
  description?: string;
  ctaLabel?: string;
  variant?: 'card' | 'drawer';
}

const LEARNER_PROFILES = [
  'College Student',
  'Fresh Graduate',
  'Beginner (No Tech Background)',
  'Early-Career Professional / Entrepreneur',
  'Parent / Guardian Enquiring for Learner',
];

export function CourseEnquiryForm({
  sourcePage,
  defaultCourseSlug = COURSES_DATA[0].slug,
  defaultEnquiryType = 'course_admission',
  defaultLearnerProfile,
  defaultMessage = '',
  heading = 'Enquire About Upcoming Batches & Counselling',
  description = 'Share your learning goals below. After submitting, our Varanasi team connects with you to clarify batch timings, fees, and whether Beginner or Intermediate fits best.',
  ctaLabel = 'Ask About Upcoming Batches',
  variant = 'card',
}: CourseEnquiryFormProps) {
  const mountedAtRef = useRef<number>(Date.now());
  const [honeypot, setHoneypot] = useState('');

  const initialCourse =
    COURSES_DATA.find((c) => c.slug === defaultCourseSlug) ?? COURSES_DATA[0];
  const initialProfile =
    defaultLearnerProfile && LEARNER_PROFILES.includes(defaultLearnerProfile)
      ? defaultLearnerProfile
      : LEARNER_PROFILES[0];

  const [form, setForm] = useState<CourseEnquiryInput>({
    fullName: '',
    email: '',
    phone: '',
    city: 'Varanasi',
    learnerProfile: initialProfile,
    courseSlug: defaultCourseSlug === 'general' ? 'general' : initialCourse.slug,
    courseTitle:
      defaultCourseSlug === 'general' ? 'General Academy Enquiry' : initialCourse.title,
    enquiryType: defaultEnquiryType,
    message: defaultMessage,
    sourcePage,
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  function updateField<K extends keyof CourseEnquiryInput>(key: K, value: CourseEnquiryInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  function handleCourseSelect(slug: string) {
    if (slug === 'general') {
      setForm((prev) => ({
        ...prev,
        courseSlug: 'general',
        courseTitle: 'General Academy Enquiry',
      }));
      return;
    }
    const found = COURSES_DATA.find((c) => c.slug === slug);
    setForm((prev) => ({
      ...prev,
      courseSlug: slug,
      courseTitle: found ? found.title : slug,
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitError(null);

    const errors = validateCourseEnquiry(form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitCourseEnquiry(form, {
        honeypot,
        elapsedMs: Date.now() - mountedAtRef.current,
      });
      setSubmittedId(result.id);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Unable to send your enquiry right now. Please try again shortly.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${ACADEMY_CONFIG.name}, I am ${form.fullName || 'interested in learning AI'} (${
      form.courseTitle
    }) and would like details about upcoming offline batches in Varanasi.`
  );

  if (submittedId) {
    return (
      <div
        role="status"
        className={
          variant === 'drawer'
            ? 'py-2'
            : 'bg-white border border-brand-border rounded-2xl p-6 sm:p-8'
        }
      >
        <div className="flex items-start gap-3 mb-4">
          <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="text-xl font-bold text-brand-navy">Course Enquiry Submitted</h3>
            <p className="text-sm text-brand-slate mt-1">
              Reference ID: <span className="font-mono text-xs text-brand-navy">{submittedId}</span>
            </p>
          </div>
        </div>
        <p className="text-sm text-slate-700 leading-relaxed mb-5">
          Thank you, <strong>{form.fullName}</strong>. We have noted your interest in{' '}
          <strong>{form.courseTitle}</strong>. A mentor from our Varanasi centre will reach out to
          help you pick the right batch and answer any questions.
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setSubmittedId(null);
              setForm((prev) => ({ ...prev, message: '' }));
            }}
            className="px-4 py-2.5 text-sm font-medium border border-brand-border rounded-lg text-brand-ink hover:bg-slate-50 transition-colors cursor-pointer"
          >
            Send Another Enquiry
          </button>
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium bg-brand-navy text-white rounded-lg hover:bg-brand-ink transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Talk on WhatsApp</span>
            </a>
          )}
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={
        variant === 'drawer'
          ? 'space-y-4'
          : 'bg-white border border-brand-border rounded-2xl p-6 sm:p-8 space-y-5'
      }
    >
      {variant === 'card' && (
        <div>
          <h3 className="text-xl font-bold text-brand-navy tracking-tight">{heading}</h3>
          <p className="text-sm text-brand-slate mt-1">{description}</p>
        </div>
      )}

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="course-website-field">Leave this field empty</label>
        <input
          id="course-website-field"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
        >
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-brand-ink mb-1.5">
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => updateField('fullName', e.target.value)}
            placeholder="Your full name"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:border-brand-primary focus:outline-none"
          />
          {fieldErrors.fullName && (
            <p className="text-xs text-red-600 mt-1">{fieldErrors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="learnerEmail" className="block text-sm font-medium text-brand-ink mb-1.5">
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id="learnerEmail"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            placeholder="you@example.com"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:border-brand-primary focus:outline-none"
          />
          {fieldErrors.email && <p className="text-xs text-red-600 mt-1">{fieldErrors.email}</p>}
        </div>

        <div>
          <label htmlFor="learnerPhone" className="block text-sm font-medium text-brand-ink mb-1.5">
            Phone / WhatsApp Number <span className="text-red-600">*</span>
          </label>
          <input
            id="learnerPhone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:border-brand-primary focus:outline-none"
          />
          {fieldErrors.phone && <p className="text-xs text-red-600 mt-1">{fieldErrors.phone}</p>}
        </div>

        <div>
          <label htmlFor="learnerCity" className="block text-sm font-medium text-brand-ink mb-1.5">
            City <span className="text-red-600">*</span>
          </label>
          <input
            id="learnerCity"
            name="city"
            type="text"
            required
            value={form.city}
            onChange={(e) => updateField('city', e.target.value)}
            placeholder="Varanasi"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:border-brand-primary focus:outline-none"
          />
          {fieldErrors.city && <p className="text-xs text-red-600 mt-1">{fieldErrors.city}</p>}
        </div>

        <div>
          <label htmlFor="learnerProfile" className="block text-sm font-medium text-brand-ink mb-1.5">
            Current Background <span className="text-red-600">*</span>
          </label>
          <select
            id="learnerProfile"
            name="learnerProfile"
            value={form.learnerProfile}
            onChange={(e) => updateField('learnerProfile', e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:border-brand-primary focus:outline-none"
          >
            {LEARNER_PROFILES.map((profile) => (
              <option key={profile} value={profile}>
                {profile}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="courseSlug" className="block text-sm font-medium text-brand-ink mb-1.5">
            Course or Enquiry Focus <span className="text-red-600">*</span>
          </label>
          <select
            id="courseSlug"
            name="courseSlug"
            value={form.courseSlug}
            onChange={(e) => handleCourseSelect(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:border-brand-primary focus:outline-none"
          >
            {COURSES_DATA.map((course) => (
              <option key={course.slug} value={course.slug}>
                {course.level}: {course.title}
              </option>
            ))}
            <option value="general">General Guidance / Not Sure Which Level</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="enquiryType" className="block text-sm font-medium text-brand-ink mb-1.5">
            How Would You Like to Proceed?
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {(
              [
                { value: 'course_admission', label: 'Batch & Fee Details' },
                { value: 'counselling_call', label: 'Book a Counselling Call' },
                { value: 'general_contact', label: 'General Question' },
              ] as const
            ).map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => updateField('enquiryType', option.value)}
                className={`px-3.5 py-2.5 text-xs font-medium rounded-lg border text-left transition-colors cursor-pointer ${
                  form.enquiryType === option.value
                    ? 'border-brand-primary bg-brand-primary/8 text-brand-navy'
                    : 'border-brand-border bg-white text-brand-slate hover:border-slate-300'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="courseMessage" className="block text-sm font-medium text-brand-ink mb-1.5">
            Questions or Preferred Schedule
          </label>
          <textarea
            id="courseMessage"
            name="message"
            rows={3}
            value={form.message}
            onChange={(e) => updateField('message', e.target.value)}
            placeholder="Tell us what you want to learn or whether weekday/weekend batches suit you best."
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:border-brand-primary focus:outline-none"
          />
          {fieldErrors.message && (
            <p className="text-xs text-red-600 mt-1">{fieldErrors.message}</p>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-brand-primary rounded-lg hover:bg-brand-primary-hover disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
        >
          {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
          <span>{submitting ? 'Submitting...' : ctaLabel}</span>
        </button>

        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-brand-ink border border-brand-border rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 text-emerald-600" aria-hidden="true" />
            <span>Talk on WhatsApp</span>
          </a>
        )}
      </div>
    </form>
  );
}
