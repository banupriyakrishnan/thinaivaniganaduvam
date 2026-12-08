'use client';

import { AnimatePresence, m } from 'framer-motion';
import { useRef } from 'react';
import { useCart } from '@/context/CartContext';
import { SITE } from '@/data/site';
import { formatINR } from '@/lib/format';
import { useEscape, useFocusTrap, useLockBody } from '@/lib/hooks';
import { buildOrderMessage, waLink } from '@/lib/whatsapp';
import { CartIcon, CloseIcon, TrashIcon, TruckIcon, WhatsAppIcon } from './icons';
import ProductImage from './ProductImage';
import QuantityStepper from './QuantityStepper';

/** Slide-out cart with WhatsApp checkout. */
export default function CartDrawer() {
  const { items, count, subtotal, isOpen, close, setQty, remove, clear } = useCart();
  const panelRef = useRef<HTMLDivElement>(null);

  useLockBody(isOpen);
  useEscape(close, isOpen);
  useFocusTrap(panelRef, isOpen);

  const remaining = Math.max(0, SITE.freeDeliveryAbove - subtotal);
  const progress = Math.min(100, (subtotal / SITE.freeDeliveryAbove) * 100);

  const checkoutHref = waLink(
    buildOrderMessage(items.map((i) => ({ name: i.product.name, size: i.size, qty: i.qty, price: i.price }))),
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <m.div
            key="cart-overlay"
            className="fixed inset-0 z-50 bg-earth-deep/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            aria-hidden
          />
          <m.div
            key="cart-panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            tabIndex={-1}
            className="bg-paper fixed inset-y-0 right-0 z-50 flex h-[100dvh] w-full max-w-md flex-col shadow-lift"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 300 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-cream/10 px-5 py-4">
              <h2 id="cart-title" className="flex items-center gap-2 font-display text-2xl font-semibold text-cream">
                <CartIcon className="h-6 w-6" /> Your cart
                <span className="text-base font-normal text-cream/60">({count})</span>
              </h2>
              <button
                type="button"
                onClick={close}
                className="grid h-10 w-10 place-items-center rounded-full hover:bg-cream/10"
                aria-label="Close cart"
              >
                <CloseIcon className="h-6 w-6" />
              </button>
            </div>

            {items.length === 0 ? (
              /* Empty state */
              <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
                <span className="grid h-20 w-20 place-items-center rounded-full bg-bark-lighter text-cream-deep">
                  <CartIcon className="h-10 w-10" />
                </span>
                <p className="mt-5 font-display text-2xl font-semibold text-cream">Your cart is empty</p>
                <p lang="ta" className="mt-1 text-sm text-bronze-light">
                  ஐந்திணையின் சுவையை சேர்க்கவும்
                </p>
                <a href="#shop" onClick={close} className="btn btn-primary mt-6">
                  Browse products
                </a>
              </div>
            ) : (
              <>
                {/* Free delivery progress */}
                <div className="border-b border-cream/10 px-5 py-3">
                  <p className="flex items-center gap-2 text-sm text-cream">
                    <TruckIcon className="h-4 w-4 shrink-0 text-patina" />
                    {remaining > 0 ? (
                      <span>
                        Add <strong>{formatINR(remaining)}</strong> more for free delivery in Chennai
                      </span>
                    ) : (
                      <span className="font-semibold text-patina-dark">You&apos;ve unlocked free Chennai delivery! 🎉</span>
                    )}
                  </p>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-bark-lighter">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-patina to-turmeric transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                {/* Line items */}
                <ul className="flex-1 divide-y divide-cream/10 overflow-y-auto px-5">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <m.li
                        key={item.key}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="flex gap-4 py-4">
                          <ProductImage
                            src={item.product.image}
                            alt={item.product.imageAlt}
                            landscape={item.product.landscape}
                            sizes="80px"
                            className="h-20 w-20 shrink-0 rounded-2xl"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <p className="font-semibold leading-snug text-cream">{item.product.name}</p>
                                <p className="text-xs text-cream/70">
                                  {item.size} · {formatINR(item.price)} each
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => remove(item.key)}
                                className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-cream/60 hover:bg-bronze/10 hover:text-bronze-light"
                                aria-label={`Remove ${item.product.name} (${item.size}) from cart`}
                              >
                                <TrashIcon className="h-4 w-4" />
                              </button>
                            </div>
                            <div className="mt-2 flex items-center justify-between">
                              <QuantityStepper
                                size="sm"
                                min={0}
                                value={item.qty}
                                onChange={(n) => setQty(item.key, n)}
                                label={`${item.product.name} ${item.size}`}
                              />
                              <p className="font-display text-lg font-bold text-cream">
                                {formatINR(item.lineTotal)}
                              </p>
                            </div>
                          </div>
                        </div>
                      </m.li>
                    ))}
                  </AnimatePresence>
                </ul>

                {/* Footer / checkout */}
                <div className="border-t border-cream/10 bg-bark-light/70 px-5 pt-4 pb-safe">
                  <div className="flex items-center justify-between">
                    <span className="text-cream/80">Subtotal</span>
                    <span className="font-display text-2xl font-bold text-cream">{formatINR(subtotal)}</span>
                  </div>
                  <p className="mt-1 text-xs text-cream/65">
                    Delivery charges (if any) and payment details are confirmed on WhatsApp.
                  </p>
                  <a
                    href={checkoutHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp mt-4 w-full py-4 text-base"
                  >
                    <WhatsAppIcon className="h-5 w-5" /> Checkout on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={clear}
                    className="mt-2 w-full py-2 text-sm text-cream/60 underline-offset-2 hover:text-bronze-light hover:underline"
                  >
                    Clear cart
                  </button>
                </div>
              </>
            )}
          </m.div>
        </>
      )}
    </AnimatePresence>
  );
}
