import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { ACADEMY_CONFIG } from '../data/academyConfig';
import { FAQS_DATA } from '../data/faqsData';
import { SeoHead } from '../components/seo/SeoHead';
import { ResilientImage } from '../components/ui/ResilientImage';
import { FaqAccordion } from '../components/ui/FaqAccordion';
import { SchoolEnquiryForm } from '../components/forms/SchoolEnquiryForm';

const FOUR_STAGES = [
  {
    stage: 'Stage 01',
    title: 'Understand AI',
    summary: 'Learn what AI is, how it works, and where students already encounter it.',
    points: [
      'Plain-language introduction to machine patterns and prediction',
      'Understanding why AI tools sound confident even when inaccurate',
      'Recognizing AI inside search, media feeds, and daily apps',
    ],
  },
  {
    stage: 'Stage 02',
    title: 'Use AI',
    summary: 'Explore AI assistants, structured prompting, research, and study productivity.',
    points: [
      'Formulating clear, context-rich questions for deeper understanding',
      'Using AI as an active study guide rather than a homework shortcut',
      'Checking every output against school textbooks and trusted sources',
    ],
  },
  {
    stage: 'Stage 03',
    title: 'Create with AI',
    summary: 'Develop simple projects, websites, and prototypes in guided teams.',
    points: [
      'Identifying practical school or community challenges to solve',
      'Planning and building clean educational web prototypes or guides',
      'Documenting and presenting student work during a showcase session',
    ],
  },
  {
    stage: 'Stage 04',
    title: 'Use AI Responsibly',
    summary: 'Understand privacy, bias, misinformation, deepfakes, and safe boundaries.',
    points: [
      'Protecting personal student and family information online',
      'Spotting manipulated media, deepfakes, and misleading claims',
      'Practicing honest academic attribution and critical judgement',
    ],
  },
];

const SAMPLE_12_WEEKS = [
  {
    phase: 'Weeks 1–3 · Foundation & Curiosity',
    focus: 'Understand AI',
    activities:
      'Interactive classroom analogies, distinguishing rules-based software from pattern-based AI, and spotting everyday AI systems.',
  },
  {
    phase: 'Weeks 4–6 · Guided Prompting & Study Habits',
    focus: 'Use AI',
    activities:
      'Hands-on prompt clarity exercises, comparing weak vs structured questions, and building textbook-verified revision notes.',
  },
  {
    phase: 'Weeks 7–9 · Responsible AI & Media Literacy',
    focus: 'Use AI Responsibly',
    activities:
      'Evaluating real vs synthetic images, discussing bias and data privacy, and classroom debate on ethical technology use.',
  },
  {
    phase: 'Weeks 10–12 · Mini Innovation Project & Showcase',
    focus: 'Create with AI',
    activities:
      'Small student teams design an educational guide, awareness campaign, or simple web prototype and present it to teachers and peers.',
  },
];

