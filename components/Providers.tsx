'use client';

import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import type { ReactNode } from 'react';
import { CartProvider } from '@/context/CartContext';
import { UIProvider } from '@/context/UIContext';

/**
 * App-wide client providers.
 * LazyMotion + `m` components keep the Framer Motion bundle small (~15 kB).
 */
export default function Providers({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <UIProvider>
          <CartProvider>{children}</CartProvider>
        </UIProvider>
      </MotionConfig>
    </LazyMotion>
  );
}
