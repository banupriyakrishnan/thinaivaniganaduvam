'use client';

import { m } from 'framer-motion';
import type { CSSProperties } from 'react';
import { useUI } from '@/context/UIContext';
import { LANDSCAPES } from '@/data/landscapes';
import { PRODUCTS } from '@/data/products';
import { scrollToId } from '@/lib/hooks';
import { ArrowRightIcon, LandscapeIcon } from './icons';
import LandscapeScene from './LandscapeScene';
import SectionHeading from './SectionHeading';

/** The five Sangam landscapes – each card filters the shop below. */
export default function LandscapeCards() {
  const { setFilter } = useUI();

  const explore = (id: (typeof LANDSCAPES)[number]['id']) => {
    setFilter(id);
    scrollToId('shop');
  };

  return (
    <section id="five-lands" aria-labelledby="five-lands-title" className="py-16 sm:py-24">
      <div className="container">
        <SectionHeading
          id="five-lands-title"
          tamil="ஐந்திணை"
          eyebrow="The Five Lands"
          title="Five Landscapes. One Heritage."
          intro="Sangam poets divided Tamil Nadu into five landscapes – each with its own soil, seasons and food. We bring you the finest produce from every one of them."
        />

        {/* Horizontal swipe on phones, 5-column grid on desktop */}
        <ul className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible lg:px-0">
          {LANDSCAPES.map((land, i) => {
            const count = PRODUCTS.filter((p) => p.landscape === land.id).length;
            return (
              <m.li
                key={land.id}
                className="w-[78%] shrink-0 snap-center sm:w-[44%] lg:w-auto"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -40px 0px' }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
              >
                <article
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-cream/10 bg-bark-light shadow-soft transition duration-300 hover:-translate-y-2 hover:shadow-[0_24px_50px_-18px_var(--land)] focus-within:-translate-y-2"
                  style={{ '--land': land.color } as CSSProperties}
                >
                  <div className="relative aspect-[5/3] overflow-hidden">
                    <LandscapeScene
                      id={land.id}
                      className="h-full w-full transition-transform duration-700 group-hover:scale-110"
                    />
                    <span
                      className="absolute left-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-bark-light/90 shadow"
                      style={{ color: land.color }}
                    >
                      <LandscapeIcon id={land.id} className="h-5 w-5" />
                    </span>
                  </div>
                  <div className="h-1 w-full" style={{ backgroundColor: land.color }} />

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="flex flex-col">
                      <span lang="ta" className="text-2xl font-bold text-cream">
                        {land.tamilName}
                      </span>
                      <span className="font-display text-xl font-semibold text-cream-deep">
                        {land.name} · <span className="text-base font-medium text-cream/70">{land.terrain}</span>
                      </span>
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-cream/75">{land.description}</p>
                    <button
                      type="button"
                      onClick={() => explore(land.id)}
                      className="mt-4 inline-flex items-center gap-2 self-start rounded-full border-2 px-4 py-2 text-sm font-semibold text-cream transition group-hover:gap-3"
                      style={{ borderColor: land.color }}
                      aria-label={`Explore ${count} ${land.name} products`}
                    >
                      Explore {count} products <ArrowRightIcon className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              </m.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
