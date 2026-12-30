import { Link } from 'react-router-dom';
import { ACADEMY_CONFIG } from '../data/academyConfig';
import { SeoHead } from '../components/seo/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found"
        description={`The requested page could not be found on ${ACADEMY_CONFIG.name}.`}
        path="/404"
        noIndex
      />
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto text-center">
        <p className="font-mono text-sm font-semibold text-brand-primary mb-2">404</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight mb-4">
          This page could not be found.
        </h1>
        <p className="text-base text-brand-slate mb-8">
          The link may have moved or been mistyped. Choose one of the main sections below to
          continue.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="px-5 py-3 text-sm font-semibold text-white bg-brand-primary rounded-lg hover:bg-brand-primary-hover"
          >
            Back to Home
          </Link>
          <Link
            to="/schools"
            className="px-5 py-3 text-sm font-semibold text-brand-navy bg-white border border-slate-300 rounded-lg hover:bg-slate-50"
          >
            School Partnerships
          </Link>
          <Link
            to="/courses"
            className="px-5 py-3 text-sm font-semibold text-brand-navy bg-white border border-slate-300 rounded-lg hover:bg-slate-50"
          >
            Offline AI Courses
          </Link>
        </div>
      </section>
    </>
  );
}
