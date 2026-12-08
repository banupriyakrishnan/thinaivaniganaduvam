import { SITE } from '@/data/site';
import { formatINR } from '@/lib/format';
import { waLink, WA_GREETING } from '@/lib/whatsapp';

/** Thin strip above the navbar. */
export default function AnnouncementBar() {
  return (
    <div className="bg-earth-deep text-cream">
      <p className="container py-2 text-center text-xs leading-snug sm:text-sm">
        <span aria-hidden>🎁 </span>
        Free delivery in Chennai above {formatINR(SITE.freeDeliveryAbove)}
        <span className="mx-2 text-turmeric" aria-hidden>
          •
        </span>
        <span className="whitespace-nowrap">
          Order on WhatsApp:{' '}
          <a
            href={waLink(WA_GREETING)}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-turmeric-light underline-offset-2 hover:underline"
          >
            {SITE.phoneDisplay}
          </a>
        </span>
      </p>
    </div>
  );
}
