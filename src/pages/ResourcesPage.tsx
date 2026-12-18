import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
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
        description="Read plain-English guides on AI for beginners, students, schools, productivity, projects, and responsible AI from Fusion AI Skill Academy in Varanasi."
        path="/resources"
      />

      {/* Header & Search */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#356BFF] mb-2">
              Resources &amp; AI Learning Hub
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0B1020] tracking-tight leading-[1.1] text-balance mb-4">
              Clear AI guides written for real learners.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
              Explore practical tutorials, classroom perspectives, and beginner-friendly concepts—no
              jargon, no hype.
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
                placeholder="Search topics, e.g., prompts, deepfakes, schools, study..."
                className="w-full pl-10 pr-4 py-3 text-sm bg-[#F6F8FC] border border-slate-300 rounded-xl focus:bg-white focus:border-[#356BFF] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter Bar & Articles Grid */}
      <section className="py-12 lg:py-16 bg-[#F6F8FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-10">
            {['All', ...ARTICLE_CATEGORIES].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#0B1020] text-white border-[#0B1020]'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-[#0B1020]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredArticles.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
              <p className="text-base font-semibold text-[#0B1020] mb-2">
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
                className="px-4 py-2 text-sm font-medium bg-[#356BFF] text-white rounded-lg cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article) => (
                <article
                  key={article.slug}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[16/10] bg-slate-100 overflow-hidden border-b border-slate-200">
                      <ResilientImage
                        src={article.coverImage}
                        alt={article.coverAlt}
                        fallbackTitle={article.category}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <p className="text-xs text-slate-500 mb-2">
                        <span className="font-medium text-[#356BFF]">{article.category}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{article.readTime}</span>
                      </p>
                      <h2 className="text-lg font-bold text-[#0B1020] leading-snug mb-2">
                        <Link
                          to={`/resources/${article.slug}`}
                          className="hover:text-[#356BFF] transition-colors"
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
                      className="inline-flex items-center gap-1 font-semibold text-[#356BFF] hover:text-[#2755D8]"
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
