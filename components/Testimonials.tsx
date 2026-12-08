'use client';

import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import { cn } from '@/lib/format';
import { ChevronLeftIcon, ChevronRightIcon, StarIcon } from './icons';
import SectionHeading from './SectionHeading';

/* ⚠️ PLACEHOLDERS – replace with genuine customer reviews (with permission)
   before going live. Fake reviews are misleading to customers. */
const REVIEWS = [
  {
    name: 'Customer name',
    place: 'Area, Chennai',
    product: 'Wild Forest Honey',
    rating: 5,
    text: 'Sample review text. Describe how the customer felt about the taste, freshness and packaging of the product they ordered.',
  },
  {
    name: 'Customer name',
    place: 'Area, Chennai',
    product: 'Marachekku Gingelly Oil',
    rating: 5,
    text: 'Sample review text. Mention the WhatsApp ordering experience and how quickly the order was delivered.',
  },
  {
    name: 'Customer name',
    place: 'Area, Chennai',
    product: 'Aintinai Gift Box',
    rating: 5,
    text: 'Sample review text. A customer who gifted the Aintinai box for a festival or wedding could describe the reaction here.',
  },
  {
    name: 'Customer name',
    place: 'Area, Chennai',
    product: 'Millet Combo Pack',
    rating: 5,
    text: 'Sample review text. Share how traditional millets have become part of the customer’s family meals.',
  },
];

const INTERVAL = 6000;

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  const go = useCallback((next: number, dir: number) => {
    setDirection(dir);
    setIndex((next + REVIEWS.length) % REVIEWS.length);
  }, []);

  // Auto-advance (paused on hover/focus and for reduced-motion users)
  useEffect(() => {
    if (paused || reduce) return;
    const t = window.setInterval(() => go(index + 1, 1), INTERVAL);
    return () => window.clearInterval(t);
  }, [index, paused, reduce, go]);

  const review = REVIEWS[index];

  return (
    <section aria-labelledby="reviews-title" className="py-16 sm:py-24">
      <div className="container">
        <SectionHeading
          id="reviews-title"
          tamil="வாடிக்கையாளர் கருத்துகள்"
          eyebrow="Testimonials"
          title="Loved Across Chennai"
        />

        <div
          className="relative mx-auto mt-12 max-w-3xl"
          role="region"
          aria-roledescription="carousel"
          aria-label="Customer reviews"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="relative min-h-[300px] sm:min-h-[260px]">
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <m.figure
                key={index}
                custom={direction}
                initial={{ opacity: 0, x: direction * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -40 }}
                transition={{ duration: 0.4 }}
                className="card relative p-7 sm:p-10"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${REVIEWS.length}`}
              >
                <span
                  aria-hidden
                  className="absolute right-6 top-2 font-display text-8xl leading-none text-turmeric/30"
                >
                  &ldquo;
                </span>
                <p className="inline-block rounded-full border border-dashed border-bronze/50 bg-bark px-3 py-1 text-xs font-semibold text-bronze-light">
                  Sample review – replace with real customer review
                </p>
                <div className="mt-4 flex gap-0.5 text-turmeric" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }, (_, i) => (
                    <StarIcon key={i} className="h-5 w-5" />
                  ))}
                </div>
                <blockquote className="mt-4 font-display text-xl leading-relaxed text-cream sm:text-2xl">
                  {review.text}
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-earth font-display text-lg font-bold text-cream">
                    {review.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block font-semibold text-cream">{review.name}</span>
                    <span className="text-sm text-cream/70">
                      {review.place} · bought {review.product}
                    </span>
                  </span>
                </figcaption>
              </m.figure>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => go(index - 1, -1)}
              className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 bg-bark-light text-cream transition hover:bg-earth hover:text-cream"
              aria-label="Previous review"
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => go(i, i > index ? 1 : -1)}
                  className="grid h-6 w-6 place-items-center"
                  aria-label={`Show review ${i + 1}`}
                  aria-current={i === index}
                >
                  <span
                    className={cn(
                      'block h-2.5 rounded-full transition-all',
                      i === index ? 'w-7 bg-bronze' : 'w-2.5 bg-cream/25',
                    )}
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(index + 1, 1)}
              className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 bg-bark-light text-cream transition hover:bg-earth hover:text-cream"
              aria-label="Next review"
            >
              <ChevronRightIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
