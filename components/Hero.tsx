import Image from 'next/image';
import { GIFT_BOX } from '@/data/products';
import { SITE } from '@/data/site';
import { formatINR } from '@/lib/format';
import { buildOrderMessage, waLink, WA_GREETING } from '@/lib/whatsapp';
import {
  ArrowRightIcon,
  LeafIcon,
  ShieldIcon,
  FarmerIcon,
  TruckIcon,
  WhatsAppIcon,
} from './icons';
import Logo from './Logo';
import Reveal from './Reveal';

const TRUST = [
  { icon: LeafIcon, label: '100% Natural' },
  { icon: ShieldIcon, label: 'No Chemicals' },
  { icon: FarmerIcon, label: 'Direct from Farmers' },
  { icon: TruckIcon, label: 'Chennai Delivery' },
];


const giftLink = waLink(
  buildOrderMessage([{ name: GIFT_BOX.name, size: GIFT_BOX.packs[0].size, qty: 1, price: GIFT_BOX.packs[0].price }]),
);

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="bg-paper relative overflow-hidden">
      {/* Decorative colour washes */}
      <div aria-hidden className="pointer-events-none absolute -left-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-turmeric/15 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-32 top-40 h-[26rem] w-[26rem] rounded-full bg-patina/15 blur-3xl" />

      <div className="container relative grid items-center gap-10 pb-10 pt-10 sm:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pb-14 lg:pt-16">
        {/* ---------- Left: copy ---------- */}
        <div className="text-center lg:text-left">
          <p lang="ta" className="text-base font-semibold text-bronze-light sm:text-lg">
            {SITE.tamilTagline}
          </p>
          <h1
            id="hero-title"
            className="mt-3 font-display text-[2.9rem] font-bold leading-[1.02] text-cream sm:text-6xl lg:text-7xl"
          >
            Pure Taste of the <span className="italic text-bronze-light">Five Lands</span>
          </h1>
          <p className="mt-5 font-display text-xl font-medium text-cream-deep sm:text-2xl">{SITE.tagline}</p>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-cream/80 lg:mx-0">
            Wild honey from the Kurinji hills, millets from Mullai forests, heritage rice from Marutham
            fields, sea salt from the Neithal coast and karupatti from the Paalai drylands – sourced straight
            from Tamil Nadu&apos;s farmers and delivered to your door in Chennai.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a href="#shop" className="btn btn-primary w-full px-8 sm:w-auto">
              Shop Now <ArrowRightIcon className="h-4 w-4" />
            </a>
            <a
              href={waLink(WA_GREETING)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp w-full px-8 sm:w-auto"
            >
              <WhatsAppIcon className="h-5 w-5" /> Order on WhatsApp
            </a>
          </div>

          {/* Trust badges */}
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-3 text-sm font-medium text-cream sm:flex sm:flex-wrap sm:justify-center sm:gap-x-6 lg:justify-start">
            {TRUST.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center justify-center gap-2 sm:justify-start">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-patina-light text-patina-dark">
                  <Icon className="h-4 w-4" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>

        {/* ---------- Right: the full stone-carved logo (kalvettu) ---------- */}
        <div className="relative mx-auto w-full max-w-[min(92vw,600px)]">
          {/* soft golden glow behind the carving */}
          <div aria-hidden className="absolute -inset-4 rounded-[3rem] bg-turmeric/25 blur-3xl sm:-inset-8" />
          {/* thin gradient frame in the five-land colours */}
          <div className="relative rounded-[1.75rem] bg-gradient-to-br from-turmeric via-bronze to-patina p-[3px] shadow-lift">
            <Image
              src="/images/logo-full.jpg"
              alt={`${SITE.name} (${SITE.tamilName}) logo – a stone carving of the five Sangam landscapes Kurinji, Mullai, Marutham, Neithal and Paalai`}
              width={956}
              height={768}
              priority
              sizes="(max-width: 1024px) 92vw, 600px"
              className="h-auto w-full rounded-[calc(1.75rem-3px)]"
            />
          </div>
        </div>
      </div>

      {/* ---------- Gift box CTA banner ---------- */}
      <div className="container relative pb-14 lg:pb-20">
        <Reveal>
          <div className="bg-stone-dark relative flex flex-col items-center gap-5 overflow-hidden rounded-[2rem] p-6 text-center text-cream shadow-lift sm:flex-row sm:p-7 sm:text-left">
            <div aria-hidden className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-turmeric/20 blur-2xl" />
            <Logo size={96} className="h-20 w-20 shrink-0 ring-4 ring-turmeric/40 sm:h-24 sm:w-24" />
            <div className="flex-1">
              <p className="eyebrow text-turmeric-light">Festive special</p>
              <p className="mt-1 font-display text-2xl font-semibold leading-snug sm:text-3xl">
                Get the Aintinai Gift Box – 5 lands in 1 box at{' '}
                <span className="text-turmeric-light">{formatINR(GIFT_BOX.packs[0].price)}</span>
              </p>
            </div>
            <a
              href={giftLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary relative w-full shrink-0 px-8 sm:w-auto"
            >
              <WhatsAppIcon className="h-5 w-5" /> Order Now
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
