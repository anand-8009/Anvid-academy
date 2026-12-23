import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface SimpleFaqItem {
  id?: string;
  question: string;
  answer: string;
  category?: string;
}

interface FaqAccordionProps {
  items: SimpleFaqItem[];
  showCategoryLabel?: boolean;
}

export function FaqAccordion({ items, showCategoryLabel = false }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-brand-border border border-brand-border rounded-2xl bg-white overflow-hidden">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.id ?? item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full px-6 py-5 text-left flex items-start justify-between gap-4 hover:bg-slate-50/70 transition-colors cursor-pointer"
            >
              <div>
                {showCategoryLabel && item.category && (
                  <span className="block text-xs font-medium text-brand-primary mb-1">
                    {item.category}
                  </span>
                )}
                <span className="text-base font-semibold text-brand-navy leading-snug">
                  {item.question}
                </span>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-slate-500 shrink-0 mt-0.5 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-brand-primary' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 pt-0 text-sm text-brand-slate leading-relaxed max-w-3xl">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
