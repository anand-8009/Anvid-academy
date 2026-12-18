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
    'Hello Fusion AI Skill Academy, I would like to connect regarding your Varanasi AI programmes.'
  );

  const configuredSocials = Object.entries(ACADEMY_CONFIG.socialLinks).filter(([, url]) =>
    Boolean(url)
  );

  return (
    <>
      <SeoHead
        title="Contact Us – Fusion AI Skill Academy Varanasi"
        description="Reach out to Fusion AI Skill Academy in Varanasi for school partnership discussions, offline AI courses, or general enquiries."
        path="/contact"
      />

      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#356BFF] mb-2">Contact &amp; Enquiries</p>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0B1020] tracking-tight leading-[1.1] text-balance mb-4">
              Connect with our Varanasi team.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Choose whether you are enquiring for a school partnership or for an individual offline
              course so your request reaches the right coordinator directly.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-[#F6F8FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left column: Location & Contact Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-7 space-y-5">
              <h2 className="text-xl font-bold text-[#0B1020]">Academy Location &amp; Channels</h2>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#356BFF] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#0B1020]">
                    {ACADEMY_CONFIG.locationSummary}
                  </p>
                  <p className="text-sm text-slate-600 mt-0.5">
                    {ACADEMY_CONFIG.addressLine || ACADEMY_CONFIG.addressPlaceholder}
                  </p>
                </div>
              </div>

              {hasContactDetails ? (
                <div className="space-y-3 pt-2 border-t border-slate-200 text-sm">
                  {ACADEMY_CONFIG.phoneNumber && (
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-[#356BFF] shrink-0" aria-hidden="true" />
                      <a
                        href={`tel:${ACADEMY_CONFIG.phoneNumber}`}
                        className="text-[#182033] hover:text-[#356BFF]"
                      >
                        {ACADEMY_CONFIG.phoneNumber}
                      </a>
                    </div>
                  )}
                  {ACADEMY_CONFIG.publicEmail && (
                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-[#356BFF] shrink-0" aria-hidden="true" />
                      <a
                        href={`mailto:${ACADEMY_CONFIG.publicEmail}`}
                        className="text-[#182033] hover:text-[#356BFF]"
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
                        className="font-medium text-[#182033] hover:text-[#356BFF]"
                      >
                        Talk on WhatsApp
                      </a>
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-[#F6F8FC] border border-slate-200 text-xs text-slate-600 leading-relaxed">
                  Public phone, WhatsApp, and direct email contact details will be displayed here
                  once finalized. Meanwhile, please submit the enquiry form and our team will reply
                  directly.
                </div>
              )}

              {configuredSocials.length > 0 && (
                <div className="pt-3 border-t border-slate-200">
                  <p className="text-xs font-semibold text-[#0B1020] mb-2">Social Channels</p>
                  <div className="flex flex-wrap gap-3 text-xs">
                    {configuredSocials.map(([network, url]) => (
                      <a
                        key={network}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="capitalize text-[#356BFF] hover:underline"
                      >
                        {network}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Google Maps Embed Placeholder */}
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
              {ACADEMY_CONFIG.googleMapsEmbedUrl ? (
                <iframe
                  title="Fusion AI Skill Academy Varanasi Map"
                  src={ACADEMY_CONFIG.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-64 border-0"
                />
              ) : (
                <div className="p-7 text-center bg-slate-50">
                  <MapPin className="w-7 h-7 text-slate-400 mx-auto mb-2" aria-hidden="true" />
                  <p className="text-sm font-semibold text-[#0B1020] mb-1">
                    Varanasi Map Embed Placeholder
                  </p>
                  <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
                    Interactive Google Maps embed and Google Business Profile link will appear here
                    once the exact centre address is confirmed.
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
              className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-1.5 bg-white border border-slate-200 rounded-xl"
            >
              <button
                type="button"
                role="tab"
                aria-selected={enquiryTrack === 'individual'}
                onClick={() => setEnquiryTrack('individual')}
                className={`px-4 py-3 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                  enquiryTrack === 'individual'
                    ? 'bg-[#356BFF] text-white'
                    : 'text-slate-600 hover:text-[#0B1020]'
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
                    ? 'bg-[#0B1020] text-white'
                    : 'text-slate-600 hover:text-[#0B1020]'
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
