import { Link } from 'react-router-dom';
import { ACADEMY_CONFIG, hasConfiguredContactChannels } from '../../data/academyConfig';

export function SiteFooter() {
  const hasContactDetails = hasConfiguredContactChannels();

  return (
    <footer className="bg-[#0B1020] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand summary */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3 mb-3 group">
              <div className="w-10 h-10 rounded-xl overflow-hidden bg-[#F7F6F2] p-0.5 border border-slate-700/60 shrink-0 group-hover:scale-105 transition-transform">
                <img
                  src={ACADEMY_CONFIG.assets.logoEmblem}
                  alt="Anvid Academy Logo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
              <p className="font-display text-2xl font-extrabold text-white tracking-tight">
                {ACADEMY_CONFIG.name}
              </p>
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed mb-4">
              {ACADEMY_CONFIG.tagline}
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              Practical AI education for schools, college students, and early-career learners in{' '}
              {ACADEMY_CONFIG.locationSummary}.
            </p>
          </div>

          {/* Programmes */}
          <div>
            <p className="text-sm font-semibold text-white mb-4">Programmes</p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/schools" className="text-slate-300 hover:text-white transition-colors">
                  School Partnership Programme
                </Link>
              </li>
              <li>
                <Link to="/courses" className="text-slate-300 hover:text-white transition-colors">
                  Offline AI Skills Courses
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-slate-300 hover:text-white transition-colors">
                  Projects & Learning Outcomes
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="text-slate-300 hover:text-white transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
            </ul>
          </div>

          {/* Academy */}
          <div>
            <p className="text-sm font-semibold text-white mb-4">Academy</p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="text-slate-300 hover:text-white transition-colors">
                  About Us & Philosophy
                </Link>
              </li>
              <li>
                <Link to="/resources" className="text-slate-300 hover:text-white transition-colors">
                  AI Learning Hub
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-300 hover:text-white transition-colors">
                  Contact & Enquire
                </Link>
              </li>
              <li>
                <Link to="/admin" className="text-slate-400 hover:text-white transition-colors">
                  Academy Console
                </Link>
              </li>
            </ul>
          </div>

          {/* Location & Contact */}
          <div>
            <p className="text-sm font-semibold text-white mb-4">Varanasi Centre</p>
            <div className="space-y-2.5 text-sm text-slate-300">
              <p>{ACADEMY_CONFIG.locationSummary}</p>
              <p className="text-xs text-slate-400">
                {ACADEMY_CONFIG.addressLine || ACADEMY_CONFIG.addressPlaceholder}
              </p>
              {hasContactDetails ? (
                <div className="space-y-1.5 pt-1 text-xs">
                  {ACADEMY_CONFIG.phoneNumber && <p>Phone: {ACADEMY_CONFIG.phoneNumber}</p>}
                  {ACADEMY_CONFIG.publicEmail && <p>Email: {ACADEMY_CONFIG.publicEmail}</p>}
                </div>
              ) : (
                <p className="text-xs text-slate-400 pt-1">
                  Direct phone and email channels will appear here once finalized. Please use our
                  online enquiry forms for school or course discussions.
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {ACADEMY_CONFIG.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
