'use client';

import { AnimatePresence, m, useAnimationControls } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useCart } from '@/context/CartContext';
import { NAV_LINKS, SITE } from '@/data/site';
import { useEscape, useFocusTrap, useLockBody } from '@/lib/hooks';
import { cn } from '@/lib/format';
import { waLink, WA_GREETING } from '@/lib/whatsapp';
import { CartIcon, CloseIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from './icons';
import Logo from './Logo';

export default function Navbar() {
  const { count, open: openCart, addTick } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const cartControls = useAnimationControls();

  // Blurred/solid background once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Little "bounce" on the cart icon whenever something is added
  useEffect(() => {
    if (addTick > 0) cartControls.start({ scale: [1, 1.25, 0.95, 1], transition: { duration: 0.5 } });
  }, [addTick, cartControls]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  useLockBody(menuOpen);
  useEscape(closeMenu, menuOpen);
  useFocusTrap(drawerRef, menuOpen);

  return (
    <>
    <header
      className={cn(
        'sticky top-0 z-40 transition-all duration-300',
        scrolled
          ? 'border-b border-cream/10 bg-bark/80 shadow-[0_6px_24px_-16px_rgba(0,0,0,0.6)] backdrop-blur-lg'
          : 'bg-bark',
      )}
    >
      <nav aria-label="Main" className="container flex h-16 items-center justify-between gap-3 lg:h-20">
        {/* Brand */}
        <a href="#top" className="flex min-w-0 items-center gap-2.5" aria-label={`${SITE.name} – home`}>
          <Logo size={48} priority className="h-11 w-11 shrink-0 shadow-soft lg:h-12 lg:w-12" decorative />
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-lg font-bold text-cream sm:text-xl">
              {SITE.name}
            </span>
            <span lang="ta" className="block truncate text-[0.7rem] text-bronze-light sm:text-xs">
              {SITE.tamilName}
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group relative rounded-full px-3 py-2 text-[0.95rem] font-medium text-cream transition hover:text-bronze-light"
              >
                {l.label}
                <span className="absolute inset-x-3 bottom-1 h-px origin-left scale-x-0 bg-bronze transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2">
          <m.button
            type="button"
            onClick={openCart}
            animate={cartControls}
            className="relative grid h-11 w-11 place-items-center rounded-full text-cream transition hover:bg-cream/10"
            aria-label={`Open cart, ${count} ${count === 1 ? 'item' : 'items'}`}
          >
            <CartIcon className="h-6 w-6" />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-bronze px-1 text-[0.7rem] font-bold text-white">
                {count}
              </span>
            )}
          </m.button>

          <a
            href={waLink(WA_GREETING)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-sm hidden sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Order on WhatsApp
          </a>

          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full text-cream transition hover:bg-cream/10 lg:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <MenuIcon className="h-6 w-6" />
          </button>
        </div>
      </nav>
    </header>

      {/* Mobile slide-in drawer – rendered outside <header> because the header's
          backdrop-filter would otherwise trap position:fixed children */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <m.div
              key="menu-overlay"
              className="fixed inset-0 z-50 bg-earth-deep/50 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              aria-hidden
            />
            <m.div
              key="menu-panel"
              id="mobile-menu"
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              tabIndex={-1}
              className="bg-paper fixed inset-y-0 right-0 z-50 flex w-[86%] max-w-sm flex-col shadow-lift lg:hidden"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            >
              <div className="flex items-center justify-between border-b border-cream/10 p-4">
                <div className="flex items-center gap-2">
                  <Logo size={40} decorative />
                  <span lang="ta" className="text-sm font-semibold text-cream">
                    {SITE.tamilName}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={closeMenu}
                  className="grid h-10 w-10 place-items-center rounded-full hover:bg-cream/10"
                  aria-label="Close menu"
                >
                  <CloseIcon className="h-6 w-6" />
                </button>
              </div>

              <ul className="flex-1 overflow-y-auto px-4 py-6">
                {NAV_LINKS.map((l, i) => (
                  <m.li
                    key={l.href}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i + 0.1 }}
                  >
                    <a
                      href={l.href}
                      onClick={closeMenu}
                      className="block rounded-2xl px-4 py-3 font-display text-2xl font-semibold text-cream transition hover:bg-cream/5 hover:text-bronze-light"
                    >
                      {l.label}
                    </a>
                  </m.li>
                ))}
              </ul>

              <div className="space-y-3 border-t border-cream/10 p-4 pb-safe">
                <a
                  href={waLink(WA_GREETING)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp w-full"
                >
                  <WhatsAppIcon className="h-5 w-5" /> Order on WhatsApp
                </a>
                <a href={`tel:${SITE.phoneE164}`} className="btn btn-outline w-full">
                  <PhoneIcon className="h-5 w-5" /> {SITE.phoneDisplay}
                </a>
              </div>
            </m.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
