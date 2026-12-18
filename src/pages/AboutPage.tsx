import { Link } from 'react-router-dom';
import { ArrowRight, User } from 'lucide-react';
import { ACADEMY_CONFIG, TEAM_MEMBERS } from '../data/academyConfig';
import { SeoHead } from '../components/seo/SeoHead';
import { ResilientImage } from '../components/ui/ResilientImage';

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Us – Our Mission & Philosophy in Varanasi"
        description="Learn why Fusion AI Skill Academy started in Varanasi, our hands-on teaching philosophy, and our vision for practical, responsible AI education."
        path="/about"
      />

      {/* Hero */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-medium text-[#356BFF] mb-3">
                About Fusion AI Skill Academy · Varanasi
              </p>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0B1020] tracking-tight leading-[1.1] text-balance mb-5">
                Making practical AI education honest, human, and accessible.
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                We started in Varanasi with a straightforward observation: artificial intelligence
                is changing how students learn and how professionals work, yet local learners are
                often left choosing between intimidating technical courses and shallow social media
                hype.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-slate-200">
                <ResilientImage
                  src={ACADEMY_CONFIG.assets.aboutVaranasi}
                  alt="Modern educational campus architecture in Varanasi combining warm sandstone and glass"
                  fallbackTitle="Fusion AI Skill Academy, Varanasi"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Vision */}
      <section className="py-16 lg:py-20 bg-[#F6F8FC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white border border-slate-200 rounded-2xl p-8">
            <p className="text-xs font-medium text-[#356BFF] mb-2">The Problem We Solve</p>
            <h2 className="text-2xl font-bold text-[#0B1020] mb-4">
              Closing the gap between awareness and capability.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
              Millions of students now have AI tools in their pockets, yet few are shown how to
              think critically about what those tools produce, verify claims, protect privacy, or
              build meaningful digital projects.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Meanwhile, schools want structured guidance that respects academic honesty rather than
              encouraging shortcuts.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-8">
            <p className="text-xs font-medium text-[#356BFF] mb-2">Our Vision</p>
            <h2 className="text-2xl font-bold text-[#0B1020] mb-4">
              Creators and critical thinkers—not passive consumers.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
              Our vision is to build a trusted AI learning hub in Varanasi where school students,
              college learners, and early-career professionals gain practical fluency grounded in
              real problem-solving.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Every session reinforces our core message: <strong>Learn AI. Build with AI. Think Beyond AI.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* Teaching Philosophy */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium text-[#356BFF] mb-2">Teaching Philosophy</p>
            <h2 className="text-3xl font-bold text-[#0B1020] tracking-tight">
              Five principles behind every classroom session.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Learn by doing, not just watching',
                desc: 'Concepts are paired immediately with hands-on exercises on real laptops and tablets.',
              },
              {
                title: 'Simple, clear language',
                desc: 'We explain ideas in everyday English so non-technical learners feel welcome from day one.',
              },
              {
                title: 'Real-world demonstrations',
                desc: 'We test live prompts and workflows openly—including where AI tools make mistakes.',
              },
              {
                title: 'Build projects over collecting certificates',
                desc: 'Meaningful learning shows up in tangible study systems, research briefs, and web prototypes.',
              },
              {
                title: 'Critical and responsible thinking',
                desc: 'Privacy, bias, deepfake awareness, and honest attribution sit at the core of our curriculum.',
              },
            ].map((item) => (
              <div key={item.title} className="bg-[#F6F8FC] border border-slate-200 rounded-xl p-6">
                <h3 className="text-base font-bold text-[#0B1020] mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder & Team Profiles (Editable Placeholders) */}
      <section className="py-16 lg:py-20 bg-[#F6F8FC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium text-[#356BFF] mb-2">Leadership &amp; Educators</p>
            <h2 className="text-3xl font-bold text-[#0B1020] tracking-tight mb-2">
              People behind the academy
            </h2>
            <p className="text-sm text-slate-600">
              Editable profile placeholders below are ready to be updated with verified founder
              and educator photographs and biographies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] bg-slate-100 border-b border-slate-200 flex flex-col items-center justify-center p-6 text-center">
                  {member.photoUrl ? (
                    <ResilientImage
                      src={member.photoUrl}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <>
                      <User className="w-10 h-10 text-slate-400 mb-2" aria-hidden="true" />
                      <span className="text-xs text-slate-500">
                        Editable Photo Placeholder
                      </span>
                    </>
                  )}
                </div>
                <div className="p-6">
                  <p className="text-xs font-medium text-[#356BFF] mb-1">{member.role}</p>
                  <h3 className="text-lg font-bold text-[#0B1020] mb-2">{member.name}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dual Audience CTA */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold text-[#0B1020]">
              Interested in bringing practical AI learning to your school or career?
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Explore our dedicated school and individual pathways.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/schools"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0B1020] rounded-lg hover:bg-[#182033]"
            >
              <span>For Schools</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#356BFF] rounded-lg hover:bg-[#2755D8]"
            >
              <span>For Individuals</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