export function SchoolPartnershipPage() {
  const [selectedStage, setSelectedStage] = useState(0);
  const schoolFaqs = FAQS_DATA.filter((f) => f.category === 'School Partnership Questions');

  return (
    <>
      <SeoHead
        title="School Partnership Programme – AI Education for Schools in Varanasi"
        description="Bring practical, responsible AI education to your school in Varanasi. Structured AI workshops, teacher orientation, and 12-week adaptable literacy programmes for Classes 8–10."
        path="/schools"
      />

      {/* Hero */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-medium text-[#356BFF] mb-3">
                School Partnership Programme · Varanasi &amp; Nearby Regions
              </p>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0B1020] tracking-tight leading-[1.1] text-balance mb-5">
                Bring Practical AI Education to Your School.
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-7 max-w-xl">
                We collaborate with school principals, directors, and academic coordinators to
                introduce structured, age-appropriate AI literacy—starting primarily with Classes
                8–10 and adaptable to your school calendar.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#enquiry"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#356BFF] rounded-lg hover:bg-[#2755D8] transition-colors whitespace-nowrap"
                >
                  <span>Discuss an AI Programme for Your School</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#curriculum"
                  className="inline-flex items-center justify-center px-5 py-3.5 text-sm font-semibold text-[#182033] bg-[#F6F8FC] border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap"
                >
                  View Sample 12-Week Structure
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] lg:min-h-[400px] rounded-2xl overflow-hidden border border-slate-200">
                <ResilientImage
                  src={ACADEMY_CONFIG.assets.schoolClassroom}
                  alt="Educator guiding high school students during a practical classroom AI session"
                  fallbackTitle="Practical AI Classrooms"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stakeholders Benefit Grid */}
      <section className="py-16 lg:py-20 bg-[#F6F8FC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium text-[#356BFF] mb-2">Designed for the Whole School</p>
            <h2 className="text-3xl font-bold text-[#0B1020] tracking-tight text-balance">
              Clear value for management, teachers, parents, and students.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'For Principals & Management',
                points: [
                  'A structured, credible way to introduce future-ready digital literacy without disrupting core academics',
                  'Flexible formats—from introductory awareness workshops to term-long modules',
                ],
              },
              {
                title: 'For Teachers & Coordinators',
                points: [
                  'Dedicated teacher orientation sessions covering classroom tools and academic integrity',
                  'Practical classroom activity plans and clear project evaluation rubrics',
                ],
              },
              {
                title: 'For Parents',
                points: [
                  'Parent awareness briefings explaining safe, constructive AI boundaries at home',
                  'Reassurance that children learn critical thinking rather than shortcut copying',
                ],
              },
              {
                title: 'For Students (Classes 8–10+)',
                points: [
                  'Plain-language understanding paired with hands-on creation and teamwork',
                  'Confidence to use digital tools ethically and build tangible mini-projects',
                ],
              },
            ].map((card) => (
              <div key={card.title} className="bg-white border border-slate-200 rounded-2xl p-6">
                <h3 className="text-base font-bold text-[#0B1020] mb-3">{card.title}</h3>
                <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
                  {card.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#356BFF] shrink-0 mt-1" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Your Students Will Experience (4 Learning Stages) */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium text-[#356BFF] mb-2">Student Journey</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1020] tracking-tight text-balance">
              What Your Students Will Experience
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-2">
              {FOUR_STAGES.map((stage, idx) => (
                <button
                  key={stage.stage}
                  type="button"
                  onClick={() => setSelectedStage(idx)}
                  className={`w-full text-left p-5 rounded-xl border transition-colors cursor-pointer ${
                    selectedStage === idx
                      ? 'bg-[#0B1020] text-white border-[#0B1020]'
                      : 'bg-[#F6F8FC] text-[#182033] border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span
                    className={`block font-mono text-xs mb-1 ${
                      selectedStage === idx ? 'text-[#8B5CF6]' : 'text-[#356BFF]'
                    }`}
                  >
                    {stage.stage}
                  </span>
                  <span className="block text-base font-bold">{stage.title}</span>
                </button>
              ))}
            </div>

            <div className="lg:col-span-7 bg-[#F6F8FC] border border-slate-200 rounded-2xl p-7 sm:p-10">
              <p className="font-mono text-xs text-[#356BFF] mb-2">
                {FOUR_STAGES[selectedStage].stage}
              </p>
              <h3 className="text-2xl font-bold text-[#0B1020] mb-3">
                {FOUR_STAGES[selectedStage].title}
              </h3>
              <p className="text-base text-slate-600 leading-relaxed mb-6">
                {FOUR_STAGES[selectedStage].summary}
              </p>
              <ul className="space-y-3">
                {FOUR_STAGES[selectedStage].points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-[#182033]">
                    <Check className="w-4 h-4 text-[#356BFF] shrink-0 mt-1" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Sample 12-Week Adaptable Structure & Offerings */}
      <section id="curriculum" className="py-16 lg:py-20 bg-[#F6F8FC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-medium text-[#356BFF] mb-2">
              Illustrative Curriculum Model
            </p>
            <h2 className="text-3xl font-bold text-[#0B1020] tracking-tight mb-3 text-balance">
              Sample 12-Week Programme Structure
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              This is a sample framework to show how learning builds week by week. The final scope,
              grade levels, and session schedule are adapted directly to your school’s requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {SAMPLE_12_WEEKS.map((block) => (
              <div key={block.phase} className="bg-white border border-slate-200 rounded-2xl p-6">
                <p className="font-mono text-xs text-[#356BFF] mb-1">{block.phase}</p>
                <h3 className="text-lg font-bold text-[#0B1020] mb-2">{block.focus}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{block.activities}</p>
              </div>
            ))}
          </div>

          {/* Introductory Workshops, Activities, Teacher Orientation & Implementation */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6">
              <h3 className="text-base font-bold text-[#0B1020] mb-2">
                Introductory AI Awareness Workshop
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Start with a focused 90-minute or half-day orientation workshop for Classes 8–10 so
                faculty and students experience our practical teaching style before committing to a
                full term.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-6">
              <h3 className="text-base font-bold text-[#0B1020] mb-2">
                Measuring Learning Through Projects
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Instead of rote memorization tests, student progress is observed through classroom
                exercises, critical verification checklists, and a concluding student project
                showcase.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-6">
              <h3 className="text-base font-bold text-[#0B1020] mb-2">
                Teacher &amp; Parent Engagement
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Includes optional faculty orientation sessions on classroom AI guidelines and parent
                awareness conversations on safe digital habits.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* School Implementation Process */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium text-[#356BFF] mb-2">How We Collaborate</p>
            <h2 className="text-3xl font-bold text-[#0B1020] tracking-tight">
              Simple school implementation process
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                num: '01',
                title: 'Initial Academic Meeting',
                text: 'Meet with our team to discuss your target grades, timetable, and lab facilities.',
              },
              {
                num: '02',
                title: 'Tailored Programme Plan',
                text: 'Choose an introductory workshop, 12-week literacy track, or custom schedule.',
              },
              {
                num: '03',
                title: 'Teacher Briefing & Launch',
                text: 'Align with faculty coordinators and begin interactive student sessions.',
              },
              {
                num: '04',
                title: 'Student Project Showcase',
                text: 'Conclude with practical student demonstrations and clear learning reflections.',
              },
            ].map((step) => (
              <div key={step.num} className="bg-[#F6F8FC] border border-slate-200 rounded-xl p-6">
                <p className="font-mono text-xs font-semibold text-[#356BFF] mb-2">{step.num}</p>
                <h3 className="text-base font-bold text-[#0B1020] mb-2">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* School Management FAQs + Enquiry Form */}
      <section id="enquiry" className="py-16 lg:py-24 bg-[#F6F8FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-medium text-[#356BFF] mb-2">School Decision Makers</p>
                <h2 className="text-3xl font-bold text-[#0B1020] tracking-tight mb-3 text-balance">
                  Let’s discuss an AI programme tailored to your school.
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Whether you are exploring a single awareness seminar or a full-term practical AI
                  programme for Classes 8–10, our team is ready to meet in person in Varanasi or on
                  a scheduled call.
                </p>
              </div>

              <FaqAccordion items={schoolFaqs} />
            </div>

            <div className="lg:col-span-7">
              <SchoolEnquiryForm
                sourcePage="/schools"
                ctaLabel="Discuss an AI Programme for Your School"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
