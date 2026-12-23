import { useRef, useState } from 'react';
import { CheckCircle2, AlertCircle, Loader2, MessageCircle } from 'lucide-react';
import { submitSchoolLead } from '../../lib/enquiries';
import { validateSchoolLead, type SchoolLeadInput } from '../../lib/validation';
import { ACADEMY_CONFIG, buildWhatsAppUrl } from '../../data/academyConfig';

interface SchoolEnquiryFormProps {
  sourcePage: string;
  defaultProgramme?: string;
  defaultMessage?: string;
  ctaLabel?: string;
  variant?: 'card' | 'drawer';
}

const PROGRAMME_OPTIONS = [
  'Introductory AI Awareness Workshop',
  '12-Week Structured AI Literacy Programme (Classes 8–10)',
  'Custom Grade-Level AI Curriculum',
  'Teacher Orientation & Parent Awareness Session',
  'School AI Enablement & Project Showcase Discussion',
];

const STUDENT_SIZE_OPTIONS = [
  'Under 300 students',
  '300 – 800 students',
  '800 – 1,500 students',
  '1,500+ students',
  'Specific batch (e.g., 60–180 students in Classes 8–10)',
];

export function SchoolEnquiryForm({
  sourcePage,
  defaultProgramme = PROGRAMME_OPTIONS[1],
  defaultMessage = '',
  ctaLabel = 'Discuss an AI Programme for Your School',
  variant = 'card',
}: SchoolEnquiryFormProps) {
  const mountedAtRef = useRef<number>(Date.now());
  const [honeypot, setHoneypot] = useState('');
  const [form, setForm] = useState<SchoolLeadInput>({
    schoolName: '',
    contactPersonName: '',
    designation: '',
    email: '',
    phone: '',
    city: 'Varanasi',
    studentCount: STUDENT_SIZE_OPTIONS[1],
    preferredProgramme: defaultProgramme,
    message: defaultMessage,
    sourcePage,
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  function updateField<K extends keyof SchoolLeadInput>(key: K, value: SchoolLeadInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitError(null);

    const errors = validateSchoolLead(form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitSchoolLead(form, {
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
    `Hello ${ACADEMY_CONFIG.name}, I am ${form.contactPersonName || 'from a school'} (${
      form.schoolName || 'School Partnership'
    }) and would like to discuss bringing practical AI education to our school.`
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
            <h3 className="text-xl font-bold text-brand-navy">School Partnership Enquiry Received</h3>
            <p className="text-sm text-brand-slate mt-1">
              Reference ID: <span className="font-mono text-xs text-brand-navy">{submittedId}</span>
            </p>
          </div>
        </div>
        <p className="text-sm text-slate-700 leading-relaxed mb-5">
          Thank you for reaching out from <strong>{form.schoolName}</strong>. Our school
          partnerships coordinator will review your requirements and contact{' '}
          <strong>{form.contactPersonName}</strong> to arrange an introductory academic discussion.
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
            Submit Another School Enquiry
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
          <h3 className="text-xl font-bold text-brand-navy tracking-tight">
            Request a School Partnership Discussion
          </h3>
          <p className="text-sm text-brand-slate mt-1">
            Share your school details below. After submission, we prepare a brief walkthrough adapted
            to your grade levels and timetable.
          </p>
        </div>
      )}

      {/* Honeypot field hidden from human users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="school-website-field">Leave this field empty</label>
        <input
          id="school-website-field"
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
        <div className="sm:col-span-2">
          <label htmlFor="schoolName" className="block text-sm font-medium text-brand-ink mb-1.5">
            School Name <span className="text-red-600">*</span>
          </label>
          <input
            id="schoolName"
            name="schoolName"
            type="text"
            required
            value={form.schoolName}
            onChange={(e) => updateField('schoolName', e.target.value)}
            placeholder="e.g., Sunbeam Academy / Heritage Public School"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:border-brand-primary focus:outline-none"
          />
          {fieldErrors.schoolName && (
            <p className="text-xs text-red-600 mt-1">{fieldErrors.schoolName}</p>
          )}
        </div>

        <div>
          <label htmlFor="contactPersonName" className="block text-sm font-medium text-brand-ink mb-1.5">
            Contact Person Name <span className="text-red-600">*</span>
          </label>
          <input
            id="contactPersonName"
            name="contactPersonName"
            type="text"
            required
            value={form.contactPersonName}
            onChange={(e) => updateField('contactPersonName', e.target.value)}
            placeholder="Full name"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:border-brand-primary focus:outline-none"
          />
          {fieldErrors.contactPersonName && (
            <p className="text-xs text-red-600 mt-1">{fieldErrors.contactPersonName}</p>
          )}
        </div>

        <div>
          <label htmlFor="designation" className="block text-sm font-medium text-brand-ink mb-1.5">
            Designation <span className="text-red-600">*</span>
          </label>
          <input
            id="designation"
            name="designation"
            type="text"
            required
            value={form.designation}
            onChange={(e) => updateField('designation', e.target.value)}
            placeholder="Principal, Director, Coordinator"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:border-brand-primary focus:outline-none"
          />
          {fieldErrors.designation && (
            <p className="text-xs text-red-600 mt-1">{fieldErrors.designation}</p>
          )}
        </div>

        <div>
          <label htmlFor="schoolEmail" className="block text-sm font-medium text-brand-ink mb-1.5">
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id="schoolEmail"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            placeholder="name@school.edu.in"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:border-brand-primary focus:outline-none"
          />
          {fieldErrors.email && <p className="text-xs text-red-600 mt-1">{fieldErrors.email}</p>}
        </div>

        <div>
          <label htmlFor="schoolPhone" className="block text-sm font-medium text-brand-ink mb-1.5">
            Phone Number <span className="text-red-600">*</span>
          </label>
          <input
            id="schoolPhone"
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
          <label htmlFor="schoolCity" className="block text-sm font-medium text-brand-ink mb-1.5">
            City <span className="text-red-600">*</span>
          </label>
          <input
            id="schoolCity"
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
          <label htmlFor="studentCount" className="block text-sm font-medium text-brand-ink mb-1.5">
            Approximate School / Cohort Size <span className="text-red-600">*</span>
          </label>
          <select
            id="studentCount"
            name="studentCount"
            value={form.studentCount}
            onChange={(e) => updateField('studentCount', e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:border-brand-primary focus:outline-none"
          >
            {STUDENT_SIZE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {fieldErrors.studentCount && (
            <p className="text-xs text-red-600 mt-1">{fieldErrors.studentCount}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="preferredProgramme"
            className="block text-sm font-medium text-brand-ink mb-1.5"
          >
            Preferred Programme or Area of Interest <span className="text-red-600">*</span>
          </label>
          <select
            id="preferredProgramme"
            name="preferredProgramme"
            value={form.preferredProgramme}
            onChange={(e) => updateField('preferredProgramme', e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:border-brand-primary focus:outline-none"
          >
            {PROGRAMME_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {fieldErrors.preferredProgramme && (
            <p className="text-xs text-red-600 mt-1">{fieldErrors.preferredProgramme}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="schoolMessage" className="block text-sm font-medium text-brand-ink mb-1.5">
            Message or Preferred Meeting Timing
          </label>
          <textarea
            id="schoolMessage"
            name="message"
            rows={4}
            value={form.message}
            onChange={(e) => updateField('message', e.target.value)}
            placeholder="Share target grades (e.g., Classes 8–10), preferred academic term, or questions about computer lab requirements."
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
          <span>{submitting ? 'Sending Enquiry...' : ctaLabel}</span>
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
