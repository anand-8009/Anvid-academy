import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, FileDown } from 'lucide-react';
import { COURSES_DATA } from '../data/coursesData';
import { ACADEMY_CONFIG } from '../data/academyConfig';
import { SeoHead } from '../components/seo/SeoHead';
import { FaqAccordion } from '../components/ui/FaqAccordion';
import { CourseEnquiryForm } from '../components/forms/CourseEnquiryForm';

export function CourseDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const course = COURSES_DATA.find((c) => c.slug === slug);

  if (!course) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold text-brand-navy mb-3">Course Not Found</h1>
        <p className="text-brand-slate mb-6">
          The requested course track could not be found. Browse our available offline courses
          below.
        </p>
        <Link
          to="/courses"
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-brand-primary rounded-lg hover:bg-brand-primary-hover"
        >
          View All Offline AI Courses
        </Link>
      </div>
    );
  }

  return (
    <>
      <SeoHead
        title={`${course.title} – Offline AI Course in Varanasi`}
        description={course.shortDescription}
        path={`/courses/${course.slug}`}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'Course',
          name: course.title,
          description: course.shortDescription,
          educationalLevel: course.level,
          provider: {
            '@type': 'EducationalOrganization',
            name: ACADEMY_CONFIG.name,
          },
        }}
      />

      {/* Header */}
      <section className="bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <Link
            to="/courses"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-brand-navy mb-6"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Offline AI Courses</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-brand-primary mb-2">
                <span>{course.level} Level</span>
                <span aria-hidden="true"> · </span>
                <span>In-Person Varanasi</span>
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-navy tracking-tight leading-[1.1] text-balance mb-4">
                {course.title}
              </h1>
              <p className="text-base sm:text-lg text-brand-slate leading-relaxed max-w-2xl">
                {course.fullDescription}
              </p>
            </div>

            {/* Key Batch Info Summary Card (Editable Placeholders) */}
            <div className="lg:col-span-5 bg-brand-surface border border-brand-border rounded-2xl p-6 space-y-3 text-sm">
              <h2 className="text-base font-bold text-brand-navy pb-2 border-b border-brand-border">
                Course Snapshot
              </h2>
              <div>
                <p className="text-xs text-slate-500">Duration</p>
                <p className="font-medium text-brand-navy">{course.duration}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Delivery Format</p>
                <p className="font-medium text-brand-navy">{course.deliveryFormat}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Batch Size &amp; Schedule</p>
                <p className="font-medium text-brand-navy">{course.batchSize}</p>
                <p className="text-xs text-brand-slate mt-0.5">{course.batchSchedule}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Upcoming Batch</p>
                <p className="font-medium text-brand-navy">{course.upcomingBatch}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Fees</p>
                <p className="font-medium text-brand-navy">{course.feesPlaceholder}</p>
              </div>
              <div className="pt-2 space-y-2.5">
                <a
                  href="#course-enquiry"
                  className="block w-full text-center px-5 py-3 text-sm font-semibold text-white bg-brand-primary rounded-lg hover:bg-brand-primary-hover transition-colors"
                >
                  Ask About Upcoming Batches
                </a>
                <Link
                  to={`/brochure/course-syllabus?course=${course.slug}`}
                  className="inline-flex items-center justify-center gap-2 w-full px-5 py-2.5 text-sm font-semibold text-brand-ink bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <FileDown className="w-4 h-4 text-brand-primary" aria-hidden="true" />
                  <span>Course Syllabus Sheet (PDF)</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ideal Learner & Prerequisites */}
      <section className="py-14 bg-brand-surface border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white border border-brand-border rounded-2xl p-7">
            <h2 className="text-xl font-bold text-brand-navy mb-4">Ideal Learner Profile</h2>
            <ul className="space-y-2.5 text-sm text-brand-slate leading-relaxed">
              {course.idealLearnerProfile.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-brand-primary shrink-0 mt-1" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-brand-border rounded-2xl p-7">
            <h2 className="text-xl font-bold text-brand-navy mb-4">Prerequisites</h2>
            <ul className="space-y-2.5 text-sm text-brand-slate leading-relaxed">
              {course.prerequisites.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-brand-primary shrink-0 mt-1" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Modules & Topics */}
      <section className="py-14 bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy tracking-tight mb-8">
            Modules &amp; Topics Covered
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {course.modules.map((mod) => (
              <div key={mod.title} className="bg-brand-surface border border-brand-border rounded-2xl p-6">
                <h3 className="text-lg font-bold text-brand-navy mb-3">{mod.title}</h3>
                <ul className="space-y-2 text-sm text-brand-slate leading-relaxed">
                  {mod.topics.map((topic) => (
                    <li key={topic} className="flex items-start gap-2">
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
        </div>
      </section>

      {/* Learning Outcomes & Hands-On Projects */}
      <section className="py-14 bg-brand-surface border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white border border-brand-border rounded-2xl p-7">
            <h2 className="text-xl font-bold text-brand-navy mb-4">Learning Outcomes</h2>
            <ul className="space-y-2.5 text-sm text-brand-slate leading-relaxed">
              {course.learningOutcomes.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-brand-primary shrink-0 mt-1" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-brand-border rounded-2xl p-7">
            <h2 className="text-xl font-bold text-brand-navy mb-4">Hands-On Projects</h2>
            <ul className="space-y-2.5 text-sm text-brand-slate leading-relaxed">
              {course.handsOnProjects.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-brand-primary shrink-0 mt-1" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Course FAQs & Enquiry */}
      <section id="course-enquiry" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-brand-navy mb-2">Course Questions</h2>
              <p className="text-sm text-brand-slate">
                Have questions before joining? Read common answers below or send an enquiry.
              </p>
            </div>
            <FaqAccordion items={course.faqs} />
          </div>

          <div className="lg:col-span-7">
            <CourseEnquiryForm
              sourcePage={`/courses/${course.slug}`}
              defaultCourseSlug={course.slug}
              heading={`Enquire About ${course.title}`}
            />
          </div>
        </div>
      </section>
    </>
  );
}
