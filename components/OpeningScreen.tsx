'use client';

import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useUI } from '@/context/UIContext';
import { LANDSCAPES } from '@/data/landscapes';
import { SITE } from '@/data/site';
import { useLockBody } from '@/lib/hooks';
import { LandscapeIcon } from './icons';

/** sessionStorage key – also read by the inline script in app/layout.tsx */
export const INTRO_KEY = 'tvn-intro-seen';
const AUTO_CLOSE_MS = 3600;

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Full-screen splash shown on the first visit of a browser session:
 * logo glows in → Tamil name writes in → English name → five land icons
 * appear around the emblem → auto-enters the store after ~3.5 s.
 */
export default function OpeningScreen() {
  const { setIntroDone } = useUI();
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const enterRef = useRef<HTMLButtonElement>(null);

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_KEY, '1');
    } catch {
      /* storage disabled – the splash will simply show again next load */
    }
    setVisible(false);
  }, []);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(INTRO_KEY) === '1';
    } catch {
      /* ignore */
    }
    if (seen) {
      setVisible(false);
      setIntroDone(true);
      return;
    }
    const timer = window.setTimeout(finish, reduce ? 1200 : AUTO_CLOSE_MS);
    return () => window.clearTimeout(timer);
  }, [finish, reduce, setIntroDone]);

  useLockBody(visible);

  // Move keyboard focus into the splash so Enter/Space works immediately
  useEffect(() => {
    if (visible) enterRef.current?.focus({ preventScroll: true });
  }, [visible]);

  return (
    <AnimatePresence onExitComplete={() => setIntroDone(true)}>
      {visible && (
        <m.div
          id="opening-screen"
          key="opening"
          role="dialog"
          aria-modal="true"
          aria-label={`Welcome to ${SITE.name}`}
          className="bg-stone-dark fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-y-auto px-6 py-14 text-cream"
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <button
            type="button"
            onClick={finish}
            className="absolute right-4 top-4 rounded-full border border-cream/25 px-4 py-1.5 text-sm text-cream/80 transition hover:border-cream/60 hover:text-cream sm:right-6 sm:top-6"
          >
            Skip
          </button>

          {/* Full stone-carved logo (kalvettu) */}
          <div className="relative w-[min(88vw,560px)]">
            {/* soft golden glow */}
            <m.div
              className="absolute -inset-6 rounded-[3rem] bg-turmeric/40 blur-3xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.9, 0.55] }}
              transition={{ duration: 2.4, ease: 'easeOut' }}
              aria-hidden
            />
            <m.div
              className="relative rounded-[1.75rem] bg-gradient-to-br from-turmeric via-bronze to-patina p-[3px] shadow-lift"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.4, ease: EASE }}
            >
              <Image
                src="/images/logo-full.jpg"
                alt={`${SITE.name} logo`}
                width={956}
                height={768}
                priority
                sizes="(max-width: 640px) 88vw, 560px"
                className="h-auto w-full rounded-[calc(1.75rem-3px)]"
              />
            </m.div>
          </div>

          {/* Five landscape icons */}
          <div className="mt-6 flex flex-wrap justify-center gap-3 sm:gap-5">
            {LANDSCAPES.map((land, i) => (
              <m.div
                key={land.id}
                initial={{ opacity: 0, scale: 0.3 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2 + i * 0.2, duration: 0.5, ease: EASE }}
                className="flex flex-col items-center gap-1"
              >
                <span
                  className="grid h-10 w-10 place-items-center rounded-full border-2 bg-earth-deep/80 shadow-glow sm:h-12 sm:w-12"
                  style={{ borderColor: land.color, color: land.color }}
                >
                  <LandscapeIcon id={land.id} className="h-5 w-5 sm:h-6 sm:w-6" />
                </span>
                <span lang="ta" className="text-[0.65rem] text-cream/80 sm:text-xs">
                  {land.tamilName}
                </span>
              </m.div>
            ))}
          </div>

          {/* Tamil name "writes in" from left to right, then English below */}
          <m.p
            lang="ta"
            className="mt-5 text-center text-2xl font-bold text-turmeric-light sm:text-4xl"
            initial={{ clipPath: 'inset(0 100% 0 0)' }}
            animate={{ clipPath: 'inset(0 0% 0 0)' }}
            transition={{ delay: 0.6, duration: 1.2, ease: 'easeInOut' }}
          >
            {SITE.tamilName}
          </m.p>
          <m.p
            className="mt-2 text-center font-display text-xl tracking-[0.25em] text-cream/90 sm:text-2xl"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.7 }}
          >
            {SITE.name.toUpperCase()}
          </m.p>

          <m.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.1, duration: 0.6 }}
            className="mt-6"
          >
            <button ref={enterRef} type="button" onClick={finish} className="btn btn-primary px-8">
              Enter the Store
            </button>
          </m.div>

          {/* Auto-enter progress line */}
          <m.div
            className="absolute bottom-0 left-0 h-1 bg-turmeric"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: (reduce ? 1200 : AUTO_CLOSE_MS) / 1000, ease: 'linear' }}
            aria-hidden
          />
        </m.div>
      )}
    </AnimatePresence>
  );
}
