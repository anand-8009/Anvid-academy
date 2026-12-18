import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROJECTS_DATA } from '../data/projectsData';
import { SeoHead } from '../components/seo/SeoHead';
import { ResilientImage } from '../components/ui/ResilientImage';
import { ACADEMY_CONFIG } from '../data/academyConfig';

const AUDIENCE_FILTERS = ['All', 'Schools & Students', 'Offline AI Learners', 'Both Programmes'] as const;

export function ProjectsPage() {
  const [filter, setFilter] = useState<(typeof AUDIENCE_FILTERS)[number]>('All');

  const visibleProjects =
    filter === 'All'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.audience === filter);

  return (
    <>
      <SeoHead
        title="Projects & Learning Outcomes – Conceptual AI Project Examples"
        description="Explore conceptual practical AI projects learners can build—from AI study assistants and educational web prototypes to data stories and automation workflows."
        path="/projects"
      />

      {/* Hero */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-medium text-[#356BFF] mb-3">
                Projects &amp; Practical Outcomes
              </p>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0B1020] tracking-tight leading-[1.1] text-balance mb-4">
                Build real things instead of only watching videos.
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-4">
                Below are conceptual project blueprints showing the types of solutions school
                students and offline learners design during hands-on modules.
              </p>
              <p className="text-xs text-slate-500">
                Transparency note: Every card below is explicitly marked as a{' '}
                <strong>Conceptual Learning Example</strong> illustrating curriculum outcomes—not
                presented as past graduate work.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-slate-200">
                <ResilientImage
                  src={ACADEMY_CONFIG.assets.projectsShowcase}
                  alt="Student project desk with web interface prototype and system flow wireframe sketches"
                  fallbackTitle="Conceptual Project Showcase"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Showcase Grid */}
      <section className="py-16 bg-[#F6F8FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <h2 className="text-2xl font-bold text-[#0B1020]">Conceptual Project Gallery</h2>
            <div className="flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg">
              {AUDIENCE_FILTERS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    filter === item
                      ? 'bg-[#0B1020] text-white'
                      : 'text-slate-600 hover:text-[#0B1020]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {visibleProjects.map((project) => (
              <article
                key={project.slug}
                className="bg-white border border-slate-200 rounded-2xl p-7 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-slate-500 mb-2">
                    <span className="font-semibold text-[#356BFF]">Conceptual Learning Example</span>
                    <span aria-hidden="true"> · </span>
                    <span>{project.category}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{project.audience}</span>
                  </p>
                  <h3 className="text-xl font-bold text-[#0B1020] mb-4">{project.title}</h3>

                  <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
                    <div>
                      <p className="text-xs font-semibold text-[#0B1020]">Problem</p>
                      <p>{project.problem}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#0B1020]">Idea</p>
                      <p>{project.idea}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#0B1020]">
                        Tools or Concepts Used
                      </p>
                      <p>{project.toolsUsed.join(' · ')}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#0B1020]">
                        What the Learner Creates
                      </p>
                      <p>{project.whatLearnerCreates}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#0B1020]">Skills Demonstrated</p>
                      <p>{project.skillsDemonstrated.join(' · ')}</p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 bg-[#0B1020] text-white rounded-2xl p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold mb-1">
                Ready to see how students build projects like these?
              </h3>
              <p className="text-sm text-slate-300">
                Choose the School Partnership Programme or our Offline AI Courses in Varanasi.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/schools"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#356BFF] rounded-lg hover:bg-[#2755D8]"
              >
                <span>School Programme</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B1020] bg-white rounded-lg hover:bg-slate-100"
              >
                <span>Offline Courses</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
