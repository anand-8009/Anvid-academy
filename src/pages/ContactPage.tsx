import { useState } from 'react';
import { MapPin, Mail, Phone, MessageCircle } from 'lucide-react';
import { ACADEMY_CONFIG, buildWhatsAppUrl, hasConfiguredContactChannels } from '../data/academyConfig';
import { SeoHead } from '../components/seo/SeoHead';
import { CourseEnquiryForm } from '../components/forms/CourseEnquiryForm';
import { SchoolEnquiryForm } from '../components/forms/SchoolEnquiryForm';

export function ContactPage() {
  const [enquiryTrack, setEnquiryTrack] = useState<'individual' | 'school'>('individual');
  const hasContactDetails = hasConfiguredContactChannels();
  const whatsappHref = buildWhatsAppUrl(
    `Hello ${ACADEMY_CONFIG.name}, I would like to connect regarding your ${ACADEMY_CONFIG.city} AI programmes.`
  );

  const configuredSocials = Object.entries(ACADEMY_CONFIG.socialLinks).filter(([, url]) =>
    Boolean(url)
  );

  return (
    <>
      <SeoHead
        title={`Contact Us – ${ACADEMY_CONFIG.name} ${ACADEMY_CONFIG.city}`}
        description={`Reach out to ${ACADEMY_CONFIG.name} in ${ACADEMY_CONFIG.city} for school partnership discussions, offline AI courses, or general enquiries.`}
        path="/contact"
      />

      <section className="bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-brand-primary mb-2">Contact &amp; Enquiries</p>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-navy tracking-tight leading-[1.1] text-balance mb-4">
              Connect with our Varanasi team.
            </h1>
            <p className="text-base sm:text-lg text-brand-slate leading-relaxed">
              Choose whether you are enquiring for a school partnership or for an individual offline
              course so your request reaches the right coordinator directly.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-brand-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left column: Location & Contact Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-brand-border rounded-2xl p-7 space-y-5">
              <h2 className="text-xl font-bold text-brand-navy">Academy Location &amp; Channels</h2>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-brand-navy">
                    {ACADEMY_CONFIG.locationSummary}
                  </p>
                  <p className="text-sm text-brand-slate mt-0.5">
                    {ACADEMY_CONFIG.addressLine || ACADEMY_CONFIG.addressPlaceholder}
                  </p>
                </div>
              </div>

              {hasContactDetails ? (
                <div className="space-y-3 pt-2 border-t border-brand-border text-sm">
                  {ACADEMY_CONFIG.phoneNumber && (
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-brand-primary shrink-0" aria-hidden="true" />
                      <a
                        href={`tel:${ACADEMY_CONFIG.phoneNumber}`}
                        className="text-brand-ink hover:text-brand-primary"
                      >
                        {ACADEMY_CONFIG.phoneNumber}
                      </a>
                    </div>
                  )}
                  {ACADEMY_CONFIG.publicEmail && (
                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-brand-primary shrink-0" aria-hidden="true" />
                      <a
                        href={`mailto:${ACADEMY_CONFIG.publicEmail}`}
                        className="text-brand-ink hover:text-brand-primary"
                      >
                        {ACADEMY_CONFIG.publicEmail}
                      </a>
                    </div>
                  )}
                  {whatsappHref && (
                    <div className="flex items-center gap-3">
                      <MessageCircle
                        className="w-4 h-4 text-emerald-600 shrink-0"
                        aria-hidden="true"
                      />
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-brand-ink hover:text-brand-primary"
                      >
                        Talk on WhatsApp
                      </a>
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-brand-surface border border-brand-border text-xs text-brand-slate leading-relaxed">
                  Submit the enquiry form on this page and our Varanasi team will call or message
                  you back directly with batch timings, fees, or school meeting slots.
                </div>
              )}

              {configuredSocials.length > 0 && (
                <div className="pt-3 border-t border-brand-border">
                  <p className="text-xs font-semibold text-brand-navy mb-2">Social Channels</p>
                  <div className="flex flex-wrap gap-3 text-xs">
                    {configuredSocials.map(([network, url]) => (
                      <a
                        key={network}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="capitalize text-brand-primary hover:underline"
                      >
                        {network}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Google Maps Embed Placeholder */}
            <div className="bg-white border border-brand-border rounded-2xl overflow-hidden">
              {ACADEMY_CONFIG.googleMapsEmbedUrl ? (
                <iframe
                  title={`${ACADEMY_CONFIG.name} ${ACADEMY_CONFIG.city} Map`}
                  src={ACADEMY_CONFIG.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-64 border-0"
                />
              ) : (
                <div className="p-7 text-center bg-slate-50">
                  <MapPin className="w-7 h-7 text-brand-primary mx-auto mb-2" aria-hidden="true" />
                  <p className="text-sm font-semibold text-brand-navy mb-1">
                    In-Person Sessions Across Varanasi
                  </p>
                  <p className="text-xs text-brand-slate max-w-xs mx-auto leading-relaxed">
                    Exact centre directions and campus visit appointments are shared directly after
                    your counselling or school briefing request.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right column: Separate Audience Enquiry Switcher */}
          <div className="lg:col-span-7 space-y-5">
            <div
              role="tablist"
              aria-label="Enquiry type selector"
              className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-1.5 bg-white border border-brand-border rounded-xl"
            >
              <button
                type="button"
                role="tab"
                aria-selected={enquiryTrack === 'individual'}
                onClick={() => setEnquiryTrack('individual')}
                className={`px-4 py-3 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                  enquiryTrack === 'individual'
                    ? 'bg-brand-primary text-white'
                    : 'text-brand-slate hover:text-brand-navy'
                }`}
              >
                Individual Course / General Enquiry
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={enquiryTrack === 'school'}
                onClick={() => setEnquiryTrack('school')}
                className={`px-4 py-3 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                  enquiryTrack === 'school'
                    ? 'bg-brand-navy text-white'
                    : 'text-brand-slate hover:text-brand-navy'
                }`}
              >
                School Partnership Enquiry
              </button>
            </div>

            {enquiryTrack === 'individual' ? (
              <CourseEnquiryForm
                sourcePage="/contact"
                defaultEnquiryType="general_contact"
                heading="Individual Course or General Enquiry"
                description="Ask about upcoming offline AI batches in Varanasi, book a counselling call, or send us a general question."
                ctaLabel="Send Enquiry"
              />
            ) : (
              <SchoolEnquiryForm
                sourcePage="/contact"
                ctaLabel="Send School Partnership Enquiry"
              />
            )}
          </div>
        </div>
      </section>
    </>
  );
}
