import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, BookOpen } from 'lucide-react';
import { ACADEMY_CONFIG } from '../data/academyConfig';
import { ARTICLE_CATEGORIES, ARTICLES_DATA } from '../data/articlesData';
import { SeoHead } from '../components/seo/SeoHead';
import { ResilientImage } from '../components/ui/ResilientImage';

export function ResourcesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ARTICLES_DATA.filter((article) => {
      const matchesCat =
        selectedCategory === 'All' || article.category === selectedCategory;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.description.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <>
      <SeoHead
        title="AI Learning Hub & Resources – Plain-English Guides"
        description={`Read plain-English guides on AI for beginners, students, schools, productivity, projects, and responsible AI from ${ACADEMY_CONFIG.name} in ${ACADEMY_CONFIG.city}.`}
        path="/resources"
      />

      {/* Visual Hero & Search */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-navy-deep via-brand-navy to-brand-navy-mid text-white">
        <div className="absolute inset-0 bg-grid-dark opacity-50 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-blue-200 mb-4">
                <BookOpen className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
                <span>AI Learning Hub</span>
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-balance mb-4">
                Clear AI guides for real learners.
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-7 max-w-xl">
                Quick, plain-English reads—zero jargon, zero hype.
              </p>

              <div className="relative max-w-lg">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <label htmlFor="resources-search" className="sr-only">
                  Search AI Learning Hub articles
                </label>
                <input
                  id="resources-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search prompts, deepfakes, schools, study..."
                  className="w-full pl-10 pr-4 py-3.5 text-sm text-brand-navy bg-white border border-white/20 rounded-xl shadow-lg focus:ring-2 focus:ring-brand-primary focus:outline-none"
                />
              </div>
            </div>

            <div className="hidden lg:block lg:col-span-5">
              <div className="rounded-3xl overflow-hidden border border-white/20 shadow-2xl aspect-[16/10]">
                <ResilientImage
                  src={ACADEMY_CONFIG.assets.resourcesHub}
                  alt="AI Learning Hub study guides and notebook"
                  fallbackTitle="AI Learning Hub"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter Bar & Articles Grid */}
      <section className="py-12 lg:py-16 bg-brand-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-10">
            {['All', ...ARTICLE_CATEGORIES].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-brand-navy text-white border-brand-navy'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-brand-navy'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredArticles.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
              <p className="text-base font-semibold text-brand-navy mb-2">
                No matching articles found
              </p>
              <p className="text-sm text-slate-600 mb-4">
                Try clearing your search or switching back to all categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="px-4 py-2 text-sm font-medium bg-brand-primary text-white rounded-lg cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article) => (
                <article
                  key={article.slug}
                  className="group bg-white border border-slate-200 rounded-3xl overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <div>
                    <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden border-b border-slate-200">
                      <ResilientImage
                        src={article.coverImage}
                        alt={article.coverAlt}
                        fallbackTitle={article.category}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-brand-navy text-[11px] font-bold shadow-sm">
                        {article.category}
                      </span>
                    </div>
                    <div className="p-6">
                      <p className="text-xs text-slate-500 mb-2 font-medium">
                        {article.readTime}
                      </p>
                      <h2 className="text-lg font-bold text-brand-navy leading-snug mb-2">
                        <Link
                          to={`/resources/${article.slug}`}
                          className="hover:text-brand-primary transition-colors"
                        >
                          {article.title}
                        </Link>
                      </h2>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {article.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-2 flex items-center justify-between text-xs text-slate-500">
                    <span>{article.publishDate}</span>
                    <Link
                      to={`/resources/${article.slug}`}
                      className="inline-flex items-center gap-1 font-semibold text-brand-primary hover:text-brand-primary-hover"
                    >
                      <span>Read Guide</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
