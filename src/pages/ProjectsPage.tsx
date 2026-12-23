import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, Lightbulb, Wrench, Sparkles, CheckCircle2 } from 'lucide-react';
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

      {/* Visual Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-navy-deep via-brand-navy to-brand-navy-mid text-white">
        <div className="absolute inset-0 bg-grid-dark opacity-50 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-blue-200">
                <Sparkles className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
                <span>Hands-On Outcomes</span>
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-balance">
                Build real things—not just watch videos.
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-lg">
                Preview the types of working guides, websites, and campaigns students build in our
                Varanasi labs.
              </p>
              <p className="inline-flex items-center gap-2 text-xs text-blue-200/90 bg-white/5 border border-white/10 rounded-lg px-3 py-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>Each card is a Conceptual Learning Example illustrating course outcomes.</span>
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden border border-white/20 shadow-2xl aspect-[16/10]">
                <ResilientImage
                  src={ACADEMY_CONFIG.assets.projectsShowcase}
                  alt="Student project desk with web interface prototype and system flow wireframe sketches"
                  fallbackTitle="Conceptual Project Showcase"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/60 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Visual Project Gallery */}
      <section className="py-16 bg-brand-surface bg-dot-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy">
              Project Gallery
            </h2>
            <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-slate-200 rounded-xl shadow-sm">
              {AUDIENCE_FILTERS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    filter === item
                      ? 'bg-brand-navy text-white'
                      : 'text-slate-600 hover:text-brand-navy hover:bg-slate-50'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {visibleProjects.map((project, idx) => {
              const isFeaturedLast =
                visibleProjects.length % 2 === 1 && idx === visibleProjects.length - 1;
              return (
                <article
                  key={project.slug}
                  className={`group bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between ${
                    isFeaturedLast ? 'md:col-span-2 md:grid md:grid-cols-12' : ''
                  }`}
                >
                  <div className={isFeaturedLast ? 'md:contents' : ''}>
                    {/* Cover Image Banner */}
                    <div
                      className={`relative overflow-hidden bg-slate-900 ${
                        isFeaturedLast ? 'aspect-[16/9] md:aspect-auto md:col-span-5 md:h-full' : 'aspect-[16/9]'
                      }`}
                    >
                      <ResilientImage
                        src={project.image || ACADEMY_CONFIG.assets.projectsShowcase}
                        alt={project.title}
                        fallbackTitle={project.category}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-brand-navy/20 to-transparent" />
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                        <span className="px-3 py-1 rounded-full bg-white/95 text-brand-navy text-[11px] font-bold shadow-sm">
                          {project.category}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-brand-primary text-white text-[11px] font-semibold shadow-sm">
                          {project.audience}
                        </span>
                      </div>
                      <h3 className="absolute bottom-4 left-5 right-5 text-xl sm:text-2xl font-extrabold text-white leading-tight">
                        {project.title}
                      </h3>
                    </div>

                    {/* Scannable Visual Grid */}
                    <div
                      className={`p-6 space-y-4 ${
                        isFeaturedLast ? 'md:col-span-7 md:p-8 flex flex-col justify-center' : ''
                      }`}
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-100">
                          <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-800 mb-1">
                            <Target className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Challenge</span>
                          </p>
                          <p className="text-xs text-slate-700 leading-relaxed">{project.problem}</p>
                        </div>
                        <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-100">
                          <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-primary mb-1">
                            <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Output</span>
                          </p>
                          <p className="text-xs text-slate-700 leading-relaxed">
                            {project.whatLearnerCreates}
                          </p>
                        </div>
                      </div>

                      {/* Tool Pills */}
                      <div>
                        <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                          <Wrench className="w-3 h-3" aria-hidden="true" />
                          <span>Tools &amp; Concepts</span>
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {project.toolsUsed.map((tool) => (
                            <span
                              key={tool}
                              className="px-2.5 py-1 rounded-lg bg-brand-surface border border-slate-200 text-[11px] font-semibold text-slate-700"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Skill Chips */}
                      <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                        {project.skillsDemonstrated.map((skill) => (
                          <span
                            key={skill}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-medium"
                          >
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" aria-hidden="true" />
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-14 bg-gradient-to-r from-brand-navy-deep to-brand-navy-mid text-white rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
            <div>
              <h3 className="text-2xl font-extrabold mb-1">
                Want to build projects like these?
              </h3>
              <p className="text-sm text-slate-300">
                Join our School Partnership or Offline AI Courses in Varanasi.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/schools"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-brand-primary rounded-xl hover:bg-brand-primary-hover"
              >
                <span>School Programme</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-brand-navy bg-white rounded-xl hover:bg-slate-100"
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
