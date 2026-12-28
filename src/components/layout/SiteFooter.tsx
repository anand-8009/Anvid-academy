import { Link } from 'react-router-dom';
import {
  ArrowRight,
  FileDown,
  Mail,
  MapPin,
  Phone,
  PhoneCall,
  ShieldCheck,
} from 'lucide-react';
import {
  ACADEMY_CONFIG,
  buildWhatsAppUrl,
  hasConfiguredContactChannels,
} from '../../data/academyConfig';
import { useEnquiryDrawer } from '../../context/EnquiryDrawerContext';
import { BrandLogo } from '../ui/BrandLogo';
import { SocialLinks } from '../ui/SocialLinks';

const PROGRAMME_LINKS = [
  { label: 'School Partnerships', to: '/schools' },
  { label: 'Offline AI Courses', to: '/courses' },
  { label: 'Projects & Outcomes', to: '/projects' },
  { label: 'School Overview PDF', to: '/brochure/school-overview', isBrochure: true },
  { label: 'Course Syllabus PDF', to: '/brochure/course-syllabus', isBrochure: true },
];

const ACADEMY_LINKS = [
  { label: 'About & Philosophy', to: '/about' },
  { label: 'AI Learning Hub', to: '/resources' },
  { label: 'Frequently Asked Questions', to: '/faqs' },
  { label: 'Contact & Enquire', to: '/contact' },
];

