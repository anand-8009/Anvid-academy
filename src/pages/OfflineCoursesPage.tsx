import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, FileDown } from 'lucide-react';
import { ACADEMY_CONFIG } from '../data/academyConfig';
import { COURSES_DATA } from '../data/coursesData';
import { FAQS_DATA } from '../data/faqsData';
import { SeoHead } from '../components/seo/SeoHead';
import { ResilientImage } from '../components/ui/ResilientImage';
import { FaqAccordion } from '../components/ui/FaqAccordion';
import { CourseEnquiryForm } from '../components/forms/CourseEnquiryForm';
import type { CourseLevel } from '../types/academy';

const LEVEL_FILTERS: ('All' | CourseLevel)[] = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export function OfflineCoursesPage() {
  const [selectedLevel, setSelectedLevel] = useState<'All' | CourseLevel>('All');

  const visibleCourses =
    selectedLevel === 'All'
      ? COURSES_DATA
      : COURSES_DATA.filter((course) => course.level === selectedLevel);

  const courseFaqs = FAQS_DATA.filter(
    (f) => f.category === 'Offline Courses' || f.category === 'Admission and Fees'
  );

  return (
    <>
      <SeoHead
        title="Offline AI Courses in Varanasi – Practical Hands-On Training"
        description="Join in-person offline AI courses in Varanasi for college students, graduates, and beginners. Learn practical AI tools, prompt engineering, and no-code prototypes."
        path="/courses"
      />

      {/* 1. Hero & Introduction to practical AI learning */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-medium text-[#356BFF] mb-3">
                Offline AI Skills Training · Varanasi, Uttar Pradesh
              </p>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0B1020] tracking-tight leading-[1.1] text-balance mb-5">
                Stop Just Hearing About AI. Start Using It.
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-7 max-w-xl">
                Practical, in-person AI training in Varanasi designed to turn curiosity into real,
                repeatable capability—whether you are studying in college, graduating soon, or
                starting from a non-technical background.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#courses-list"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#356BFF] rounded-lg hover:bg-[#2755D8] transition-colors whitespace-nowrap"
                >
                  <span>Explore Offline AI Courses</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <Link
                  to="/brochure/course-syllabus"
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#182033] bg-[#F6F8FC] border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap"
                >
                  <FileDown className="w-4 h-4 text-[#356BFF]" aria-hidden="true" />
                  <span>Course Syllabus Sheet</span>
                </Link>
              </div>
              <p className="mt-3 text-xs text-slate-500">
                Not sure which track fits?{' '}
                <a
                  href="#enquiry"
                  className="font-medium text-[#356BFF] hover:text-[#2755D8] underline underline-offset-2"
                >
                  Book a counselling call
                </a>
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] lg:min-h-[400px] rounded-2xl overflow-hidden border border-slate-200">
                <ResilientImage
                  src={ACADEMY_CONFIG.assets.offlineLab}
                  alt="Learners practicing AI workflows and web prototypes in an offline Varanasi classroom"
                  fallbackTitle="In-Person AI Training Lab"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Who should join & 3. Potential skills learners can develop */}
      <section className="py-16 lg:py-20 bg-[#F6F8FC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white border border-slate-200 rounded-2xl p-7 sm:p-8">
              <p className="text-xs font-medium text-[#356BFF] mb-2">Who Should Join</p>
              <h2 className="text-2xl font-bold text-[#0B1020] mb-4">
                Built for everyday learners—not just programmers.
              </h2>
              <ul className="space-y-3 text-sm text-slate-600 leading-relaxed">
                {[
                  'College students across Arts, Commerce, Science, Management, and Engineering',
                  'Fresh graduates wanting practical digital fluency before entering the workplace',
                  'Beginners interested in AI who do not know where to start',
                  'Learners from non-technical backgrounds seeking plain-English guidance',
                  'Early-career professionals and local entrepreneurs exploring faster workflows',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#356BFF] shrink-0 mt-1" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-7 sm:p-8">
              <p className="text-xs font-medium text-[#356BFF] mb-2">Potential Learning Areas</p>
              <h2 className="text-2xl font-bold text-[#0B1020] mb-3">
                Practical skills explored across our tracks.
              </h2>
              <p className="text-xs text-slate-500 mb-4">
                Topics vary by course level below; see individual course pages for exact modules.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#182033]">
                {[
                  'AI fundamentals & plain-English literacy',
                  'Prompt engineering & structured communication',
                  'AI tools for study, research & productivity',
                  'AI-assisted content & creative workflows',
                  'No-code website & prototype creation',
                  'Introduction to data analysis & automation',
                  'Understanding AI workflows & agent concepts',
                  'Responsible & critical use of AI',
                ].map((skill) => (
                  <div
                    key={skill}
                    className="p-3 rounded-lg bg-[#F6F8FC] border border-slate-200 text-xs sm:text-sm font-medium"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Course Modules & Levels (Beginner, Intermediate, Advanced) */}
      <section id="courses-list" className="py-16 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium text-[#356BFF] mb-2">Structured Pathways</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1020] tracking-tight">
                Course Tracks by Experience Level
              </h2>
            </div>

            <div className="flex items-center gap-1 p-1 bg-[#F6F8FC] border border-slate-200 rounded-lg w-fit">
              {LEVEL_FILTERS.map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setSelectedLevel(level)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    selectedLevel === level
                      ? 'bg-white text-[#0B1020] shadow-sm border border-slate-200'
                      : 'text-slate-600 hover:text-[#0B1020]'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {visibleCourses.map((course) => (
              <article
                key={course.slug}
                className="bg-[#F6F8FC] border border-slate-200 rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-slate-500 mb-2">
                    <span className="font-semibold text-[#356BFF]">{course.level} Track</span>
                    <span aria-hidden="true"> · </span>
                    <span>Offline Varanasi</span>
                  </p>
                  <h3 className="text-xl font-bold text-[#0B1020] mb-3">{course.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {course.shortDescription}
                  </p>

                  <div className="space-y-2 text-xs text-slate-600 border-t border-slate-200 pt-4 mb-6">
                    <p>
                      <strong className="text-[#0B1020]">Duration:</strong> {course.duration}
                    </p>
                    <p>
                      <strong className="text-[#0B1020]">Schedule:</strong> {course.batchSchedule}
                    </p>
                    <p>
                      <strong className="text-[#0B1020]">Fees:</strong> {course.feesPlaceholder}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to={`/courses/${course.slug}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0B1020] rounded-lg hover:bg-[#182033] transition-colors whitespace-nowrap"
                  >
                    <span>View Course Syllabus</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to={`/brochure/course-syllabus?course=${course.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#356BFF] hover:text-[#2755D8] whitespace-nowrap"
                  >
                    <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>PDF Sheet</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Hands-on Projects & 6. Teaching Methodology */}
      <section className="py-16 lg:py-20 bg-[#F6F8FC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div className="bg-white border border-slate-200 rounded-2xl p-7 sm:p-8">
              <p className="text-xs font-medium text-[#356BFF] mb-2">Hands-On Projects</p>
              <h2 className="text-2xl font-bold text-[#0B1020] mb-3">
                Practice through realistic mini-projects.
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                Every course includes guided in-class activities where you turn ideas into
                testable work—such as study blueprints, verified research summaries, data charts, or
                no-code web prototypes.
              </p>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#356BFF] hover:text-[#2755D8]"
              >
                <span>See Conceptual Project Examples</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-7 sm:p-8">
              <p className="text-xs font-medium text-[#356BFF] mb-2">Teaching Methodology</p>
              <h2 className="text-2xl font-bold text-[#0B1020] mb-3">
                How offline sessions run in Varanasi.
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
                <li>1. Short, clear concept explanation using everyday examples.</li>
                <li>2. Live demonstration on screen showing mistakes as well as successes.</li>
                <li>3. Guided hands-on laptop exercises with direct mentor feedback.</li>
                <li>4. Critical review of accuracy, ethics, and real-world usefulness.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Batch Structure & 8. Schedule / Fees Placeholders & 9. Admission Process */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-[#F6F8FC] border border-slate-200 rounded-2xl p-6">
              <p className="font-mono text-xs text-[#356BFF] mb-2">Format &amp; Batch Size</p>
              <h3 className="text-lg font-bold text-[#0B1020] mb-2">Small In-Person Cohorts</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Intentionally compact offline classrooms in Varanasi so every learner receives
                individual attention during laptop exercises. Exact batch caps are updated per
                track.
              </p>
            </div>

            <div className="bg-[#F6F8FC] border border-slate-200 rounded-2xl p-6">
              <p className="font-mono text-xs text-[#356BFF] mb-2">Schedule &amp; Fees</p>
              <h3 className="text-lg font-bold text-[#0B1020] mb-2">Upcoming Batches &amp; Fees</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Weekday and weekend Varanasi batch dates, seat availability, and fee details are
                shared directly during your counselling call so you can choose a schedule that fits
                your college or work routine.
              </p>
            </div>

            <div className="bg-[#F6F8FC] border border-slate-200 rounded-2xl p-6">
              <p className="font-mono text-xs text-[#356BFF] mb-2">Admission Steps</p>
              <h3 className="text-lg font-bold text-[#0B1020] mb-2">Simple Counselling First</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Submit an enquiry → Have a short counselling conversation to pick the right level →
                Confirm your preferred batch timing → Begin in-person classes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FAQs & 11. Final Admission Enquiry CTA */}
      <section id="enquiry" className="py-16 lg:py-24 bg-[#F6F8FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-medium text-[#356BFF] mb-2">Admissions &amp; Clarity</p>
                <h2 className="text-3xl font-bold text-[#0B1020] tracking-tight mb-3 text-balance">
                  Ask about upcoming Varanasi batches.
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Not sure whether Beginner or Intermediate fits your current experience? Book a
                  counselling call or send your questions below.
                </p>
              </div>
              <FaqAccordion items={courseFaqs} />
            </div>

            <div className="lg:col-span-7">
              <CourseEnquiryForm
                sourcePage="/courses"
                ctaLabel="Ask About Upcoming Batches"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
