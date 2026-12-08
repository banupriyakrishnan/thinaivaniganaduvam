import { SITE } from '@/data/site';
import { waLink, WA_GREETING } from '@/lib/whatsapp';
import { ClockIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from './icons';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(SITE.address.mapQuery)}&output=embed`;
const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.address.mapQuery)}`;

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-bark-dark py-16 sm:py-24">
      <div className="container">
        <SectionHeading
          id="contact-title"
          tamil="எங்களை சந்திக்க"
          eyebrow="Visit us"
          title="Come Say Vanakkam"
          intro="Drop by our Chennai store, give us a call, or simply WhatsApp us your order."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          <Reveal className="space-y-4">
            <address className="card flex gap-4 p-5 not-italic">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-bronze text-white">
                <MapPinIcon className="h-6 w-6" />
              </span>
              <span>
                <span className="block font-display text-xl font-semibold text-cream">Store address</span>
                <span className="mt-1 block text-cream/80">
                  {SITE.name}
                  <br />
                  {SITE.address.line1}, {SITE.address.city}, {SITE.address.region}
                </span>
                <a
                  href={directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-sm font-semibold text-bronze-light underline-offset-2 hover:underline"
                >
                  Get directions →
                </a>
              </span>
            </address>

            <div className="card flex gap-4 p-5">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-patina text-white">
                <PhoneIcon className="h-6 w-6" />
              </span>
              <span>
                <span className="block font-display text-xl font-semibold text-cream">Call us</span>
                <a
                  href={`tel:${SITE.phoneE164}`}
                  className="mt-1 block text-lg font-semibold text-cream hover:text-bronze-light"
                >
                  {SITE.phoneDisplay}
                </a>
              </span>
            </div>

            <div className="card flex gap-4 p-5">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-turmeric text-earth-deep">
                <ClockIcon className="h-6 w-6" />
              </span>
              <span className="flex-1">
                <span className="block font-display text-xl font-semibold text-cream">Store hours</span>
                <dl className="mt-1 space-y-1 text-sm text-cream/80">
                  {SITE.hours.map((h) => (
                    <div key={h.days} className="flex justify-between gap-4">
                      <dt>{h.days}</dt>
                      <dd className="font-semibold text-cream">{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </span>
            </div>

            <a
              href={waLink(WA_GREETING)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp w-full py-4 text-base"
            >
              <WhatsAppIcon className="h-6 w-6" /> Chat with us on WhatsApp
            </a>
          </Reveal>

          <Reveal delay={0.1} className="min-h-[340px] overflow-hidden rounded-3xl border border-cream/10 shadow-soft">
            <iframe
              title={`Map showing ${SITE.name} at ${SITE.address.line1}, ${SITE.address.city}`}
              src={mapSrc}
              className="h-full min-h-[340px] w-full border-0 lg:min-h-[480px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
