import { SITE } from '@/data/site';
import { waLink, WA_GREETING } from '@/lib/whatsapp';
import { CartIcon, TruckIcon, WhatsAppIcon } from './icons';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const STEPS = [
  {
    icon: CartIcon,
    title: 'Choose your products',
    text: 'Browse the five lands, pick your pack sizes and add them to your cart.',
  },
  {
    icon: WhatsAppIcon,
    title: 'Send your order on WhatsApp',
    text: 'Tap "Checkout on WhatsApp" – your order is typed out for you. Add your name and address and hit send.',
  },
  {
    icon: TruckIcon,
    title: 'Get delivery or pick up',
    text: `We confirm within minutes. Get doorstep delivery across Chennai or collect from our store at ${SITE.address.line1}.`,
  },
];

export default function HowToOrder() {
  return (
    <section aria-labelledby="how-title" className="bg-paper relative py-16 sm:py-24">
      <div className="container">
        <SectionHeading
          id="how-title"
          tamil="ஆர்டர் செய்வது எப்படி?"
          eyebrow="How to order"
          title="Three Simple Steps"
          intro="No sign-up, no app download, no online payment hassles. Just WhatsApp."
        />

        <ol className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
          {/* dotted kolam connector line (desktop) */}
          <div
            aria-hidden
            className="absolute left-[16%] right-[16%] top-10 hidden border-t-2 border-dotted border-bronze/40 md:block"
          />
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative text-center">
              <Reveal delay={i * 0.12}>
                <div className="relative mx-auto grid h-20 w-20 place-items-center rounded-full border-4 border-bark bg-earth text-cream shadow-lift">
                  <s.icon className="h-8 w-8" />
                  <span className="absolute -right-1 -top-1 grid h-8 w-8 place-items-center rounded-full bg-turmeric font-display text-lg font-bold text-earth-deep">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold text-cream">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-cream/75">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className="mt-12 text-center">
          <a href={waLink(WA_GREETING)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp px-8">
            <WhatsAppIcon className="h-5 w-5" /> Start your order
          </a>
        </Reveal>
      </div>
    </section>
  );
}
