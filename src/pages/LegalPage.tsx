import { Link } from 'react-router-dom';
import { ACADEMY_CONFIG } from '../data/academyConfig';
import { SeoHead } from '../components/seo/SeoHead';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

export function LegalPage({ mode }: LegalPageProps) {
  const isPrivacy = mode === 'privacy';

  return (
    <>
      <SeoHead
        title={isPrivacy ? 'Privacy Policy' : 'Terms of Use'}
        description={
          isPrivacy
            ? `Privacy practices, enquiry data handling, and consent details for ${ACADEMY_CONFIG.name}.`
            : `Terms of use and educational disclaimers for ${ACADEMY_CONFIG.name}.`
        }
        path={isPrivacy ? '/privacy-policy' : '/terms'}
      />

      <section className="bg-white border-b border-brand-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <p className="text-xs font-medium text-brand-primary mb-2">
            Legal &amp; Transparency · {ACADEMY_CONFIG.name}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight mb-4">
            {isPrivacy ? 'Privacy Policy' : 'Terms of Use'}
          </h1>
          <div className="p-4 rounded-xl bg-brand-surface border border-brand-border text-xs sm:text-sm text-slate-700 leading-relaxed mb-8">
            <strong>Review Notice:</strong> This standard legal template is provided for{' '}
            {ACADEMY_CONFIG.name} ({ACADEMY_CONFIG.locationSummary}) and has not been independently
            certified by legal counsel. Please review and customize all contact details and terms
            with qualified legal counsel before broad public launch.
          </div>

          {isPrivacy ? (
            <div className="space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
              <section>
                <h2 className="text-xl font-bold text-brand-navy mb-2">
                  1. Information Collected Through Enquiry Forms
                </h2>
                <p>
                  When you submit a School Partnership Enquiry, Offline Course Enquiry, or Contact
                  request on this website, we collect only the details you voluntarily provide—such
                  as your name, role or school name, email address, phone number, city, and message.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-brand-navy mb-2">
                  2. How Enquiry Data Is Used
                </h2>
                <p>
                  Enquiry details are used solely to respond to your school partnership request,
                  counselling call, or course admission question, and to share verified schedule
                  updates you requested. We do not sell or rent visitor contact details to third
                  parties.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-brand-navy mb-2">
                  3. Consent &amp; Data Protection (India)
                </h2>
                <p>
                  By submitting an enquiry form, you consent to our Varanasi team contacting you
                  regarding your specific request. In line with India’s Digital Personal Data
                  Protection principles, you may request access to, correction of, or deletion of
                  your submitted enquiry data at any time.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-brand-navy mb-2">
                  4. Cookies &amp; Basic Technical Logs
                </h2>
                <p>
                  Essential technical logs (such as IP-based rate-limiting checks to prevent spam
                  submissions) may be processed briefly by our server. If optional analytics tools
                  are enabled in the future, this policy should be updated to describe them clearly.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-brand-navy mb-2">
                  5. Contact for Privacy Requests
                </h2>
                <p>
                  {ACADEMY_CONFIG.publicEmail ? (
                    <>
                      Privacy Grievance Contact:{' '}
                      <a
                        href={`mailto:${ACADEMY_CONFIG.publicEmail}`}
                        className="font-semibold text-brand-primary hover:underline"
                      >
                        {ACADEMY_CONFIG.publicEmail}
                      </a>
                      . You may also reach us through the{' '}
                    </>
                  ) : (
                    <>
                      To request access to, correction of, or deletion of your enquiry details,
                      please submit a request through the{' '}
                    </>
                  )}
                  <Link to="/contact" className="text-brand-primary hover:underline">
                    Contact page
                  </Link>
                  .
                </p>
              </section>
            </div>
          ) : (
            <div className="space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
              <section>
                <h2 className="text-xl font-bold text-brand-navy mb-2">1. Acceptance of Terms</h2>
                <p>
                  By accessing this website for {ACADEMY_CONFIG.name}, you agree to use its
                  educational articles, programme descriptions, and enquiry forms lawfully and
                  accurately.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-brand-navy mb-2">
                  2. Educational Nature &amp; Programme Flexibility
                </h2>
                <p>
                  Course outlines, conceptual project examples, and the sample 12-week school
                  framework are illustrative and may be adapted based on cohort needs, school
                  timetables, and emerging technology practices. Final batch dates, fees, and
                  enrolment terms are confirmed directly prior to admission.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-brand-navy mb-2">
                  3. Transparency &amp; No Guarantees Disclaimer
                </h2>
                <p>
                  {ACADEMY_CONFIG.name} is an independent practical skills academy and does not
                  claim affiliation with CBSE, NCERT, any university, or government body. Participation
                  in any workshop or course does not guarantee employment, income, or specific
                  examination outcomes.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-brand-navy mb-2">
                  4. Intellectual Property &amp; Acceptable Use
                </h2>
                <p>
                  All website guides, curriculum descriptions, and branding remain the property of{' '}
                  {ACADEMY_CONFIG.name} unless otherwise noted. Automated scraping or abusive form
                  submissions are prohibited.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-brand-navy mb-2">5. Governing Jurisdiction</h2>
                <p>
                  These terms are governed by the applicable laws of India, with local operations
                  based in Varanasi, Uttar Pradesh.
                </p>
              </section>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
