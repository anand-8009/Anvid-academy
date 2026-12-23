import { Check } from 'lucide-react';
import { BRAND, getBrandSlug } from '../config/brand';
import { SeoHead } from '../components/seo/SeoHead';
import { BrochureToolbar } from '../components/brochure/BrochureToolbar';
import { BrochureHeader } from '../components/brochure/BrochureHeader';
import { BrochureFooter } from '../components/brochure/BrochureFooter';
import {
  FOUR_STAGES,
  IMPLEMENTATION_STEPS,
  RESPONSIBLE_PRINCIPLES,
  SAMPLE_12_WEEKS,
  STAKEHOLDER_VALUES,
} from '../data/schoolProgrammeData';

export function SchoolOverviewBrochure() {
  return (
    <div className="min-h-screen bg-slate-100 print:bg-white text-brand-ink">
      <SeoHead
        title={`School Partnership Overview (Printable Brochure) – ${BRAND.identity.name}`}
        description={`A concise 2-page overview of ${BRAND.identity.name}'s practical, responsible AI literacy programme for schools in ${BRAND.identity.city} (Classes 8–10+).`}
        path="/brochure/school-overview"
      />

      <BrochureToolbar
        backTo="/schools"
        backLabel="Back to School Partnerships"
        documentTitle={`${getBrandSlug()}-School-Partnership-Overview`}
        whatsappMessage={`Sharing the School Partnership Overview from ${BRAND.identity.name} (${BRAND.identity.city}) — practical, responsible AI literacy for Classes 8–10+:`}
      />

      <main className="py-8 px-4 sm:px-6 print:p-0 space-y-8 print:space-y-0">
        {/* Page 1: Executive Overview, Value & 4-Stage Student Journey */}
        <article className="brochure-sheet max-w-[210mm] mx-auto bg-white border border-brand-border shadow-sm rounded-xl print:border-0 print:shadow-none print:rounded-none p-7 sm:p-11 print:p-0">
          <BrochureHeader
            documentLabel="School Overview · Classes 8–10+"
            title="Practical, Responsible AI Education for Schools in Varanasi"
            subtitle="A structured briefing for principals, directors, trustees, and academic coordinators exploring age-appropriate AI literacy without disrupting core academics."
          />

          {/* Executive Summary Strip */}
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-6 mb-7 border-b border-brand-border">
            <div>
              <p className="text-xs font-medium text-slate-500">Target Grades</p>
              <p className="text-sm font-bold text-brand-navy mt-0.5">
                Primarily Classes 8–10
              </p>
              <p className="text-xs text-brand-slate mt-0.5">Adaptable for other senior grades</p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Delivery Options</p>
              <p className="text-sm font-bold text-brand-navy mt-0.5">
                Workshop or 12-Week Module
              </p>
              <p className="text-xs text-brand-slate mt-0.5">In-person sessions tailored to your timetable</p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Support Included</p>
              <p className="text-sm font-bold text-brand-navy mt-0.5">
                Teacher &amp; Parent Briefings
              </p>
              <p className="text-xs text-brand-slate mt-0.5">Classroom ethics &amp; home safety guidance</p>
            </div>
          </section>

          {/* Value for the Whole School */}
          <section className="mb-7">
            <h2 className="text-base font-bold text-brand-navy mb-3">
              01. Value for Management, Faculty, Parents, and Students
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {STAKEHOLDER_VALUES.map((group) => (
                <div
                  key={group.title}
                  className="p-4 rounded-lg bg-brand-surface-alt border border-brand-border break-inside-avoid"
                >
                  <h3 className="text-sm font-bold text-brand-navy mb-2">{group.title}</h3>
                  <ul className="space-y-1.5 text-xs text-slate-700 leading-relaxed">
                    {group.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-brand-primary shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* 4-Stage Student Journey */}
          <section className="mb-2">
            <h2 className="text-base font-bold text-brand-navy mb-3">
              02. The Four-Stage Student Learning Journey
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FOUR_STAGES.map((stage) => (
                <div
                  key={stage.stage}
                  className="p-4 rounded-lg border border-brand-border break-inside-avoid"
                >
                  <p className="font-mono text-xs font-semibold text-brand-primary mb-0.5">
                    {stage.stage}
                  </p>
                  <h3 className="text-sm font-bold text-brand-navy mb-1">{stage.title}</h3>
                  <p className="text-xs text-brand-slate leading-relaxed mb-2">{stage.summary}</p>
                  <ul className="space-y-1 text-xs text-slate-700 leading-relaxed">
                    {stage.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-1.5">
                        <span className="text-brand-primary font-bold" aria-hidden="true">
                          ·
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <BrochureFooter
            enquiryPath="/schools#enquiry"
            note="Indicative programme overview; final scope and schedule are co-designed with each school."
            pageLabel="Page 1 of 2"
          />
        </article>

        {/* Page 2: Sample 12-Week Structure, Responsible AI Principles & Implementation */}
        <article className="brochure-sheet brochure-page-break max-w-[210mm] mx-auto bg-white border border-brand-border shadow-sm rounded-xl print:border-0 print:shadow-none print:rounded-none p-7 sm:p-11 print:p-0">
          <div className="flex items-center justify-between gap-4 pb-4 mb-6 border-b border-brand-border">
            <p className="text-sm font-bold text-brand-navy">
              {BRAND.identity.name} · School Partnership Overview
            </p>
            <p className="text-xs text-slate-500">Curriculum Model &amp; Next Steps</p>
          </div>

          {/* Sample 12-Week Structure */}
          <section className="mb-7">
            <h2 className="text-base font-bold text-brand-navy mb-1">
              03. Illustrative 12-Week Programme Structure
            </h2>
            <p className="text-xs text-brand-slate mb-3">
              A sample model showing weekly progression. Schools may begin with a single 90-minute
              or half-day Introductory AI Awareness Workshop before scheduling a term-long module.
            </p>
            <div className="border border-brand-border rounded-lg divide-y divide-brand-border">
              {SAMPLE_12_WEEKS.map((block) => (
                <div
                  key={block.phase}
                  className="p-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 break-inside-avoid"
                >
                  <div className="sm:col-span-5">
                    <p className="font-mono text-xs font-semibold text-brand-primary">{block.phase}</p>
                    <p className="text-sm font-bold text-brand-navy mt-0.5">{block.focus}</p>
                  </div>
                  <p className="sm:col-span-7 text-xs text-slate-700 leading-relaxed">
                    {block.activities}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Responsible AI & Academic Integrity */}
          <section className="mb-7 break-inside-avoid">
            <h2 className="text-base font-bold text-brand-navy mb-3">
              04. Responsible AI &amp; Academic Integrity Commitments
            </h2>
            <div className="bg-brand-navy text-white rounded-lg p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {RESPONSIBLE_PRINCIPLES.map((item) => (
                <div key={item.title} className="space-y-1">
                  <p className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-300 shrink-0" aria-hidden="true" />
                    <span>{item.title}</span>
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed pl-5">{item.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Simple Implementation Process */}
          <section className="mb-7 break-inside-avoid">
            <h2 className="text-base font-bold text-brand-navy mb-3">
              05. Simple Four-Step Implementation Process
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 print:grid-cols-4 gap-3">
              {IMPLEMENTATION_STEPS.map((step) => (
                <div key={step.num} className="p-3.5 rounded-lg bg-brand-surface-alt border border-brand-border">
                  <p className="font-mono text-xs font-semibold text-brand-primary mb-1">{step.num}</p>
                  <h3 className="text-xs font-bold text-brand-navy mb-1">{step.title}</h3>
                  <p className="text-xs text-brand-slate leading-relaxed">{step.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Next Steps Callout */}
          <section className="p-5 rounded-lg border border-brand-border bg-brand-surface-alt break-inside-avoid">
            <h2 className="text-sm font-bold text-brand-navy mb-1.5">
              Schedule an Academic Briefing at Your School
            </h2>
            <p className="text-xs text-slate-700 leading-relaxed mb-3">
              We are available for in-person meetings across Varanasi or a scheduled call with your
              school leadership team to review timetable options, lab readiness, and proposed
              workshop dates.
            </p>
            <p className="text-xs text-brand-slate">
              <strong className="text-brand-navy">How to begin:</strong> Visit our School Partnership
              page and submit the short meeting request form, or forward this overview to your
              academic coordinator to shortlist a preferred format.
            </p>
          </section>

          <BrochureFooter
            enquiryPath="/schools#enquiry"
            note="Assessment is project-based (class exercises, fact-check rubrics, and showcase demos) rather than rote memorization tests."
            pageLabel="Page 2 of 2"
          />
        </article>
      </main>
    </div>
  );
}
