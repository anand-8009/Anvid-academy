import { useSearchParams } from 'react-router-dom';
import { Check } from 'lucide-react';
import { BRAND, getBrandSlug } from '../config/brand';
import { COURSES_DATA } from '../data/coursesData';
import { SeoHead } from '../components/seo/SeoHead';
import { BrochureToolbar } from '../components/brochure/BrochureToolbar';
import { BrochureHeader } from '../components/brochure/BrochureHeader';
import { BrochureFooter } from '../components/brochure/BrochureFooter';

export function CourseSyllabusBrochure() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeSlug = searchParams.get('course') ?? 'all';

  const selectedCourses =
    activeSlug !== 'all' && COURSES_DATA.some((c) => c.slug === activeSlug)
      ? COURSES_DATA.filter((c) => c.slug === activeSlug)
      : COURSES_DATA;

  const isSingle = selectedCourses.length === 1;
  const docTitle = isSingle
    ? `${getBrandSlug()}-Syllabus-${selectedCourses[0].level}`
    : `${getBrandSlug()}-Offline-Courses-Syllabus`;

  const backTo = isSingle ? `/courses/${selectedCourses[0].slug}` : '/courses';
  const backLabel = isSingle ? `Back to ${selectedCourses[0].level} Track` : 'Back to Offline Courses';

  const filterControls = (
    <div className="flex flex-wrap items-center gap-1 p-1 bg-brand-surface border border-brand-border rounded-lg">
      <button
        type="button"
        onClick={() => setSearchParams({})}
        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
          !isSingle
            ? 'bg-brand-navy text-white'
            : 'text-brand-slate hover:text-brand-navy'
        }`}
      >
        All 3 Tracks
      </button>
      {COURSES_DATA.map((course) => (
        <button
          key={course.slug}
          type="button"
          onClick={() => setSearchParams({ course: course.slug })}
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
            activeSlug === course.slug
              ? 'bg-brand-navy text-white'
              : 'text-brand-slate hover:text-brand-navy'
          }`}
        >
          {course.level}
        </button>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-100 print:bg-white text-brand-ink">
      <SeoHead
        title={
          isSingle
            ? `${selectedCourses[0].title} – Syllabus Sheet | ${BRAND.identity.name}`
            : `Offline AI Courses Syllabus Sheet – ${BRAND.identity.name}`
        }
        description={`Printable A4 course syllabus sheet covering modules, learning outcomes, prerequisites, and hands-on projects for ${BRAND.identity.name} in ${BRAND.identity.city}.`}
        path="/brochure/course-syllabus"
      />

      <BrochureToolbar
        backTo={backTo}
        backLabel={backLabel}
        documentTitle={docTitle}
        whatsappMessage={
          isSingle
            ? `Sharing the syllabus sheet for ${selectedCourses[0].title} (${selectedCourses[0].level} Track) at ${BRAND.identity.name}, ${BRAND.identity.city}:`
            : `Sharing the Offline AI Courses Syllabus Sheet from ${BRAND.identity.name}, ${BRAND.identity.city} (Beginner, Intermediate & Advanced tracks):`
        }
        filterControls={filterControls}
      />

      <main className="py-8 px-4 sm:px-6 print:p-0 space-y-8 print:space-y-0">
        {selectedCourses.map((course, index) => {
          const isFirst = index === 0;
          const totalPages = selectedCourses.length;
          return (
            <article
              key={course.slug}
              className={`brochure-sheet ${
                !isFirst ? 'brochure-page-break' : ''
              } max-w-[210mm] mx-auto bg-white border border-brand-border shadow-sm rounded-xl print:border-0 print:shadow-none print:rounded-none p-7 sm:p-11 print:p-0`}
            >
              {isFirst ? (
                <BrochureHeader
                  documentLabel={`Course Syllabus · ${course.level} Track`}
                  title={course.title}
                  subtitle={course.fullDescription}
                />
              ) : (
                <div className="pb-5 mb-6 border-b border-brand-border">
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <p className="text-xs font-semibold text-brand-navy">
                      {BRAND.identity.name} · {BRAND.identity.city}
                    </p>
                    <p className="text-xs font-semibold text-brand-primary">
                      Course Syllabus · {course.level} Track
                    </p>
                  </div>
                  <h2 className="text-2xl font-extrabold text-brand-navy tracking-tight mb-2">
                    {course.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">
                    {course.fullDescription}
                  </p>
                </div>
              )}

              {/* Course Snapshot Table */}
              <section className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-lg bg-brand-surface-alt border border-brand-border mb-6 text-xs break-inside-avoid">
                <div>
                  <p className="text-slate-500 font-medium">Delivery Format</p>
                  <p className="text-brand-navy font-semibold mt-0.5">{course.deliveryFormat}</p>
                </div>
                <div>
                  <p className="text-slate-500 font-medium">Duration</p>
                  <p className="text-brand-navy font-semibold mt-0.5">{course.duration}</p>
                </div>
                <div>
                  <p className="text-slate-500 font-medium">Batch Size &amp; Schedule</p>
                  <p className="text-brand-navy font-semibold mt-0.5">{course.batchSize}</p>
                  <p className="text-brand-slate mt-0.5">{course.batchSchedule}</p>
                </div>
                <div>
                  <p className="text-slate-500 font-medium">Fees &amp; Upcoming Batch</p>
                  <p className="text-brand-navy font-semibold mt-0.5">{course.feesPlaceholder}</p>
                  <p className="text-brand-slate mt-0.5">{course.upcomingBatch}</p>
                </div>
              </section>

              {/* Ideal Learner & Prerequisites */}
              <section className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6 break-inside-avoid">
                <div>
                  <h3 className="text-xs font-bold text-brand-navy mb-2">
                    Ideal Learner Profile
                  </h3>
                  <ul className="space-y-1.5 text-xs text-slate-700 leading-relaxed">
                    {course.idealLearnerProfile.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-brand-primary shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xs font-bold text-brand-navy mb-2">
                    Prerequisites
                  </h3>
                  <ul className="space-y-1.5 text-xs text-slate-700 leading-relaxed">
                    {course.prerequisites.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-brand-primary shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Modules */}
              <section className="mb-6">
                <h3 className="text-sm font-bold text-brand-navy mb-3">Modules &amp; Topics Covered</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {course.modules.map((mod) => (
                    <div
                      key={mod.title}
                      className="p-4 rounded-lg border border-brand-border break-inside-avoid"
                    >
                      <h4 className="text-xs sm:text-sm font-bold text-brand-navy mb-2">
                        {mod.title}
                      </h4>
                      <ul className="space-y-1 text-xs text-slate-700 leading-relaxed">
                        {mod.topics.map((topic) => (
                          <li key={topic} className="flex items-start gap-1.5">
                            <span className="text-brand-primary font-bold" aria-hidden="true">
                              ·
                            </span>
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Outcomes & Hands-On Projects */}
              <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 break-inside-avoid">
                <div className="p-4 rounded-lg bg-brand-surface-alt border border-brand-border">
                  <h3 className="text-xs font-bold text-brand-navy mb-2">Learning Outcomes</h3>
                  <ul className="space-y-1.5 text-xs text-slate-700 leading-relaxed">
                    {course.learningOutcomes.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-lg bg-brand-surface-alt border border-brand-border">
                  <h3 className="text-xs font-bold text-brand-navy mb-2">Hands-On Projects</h3>
                  <ul className="space-y-1.5 text-xs text-slate-700 leading-relaxed">
                    {course.handsOnProjects.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-brand-primary shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              <BrochureFooter
                enquiryPath={`/courses/${course.slug}#course-enquiry`}
                note="No job or income guarantees are claimed. Final batch dates and fees are shared directly once confirmed."
                pageLabel={totalPages > 1 ? `Page ${index + 1} of ${totalPages}` : 'Syllabus Sheet'}
              />
            </article>
          );
        })}
      </main>
    </div>
  );
}
