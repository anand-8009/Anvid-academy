import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  PhoneCall,
  Star,
} from 'lucide-react';
import { STUDENT_TESTIMONIALS } from '../../data/testimonialsData';
import { useEnquiryDrawer } from '../../context/EnquiryDrawerContext';

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

function getVisibleCount(width: number): number {
  if (width >= 1024) return 3;
  if (width >= 768) return 2;
  return 1;
}

export function StudentFeedbackCarousel() {
  const { openDrawer } = useEnquiryDrawer();
  const [visibleCount, setVisibleCount] = useState<number>(() =>
    typeof window !== 'undefined' ? getVisibleCount(window.innerWidth) : 3
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const totalItems = STUDENT_TESTIMONIALS.length;
  const maxIndex = Math.max(0, totalItems - visibleCount);
  const safeIndex = Math.min(activeIndex, maxIndex);
  const totalStops = maxIndex + 1;

  useEffect(() => {
    const handleResize = () => {
      const nextCount = getVisibleCount(window.innerWidth);
      setVisibleCount(nextCount);
      setActiveIndex((prev) => Math.min(prev, Math.max(0, totalItems - nextCount)));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [totalItems]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  useEffect(() => {
    if (isPaused || isHovering || maxIndex === 0) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      handleNext();
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isPaused, isHovering, maxIndex, handleNext]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta > 0) handleNext();
      else handlePrev();
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleNext();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handlePrev();
    }
  };

  return (
    <section
      aria-labelledby="student-feedback-heading"
      aria-roledescription="carousel"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onFocus={() => setIsHovering(true)}
      onBlur={() => setIsHovering(false)}
      onKeyDown={handleKeyDown}
      className="py-16 lg:py-20 bg-brand-surface bg-dot-light border-b border-brand-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row + Carousel Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-semibold text-brand-primary">
              Student &amp; Parent Voices · Varanasi
            </p>
            <h2
              id="student-feedback-heading"
              className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight text-balance"
            >
              Real feedback from learners building with AI.
            </h2>
            <p className="text-sm sm:text-base text-brand-slate leading-relaxed">
              Hear how students, working professionals, and parents across Varanasi experienced our
              hands-on classrooms led by IITians &amp; NITians.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <span className="font-mono text-xs font-semibold text-brand-slate tabular-nums mr-1">
              {String(safeIndex + 1).padStart(2, '0')} / {String(totalStops).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Resume automatic slide rotation' : 'Pause automatic slide rotation'}
              className="w-10 h-10 rounded-xl bg-white border border-brand-border text-brand-navy hover:border-brand-primary hover:text-brand-primary flex items-center justify-center transition-colors cursor-pointer"
            >
              {isPaused ? (
                <Play className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Pause className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous student feedback"
              className="w-10 h-10 rounded-xl bg-white border border-brand-border text-brand-navy hover:bg-brand-navy hover:text-white hover:border-brand-navy flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next student feedback"
              className="w-10 h-10 rounded-xl bg-brand-navy border border-brand-navy text-white hover:bg-brand-primary hover:border-brand-primary flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Smooth Sliding Track */}
        <div
          className="overflow-hidden -mx-3 px-3 py-1"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(-${(safeIndex * 100) / visibleCount}%)`,
            }}
          >
            {STUDENT_TESTIMONIALS.map((item, idx) => (
              <div
                key={item.id}
                className="shrink-0 px-3"
                style={{ width: `${100 / visibleCount}%` }}
              >
                <article className="h-full bg-white border border-brand-border rounded-3xl p-7 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    {/* Rating & Track Metadata */}
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className="flex items-center gap-0.5"
                        aria-label={`Rated ${item.rating} out of 5 stars`}
                      >
                        {Array.from({ length: item.rating }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className="w-4 h-4 fill-brand-primary text-brand-primary"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <span className="text-xs font-medium text-brand-slate truncate">
                        {item.track}
                      </span>
                    </div>

                    {/* Quote Body */}
                    <p className="text-sm sm:text-[15px] text-brand-ink leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  {/* Concrete Outcome + Learner Attribution */}
                  <div className="space-y-4 pt-4 border-t border-brand-border">
                    <p className="text-xs text-brand-slate leading-relaxed">
                      <span className="font-semibold text-brand-primary">Key Outcome: </span>
                      <span className="font-medium text-brand-navy">{item.outcome}</span>
                    </p>

                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center font-display text-sm font-extrabold shrink-0 ${
                          idx % 2 === 0
                            ? 'bg-brand-primary text-white'
                            : 'bg-brand-navy text-white'
                        }`}
                        aria-hidden="true"
                      >
                        {getInitials(item.name)}
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-brand-navy leading-tight truncate">
                          {item.name}
                        </h3>
                        <p className="text-xs text-brand-slate truncate mt-0.5">
                          {item.role} · {item.location}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Dots + Demo CTA */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="Feedback slides">
            {Array.from({ length: totalStops }).map((_, idx) => {
              const isCurrent = idx === safeIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Show feedback group ${idx + 1} of ${totalStops}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    isCurrent
                      ? 'w-8 bg-brand-primary'
                      : 'w-2.5 bg-brand-border hover:bg-brand-slate/50'
                  }`}
                />
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="text-brand-slate">Want to experience a class firsthand?</span>
            <button
              type="button"
              onClick={() =>
                openDrawer({
                  track: 'individual',
                  enquiryType: 'counselling_call',
                  defaultMessage:
                    'I read the student feedback on Anvid Academy and would like to book a free demo session in Varanasi.',
                  sourcePage: '/ (Student Feedback Carousel)',
                })
              }
              className="inline-flex items-center gap-1.5 font-semibold text-brand-primary hover:text-brand-primary-hover transition-colors whitespace-nowrap cursor-pointer"
            >
              <PhoneCall className="w-4 h-4" aria-hidden="true" />
              <span>Book a Free Demo Lab</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
