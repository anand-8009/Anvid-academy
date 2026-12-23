import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { ACADEMY_CONFIG } from '../data/academyConfig';
import { FAQ_CATEGORIES, FAQS_DATA } from '../data/faqsData';
import { SeoHead } from '../components/seo/SeoHead';
import { FaqAccordion } from '../components/ui/FaqAccordion';

export function FaqsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FAQS_DATA.filter((faq) => {
      const matchesCat =
        selectedCategory === 'All' || faq.category === selectedCategory;
      const matchesQuery =
        !q ||
        faq.question.toLowerCase().includes(q) ||
        faq.answer.toLowerCase().includes(q) ||
        faq.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <>
      <SeoHead
        title={`Frequently Asked Questions – ${ACADEMY_CONFIG.name}`}
        description="Transparent answers about our School Partnership Programme, Offline AI Courses in Varanasi, admissions, learning requirements, and student safety."
        path="/faqs"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: FAQS_DATA.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer,
            },
          })),
        }}
      />

      <section className="bg-white border-b border-brand-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <p className="text-xs font-medium text-brand-primary mb-2">
            Transparent Answers
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-navy tracking-tight leading-[1.1] text-balance mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-base sm:text-lg text-brand-slate leading-relaxed mb-8 max-w-2xl">
            Honest, direct answers on what we teach, who our programmes fit, and how we protect
            student learning integrity.
          </p>

          <div className="relative max-w-lg">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <label htmlFor="faq-search" className="sr-only">
              Search frequently asked questions
            </label>
            <input
              id="faq-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions (e.g., CBSE, coding, Classes 8–10, fees)..."
              className="w-full pl-10 pr-4 py-3 text-sm bg-brand-surface border border-slate-300 rounded-xl focus:bg-white focus:border-brand-primary focus:outline-none"
            />
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-brand-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-8">
            {['All', ...FAQ_CATEGORIES].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-brand-navy text-white border-brand-navy'
                    : 'bg-white text-brand-slate border-brand-border hover:border-slate-300 hover:text-brand-navy'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredFaqs.length === 0 ? (
            <div className="bg-white border border-brand-border rounded-2xl p-10 text-center">
              <p className="text-base font-semibold text-brand-navy mb-2">No matching questions</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="px-4 py-2 text-sm font-medium bg-brand-primary text-white rounded-lg cursor-pointer"
              >
                Show All Questions
              </button>
            </div>
          ) : (
            <FaqAccordion items={filteredFaqs} showCategoryLabel />
          )}

          <div className="mt-10 bg-white border border-brand-border rounded-2xl p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-brand-navy">Still have a specific question?</h2>
              <p className="text-sm text-brand-slate">
                Send a school or individual enquiry and our Varanasi team will respond clearly.
              </p>
            </div>
            <Link
              to="/contact"
              className="px-5 py-2.5 text-sm font-semibold text-white bg-brand-primary rounded-lg hover:bg-brand-primary-hover whitespace-nowrap shrink-0"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
