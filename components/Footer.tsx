import { LANDSCAPES } from '@/data/landscapes';
import { NAV_LINKS, SITE } from '@/data/site';
import { waLink, WA_GREETING } from '@/lib/whatsapp';
import {
  FacebookIcon,
  InstagramIcon,
  LandscapeIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
  YoutubeIcon,
} from './icons';
import KolamDivider from './KolamDivider';
import Logo from './Logo';

const SOCIALS = [
  { href: SITE.social.instagram, label: 'Instagram', icon: InstagramIcon },
  { href: SITE.social.facebook, label: 'Facebook', icon: FacebookIcon },
  { href: SITE.social.youtube, label: 'YouTube', icon: YoutubeIcon },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-stone-dark text-cream/85">
      <div className="container py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <Logo size={72} className="h-16 w-16 ring-2 ring-turmeric/40" />
              <div>
                <p className="font-display text-2xl font-bold text-cream">{SITE.name}</p>
                <p lang="ta" className="text-sm text-turmeric-light">
                  {SITE.tamilName}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/75">
              Traditional, natural products from the five Sangam landscapes of Tamil Nadu – straight from our
              farmers to your kitchen.
            </p>
            <ul className="mt-5 flex gap-3">
              {SOCIALS.map(({ href, label, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={`${SITE.name} on ${label}`}
                    target={href === '#' ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className="grid h-10 w-10 place-items-center rounded-full border border-cream/20 transition hover:border-turmeric hover:text-turmeric"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer">
            <h2 className="font-display text-xl font-semibold text-cream">Quick links</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="transition hover:text-turmeric-light">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Five lands */}
          <div>
            <h2 className="font-display text-xl font-semibold text-cream">The Five Lands</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {LANDSCAPES.map((l) => (
                <li key={l.id}>
                  <a href="#five-lands" className="flex items-center gap-2 transition hover:text-turmeric-light">
                    <LandscapeIcon id={l.id} className="h-4 w-4" style={{ color: l.color }} />
                    {l.name} <span lang="ta" className="text-cream/60">· {l.tamilName}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="font-display text-xl font-semibold text-cream">Contact</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex gap-2">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-turmeric" />
                <span>
                  {SITE.address.line1}, {SITE.address.city}, {SITE.address.region}
                </span>
              </li>
              <li>
                <a href={`tel:${SITE.phoneE164}`} className="flex gap-2 transition hover:text-turmeric-light">
                  <PhoneIcon className="h-4 w-4 shrink-0 text-turmeric" /> {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={waLink(WA_GREETING)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-2 transition hover:text-turmeric-light"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-whatsapp-bright" /> WhatsApp orders
                </a>
              </li>
            </ul>
          </div>
        </div>

        <KolamDivider tone="gold" className="mt-12 opacity-60" />

        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-center text-xs text-cream/65 sm:flex-row sm:text-left">
          <p>
            © {year} {SITE.name}. All rights reserved.
          </p>
          {/* PLACEHOLDER – update in data/site.ts */}
          <p>FSSAI Lic. No: {SITE.fssai}</p>
        </div>
      </div>
    </footer>
  );
}
