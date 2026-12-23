import { Link } from 'react-router-dom';
import {
  ArrowRight,
  User,
  Target,
  Sparkles,
  Laptop,
  MessageCircle,
  Eye,
  Rocket,
  ShieldCheck,
  MapPin,
} from 'lucide-react';
import { ACADEMY_CONFIG, TEAM_MEMBERS } from '../data/academyConfig';
import { SeoHead } from '../components/seo/SeoHead';
import { ResilientImage } from '../components/ui/ResilientImage';

const PRINCIPLES = [
  {
    icon: Laptop,
    title: 'Learn by doing',
    desc: 'Hands-on exercises on real laptops from day one.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: MessageCircle,
    title: 'Plain English',
    desc: 'Zero intimidating jargon for non-technical learners.',
    color: 'from-indigo-500 to-blue-600',
  },
  {
    icon: Eye,
    title: 'Live demos',
    desc: 'We test prompts openly—including where AI fails.',
    color: 'from-violet-500 to-purple-600',
  },
  {
    icon: Rocket,
    title: 'Projects over hype',
    desc: 'Build tangible tools, sites, and study guides.',
    color: 'from-pink-500 to-rose-500',
  },
  {
    icon: ShieldCheck,
    title: 'Responsible AI',
    desc: 'Privacy, bias checks, and deepfake awareness.',
    color: 'from-emerald-500 to-teal-600',
  },
];

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Us – Our Mission & Philosophy in Varanasi"
        description={`Learn why ${ACADEMY_CONFIG.name} started in ${ACADEMY_CONFIG.city}, our hands-on teaching philosophy, and our vision for practical, responsible AI education.`}
        path="/about"
      />

      {/* Visual Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-navy-deep via-brand-navy to-brand-navy-mid text-white">
        <div className="absolute inset-0 bg-grid-dark opacity-50 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-blue-200">
                <MapPin className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
                <span>About {ACADEMY_CONFIG.name} · {ACADEMY_CONFIG.city}</span>
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-balance">
                Practical AI education, built for real people.
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-lg">
                Bridging the gap between intimidating tech bootcamps and shallow social-media hype.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-white/20 shadow-2xl aspect-[16/10]">
                <ResilientImage
                  src={ACADEMY_CONFIG.assets.aboutVaranasi}
                  alt="Modern educational campus architecture in Varanasi combining warm sandstone and glass"
                  fallbackTitle={`${ACADEMY_CONFIG.name}, ${ACADEMY_CONFIG.city}`}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Vision Visual Split */}
      <section className="py-16 bg-brand-surface bg-dot-light border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mb-5">
              <Target className="w-6 h-6" aria-hidden="true" />
            </div>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-700 mb-1">
              The Problem
            </p>
            <h2 className="text-2xl font-extrabold text-brand-navy mb-3">
              Awareness without real skill.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Students have AI in their pockets—yet rarely learn how to fact-check outputs, protect
              privacy, or build meaningful digital projects.
            </p>
          </div>

          <div className="bg-brand-navy text-white border border-slate-800 rounded-3xl p-8 shadow-xl">
            <div className="w-12 h-12 rounded-2xl bg-brand-primary text-white flex items-center justify-center mb-5 shadow-lg shadow-blue-500/30">
              <Sparkles className="w-6 h-6" aria-hidden="true" />
            </div>
            <p className="text-xs font-bold uppercase tracking-wider text-blue-300 mb-1">
              Our Vision
            </p>
            <h2 className="text-2xl font-extrabold text-white mb-3">
              Creators, not passive consumers.
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              A trusted Varanasi learning hub where every learner lives our motto:{' '}
              <strong className="text-white">Learn AI. Build with AI. Think Beyond AI.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* Teaching Philosophy Icon Grid */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-primary mb-2">
              Teaching Philosophy
            </p>
            <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight">
              Five principles behind every lab
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {PRINCIPLES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-brand-surface-alt border border-slate-200 rounded-2xl p-6 text-center flex flex-col items-center gap-3 hover:-translate-y-0.5 hover:shadow-md transition-all"
                >
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.color} text-white flex items-center justify-center shadow-sm`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm font-bold text-brand-navy">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Roles */}
      <section className="py-16 bg-brand-surface border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-primary mb-2">
              Educators
            </p>
            <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight">
              Dedicated roles guiding every batch
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEAM_MEMBERS.map((member, idx) => {
              const gradients = [
                'from-blue-600 to-indigo-700',
                'from-violet-600 to-purple-700',
                'from-emerald-600 to-teal-700',
              ];
              return (
                <div
                  key={member.id}
                  className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm flex flex-col"
                >
                  <div
                    className={`h-24 bg-gradient-to-r ${gradients[idx % gradients.length]} relative`}
                  >
                    <div className="w-14 h-14 rounded-2xl bg-white text-brand-navy border-4 border-white shadow-md flex items-center justify-center absolute -bottom-7 left-6">
                      <User className="w-6 h-6 text-brand-primary" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="p-6 pt-11">
                    <p className="text-xs font-semibold text-brand-primary mb-1">{member.role}</p>
                    <h3 className="text-lg font-bold text-brand-navy mb-2">{member.name}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{member.bio}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dual Audience CTA */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-extrabold text-brand-navy">
              Ready to explore {ACADEMY_CONFIG.name}?
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Pick the pathway built for your school or personal goals.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/schools"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-brand-navy rounded-xl hover:bg-brand-ink"
            >
              <span>For Schools</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-brand-primary rounded-xl hover:bg-brand-primary-hover"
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
