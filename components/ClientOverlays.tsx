'use client';

import dynamic from 'next/dynamic';

/* Overlays aren't needed for the first paint, so they're code-split and
   loaded on the client only – keeps the initial JS bundle lean. */
const CartDrawer = dynamic(() => import('./CartDrawer'), { ssr: false });
const WhatsAppPopup = dynamic(() => import('./WhatsAppPopup'), { ssr: false });

export default function ClientOverlays() {
  return (
    <>
      <CartDrawer />
      <WhatsAppPopup />
    </>
  );
}
