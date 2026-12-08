'use client';

import { AnimatePresence, m } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useCart } from '@/context/CartContext';
import { useUI } from '@/context/UIContext';
import { SITE } from '@/data/site';
import { cn } from '@/lib/format';
import { waLink, WA_GREETING } from '@/lib/whatsapp';
import { CloseIcon, WhatsAppIcon } from './icons';
import Logo from './Logo';

const DISMISS_KEY = 'tvn-wa-popup-dismissed';
const DELAY_MS = 5000;

/**
 * Floating WhatsApp button (every page) + a chat-style greeting that
 * pops up 5 s after the splash, once per browser session.
 */
export default function WhatsAppPopup() {
  const { introDone } = useUI();
  const { isOpen: cartOpen } = useCart();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!introDone) return;
    let dismissed = false;
    try {
      dismissed = sessionStorage.getItem(DISMISS_KEY) === '1';
    } catch {
      /* ignore */
    }
    if (dismissed) return;
    const t = window.setTimeout(() => setOpen(true), DELAY_MS);
    return () => window.clearTimeout(t);
  }, [introDone]);

  const dismiss = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(DISMISS_KEY, '1');
    } catch {
      /* ignore */
    }
  };

  // Hide entirely while the cart drawer is open so it never covers checkout
  if (cartOpen) return null;

  return (
    <div
      className="fixed z-40"
      style={{
        right: 'max(1rem, env(safe-area-inset-right))',
        bottom: 'max(1.25rem, calc(env(safe-area-inset-bottom) + 0.75rem))',
      }}
    >
      <AnimatePresence>
        {open && (
          <m.div
            key="wa-popup"
            role="dialog"
            aria-label={`Chat with ${SITE.name} on WhatsApp`}
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ type: 'spring', damping: 24, stiffness: 300 }}
            className="absolute bottom-[4.5rem] right-0 w-[min(20rem,calc(100vw-2rem))] origin-bottom-right overflow-hidden rounded-3xl bg-white shadow-lift ring-1 ring-earth/10"
          >
            {/* Header */}
            <div className="flex items-center gap-3 bg-whatsapp px-4 py-3 text-white">
              <span className="relative">
                <Logo size={40} decorative className="h-10 w-10 ring-2 ring-white/60" />
                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-whatsapp-bright ring-2 ring-whatsapp" />
              </span>
              <span className="min-w-0 flex-1 leading-tight">
                <span className="block truncate text-sm font-semibold">{SITE.name}</span>
                <span className="text-xs text-white/85">Usually replies within minutes</span>
              </span>
              <button
                type="button"
                onClick={dismiss}
                className="grid h-8 w-8 place-items-center rounded-full hover:bg-white/15"
                aria-label="Close chat popup"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>
            {/* Chat body */}
            <div className="bg-[#ECE5DD] px-4 py-5">
              <div className="relative max-w-[90%] rounded-2xl rounded-tl-sm bg-white px-4 py-3 text-sm leading-relaxed text-charcoal shadow-sm">
                Vanakkam! 🙏 Need help choosing products? Order directly on WhatsApp.
                <span className="mt-1 block text-right text-[0.65rem] text-charcoal/50">now</span>
              </div>
            </div>
            <div className="p-3">
              <a
                href={waLink(WA_GREETING)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={dismiss}
                className="btn btn-whatsapp w-full"
              >
                <WhatsAppIcon className="h-5 w-5" /> Start Chat
              </a>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      {/* Floating button */}
      <a
        href={waLink(WA_GREETING)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className={cn(
          'relative grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-white shadow-lift transition hover:scale-105 hover:bg-whatsapp-hover sm:h-16 sm:w-16',
        )}
      >
        <span aria-hidden className="absolute inset-0 animate-pulse-ring rounded-full bg-whatsapp-bright" />
        <WhatsAppIcon className="relative h-7 w-7 sm:h-8 sm:w-8" />
      </a>
    </div>
  );
}
