import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ARTICLES_DATA } from '../data/articlesData';
import { ACADEMY_CONFIG } from '../data/academyConfig';
import { SeoHead } from '../components/seo/SeoHead';
import { ResilientImage } from '../components/ui/ResilientImage';

export function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = ARTICLES_DATA.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold text-brand-navy mb-3">Article Not Found</h1>
        <p className="text-brand-slate mb-6">
          That learning guide could not be located. Browse our full AI Learning Hub below.
        </p>
        <Link
          to="/resources"
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-brand-primary rounded-lg"
        >
          Back to AI Learning Hub
        </Link>
      </div>
    );
  }

  const relatedArticles = ARTICLES_DATA.filter((a) => article.relatedSlugs.includes(a.slug));

  return (
    <>
      <SeoHead
        title={article.title}
        description={article.description}
        path={`/resources/${article.slug}`}
        type="article"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: article.description,
          author: {
            '@type': 'Organization',
            name: article.author,
          },
          publisher: {
            '@type': 'Organization',
            name: ACADEMY_CONFIG.name,
          },
        }}
      />

      <article className="bg-white border-b border-brand-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <Link
            to="/resources"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-brand-navy mb-6"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to AI Learning Hub</span>
          </Link>

          <p className="text-xs text-slate-500 mb-3">
            <span className="font-semibold text-brand-primary">{article.category}</span>
            <span aria-hidden="true"> · </span>
            <span>{article.author}</span>
            <span aria-hidden="true"> · </span>
            <span>{article.publishDate}</span>
            <span aria-hidden="true"> · </span>
            <span>{article.readTime}</span>
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-navy tracking-tight leading-[1.12] text-balance mb-5">
            {article.title}
          </h1>
          <p className="text-lg text-brand-slate leading-relaxed mb-8">{article.description}</p>

          <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-brand-border mb-10">
            <ResilientImage
              src={article.coverImage}
              alt={article.coverAlt}
              fallbackTitle={article.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Table of Contents */}
          <nav
            aria-label="Table of contents"
            className="bg-brand-surface border border-brand-border rounded-xl p-5 mb-10"
          >
            <p className="text-xs font-semibold text-brand-navy mb-2.5">In This Guide</p>
            <ul className="space-y-1.5 text-sm">
              {article.sections.map((section, idx) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-brand-slate hover:text-brand-primary transition-colors"
                  >
                    {idx + 1}. {section.heading}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Body Sections */}
          <div className="space-y-10 max-w-3xl">
            {article.sections.map((section) => (
              <section key={section.id} id={section.id}>
                <h2 className="text-2xl font-bold text-brand-navy tracking-tight mb-3">
                  {section.heading}
                </h2>
                <div className="space-y-4 text-base text-slate-700 leading-relaxed">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Contextual CTA */}
          <div className="mt-14 bg-brand-navy text-white rounded-2xl p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-medium text-brand-secondary mb-1">Next Step</p>
              <h3 className="text-xl font-bold mb-1">
                {article.recommendedCta === 'schools'
                  ? 'Bring Practical AI Education to Your School'
                  : 'Practice These Skills In Person in Varanasi'}
              </h3>
              <p className="text-sm text-slate-300">
                {article.recommendedCta === 'schools'
                  ? 'Explore our adaptable 12-week literacy programme and school workshops for Classes 8–10.'
                  : 'Browse our Beginner, Intermediate, and Advanced offline courses.'}
              </p>
            </div>
            <Link
              to={article.recommendedCta === 'schools' ? '/schools' : '/courses'}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-brand-primary rounded-lg hover:bg-brand-primary-hover whitespace-nowrap shrink-0"
            >
              <span>
                {article.recommendedCta === 'schools'
                  ? 'Explore School Programme'
                  : 'Explore Offline Courses'}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="py-14 bg-brand-surface">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl font-bold text-brand-navy mb-6">Related Articles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedArticles.map((rel) => (
                <div key={rel.slug} className="bg-white border border-brand-border rounded-xl p-6">
                  <p className="text-xs text-brand-primary font-medium mb-1">{rel.category}</p>
                  <h3 className="text-base font-bold text-brand-navy mb-2">
                    <Link to={`/resources/${rel.slug}`} className="hover:text-brand-primary">
                      {rel.title}
                    </Link>
                  </h3>
                  <p className="text-xs text-brand-slate">{rel.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