export function SiteFooter() {
  const hasContactDetails = hasConfiguredContactChannels();
  const { openDrawer } = useEnquiryDrawer();
  const whatsappHref = buildWhatsAppUrl(
    `Hello ${ACADEMY_CONFIG.name} Team! I would like to connect regarding your AI programmes in ${ACADEMY_CONFIG.city}.`
  );

  return (
    <footer className="relative overflow-hidden bg-brand-navy-deep text-slate-300 border-t border-white/10">
      {/* Subtle architectural grid & top Warm Vermilion brand line */}
      <div
        className="h-0.5 w-full bg-gradient-to-r from-brand-primary via-brand-accent-light/70 to-transparent"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-grid-dark opacity-30 pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        {/* Top Executive Action Bar */}
        <div className="bg-brand-navy-elevated border border-white/10 rounded-2xl p-6 sm:p-7 mb-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-accent-light">
              In-Person AI Education · {ACADEMY_CONFIG.city}
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              Planning a school workshop or exploring a course batch?
            </h2>
            <p className="text-sm text-slate-400">
              Speak directly with our Varanasi academic team or download printable brochures to share with parents and principals.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openDrawer({ sourcePage: 'Footer Callback Bar' })}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-brand-primary rounded-xl hover:bg-brand-primary-hover transition-colors whitespace-nowrap cursor-pointer"
            >
              <PhoneCall className="w-4 h-4" aria-hidden="true" />
              <span>Request a Callback</span>
            </button>
            <Link
              to="/brochure/school-overview"
              className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-slate-200 bg-white/5 hover:bg-white/10 border border-white/15 rounded-xl transition-colors whitespace-nowrap"
            >
              <FileDown className="w-4 h-4 text-brand-accent-light" aria-hidden="true" />
              <span>School PDF</span>
            </Link>
            <Link
              to="/brochure/course-syllabus"
              className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-slate-200 bg-white/5 hover:bg-white/10 border border-white/15 rounded-xl transition-colors whitespace-nowrap"
            >
              <FileDown className="w-4 h-4 text-brand-accent-light" aria-hidden="true" />
              <span>Syllabus PDF</span>
            </Link>
          </div>
        </div>

        {/* Main 12-Column Footer Directory */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12">
          {/* Brand Summary (4 cols) */}
          <div className="lg:col-span-4 space-y-4 pr-0 lg:pr-4">
            <Link to="/" className="inline-flex items-center group">
              <BrandLogo size="md" tone="dark" showName />
            </Link>
            <p className="font-display text-sm font-bold text-white tracking-wide">
              {ACADEMY_CONFIG.tagline}
            </p>
            <p className="text-sm text-slate-400 leading-relaxed">
              Practical, hands-on AI literacy and project labs for schools, college students, and
              early-career learners across {ACADEMY_CONFIG.city}—taught in plain English with
              responsible-use safeguards.
            </p>
            <div className="pt-1 flex items-center gap-2 text-xs text-slate-300">
              <ShieldCheck className="w-4 h-4 text-brand-accent-light shrink-0" aria-hidden="true" />
              <span>100% In-Person Mentorship · Responsible AI First</span>
            </div>
            <div className="pt-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400 mb-2.5">
                Follow Us
              </p>
              <SocialLinks variant="dark" />
            </div>
          </div>

          {/* Programmes (3 cols) */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-accent-light mb-4">
              Programmes
            </p>
            <ul className="space-y-2.5 text-sm">
              {PROGRAMME_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="group inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                  >
                    {item.isBrochure ? (
                      <FileDown
                        className="w-3.5 h-3.5 text-brand-accent-light/80 group-hover:text-brand-accent-light shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-white/25 group-hover:bg-brand-primary transition-colors shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Academy (2 cols) */}
          <div className="lg:col-span-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-accent-light mb-4">
              Academy
            </p>
            <ul className="space-y-2.5 text-sm">
              {ACADEMY_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="group inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-white/25 group-hover:bg-brand-primary transition-colors shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Varanasi Centre Card (3 cols) */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-accent-light mb-4">
              {ACADEMY_CONFIG.city} Centre
            </p>
            <div className="bg-brand-navy border border-white/10 rounded-2xl p-5 space-y-3.5">
              <div className="flex items-start gap-2.5 text-sm text-white font-medium">
                <MapPin className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p>{ACADEMY_CONFIG.locationSummary}</p>
                  <p className="text-xs font-normal text-slate-400 mt-1 leading-relaxed">
                    {ACADEMY_CONFIG.addressLine || ACADEMY_CONFIG.addressPlaceholder}
                  </p>
                </div>
              </div>

              {hasContactDetails && (
                <div className="space-y-2 pt-2 border-t border-white/10 text-xs text-slate-300">
                  {ACADEMY_CONFIG.phoneNumber && (
                    <p className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-brand-accent-light shrink-0" aria-hidden="true" />
                      <span>{ACADEMY_CONFIG.phoneNumber}</span>
                    </p>
                  )}
                  {ACADEMY_CONFIG.whatsappNumber && (
                    <p className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-brand-accent-light shrink-0" aria-hidden="true" />
                      {whatsappHref ? (
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-white transition-colors"
                        >
                          WhatsApp: +{ACADEMY_CONFIG.whatsappNumber.slice(0, 2)}{' '}
                          {ACADEMY_CONFIG.whatsappNumber.slice(2, 7)}{' '}
                          {ACADEMY_CONFIG.whatsappNumber.slice(7)}
                        </a>
                      ) : (
                        <span>
                          WhatsApp: +{ACADEMY_CONFIG.whatsappNumber.slice(0, 2)}{' '}
                          {ACADEMY_CONFIG.whatsappNumber.slice(2, 7)}{' '}
                          {ACADEMY_CONFIG.whatsappNumber.slice(7)}
                        </span>
                      )}
                    </p>
                  )}
                  {ACADEMY_CONFIG.publicEmail && (
                    <p className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-brand-accent-light shrink-0" aria-hidden="true" />
                      <a
                        href={`mailto:${ACADEMY_CONFIG.publicEmail}`}
                        className="hover:text-white transition-colors break-all"
                      >
                        {ACADEMY_CONFIG.publicEmail}
                      </a>
                    </p>
                  )}
                </div>
              )}

              <div className="pt-2.5 border-t border-white/10">
                <button
                  type="button"
                  onClick={() =>
                    openDrawer({
                      track: 'individual',
                      enquiryType: 'counselling_call',
                      defaultMessage:
                        'I would like campus visit details and upcoming batch timings in Varanasi.',
                      sourcePage: 'Footer Centre Card',
                    })
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-accent-light hover:text-white transition-colors cursor-pointer"
                >
                  <span>Book a campus visit or demo lab</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Utility Bar */}
        <div className="pt-7 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {ACADEMY_CONFIG.name}. All rights reserved.{' '}
            <span className="hidden sm:inline text-slate-600">·</span>{' '}
            <span className="hidden sm:inline text-slate-500">{ACADEMY_CONFIG.city}, India</span>
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms of Use
            </Link>
            <Link
              to="/admin"
              className="text-slate-500 hover:text-slate-300 transition-colors"
            >
              Academy Console
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
