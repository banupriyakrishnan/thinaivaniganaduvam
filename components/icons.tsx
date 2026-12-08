import type { SVGProps } from 'react';
import type { LandscapeId } from '@/data/landscapes';

/* Hand-written inline icons – no icon library needed, zero network cost. */

type IconProps = SVGProps<SVGSVGElement>;

const stroke = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  focusable: false,
};

export const WhatsAppIcon = (p: IconProps) => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="currentColor" aria-hidden focusable={false} {...p}>
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.47-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.42.25-.69.25-1.29.18-1.41-.08-.13-.28-.2-.57-.35m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.41Z" />
  </svg>
);

export const CartIcon = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M3 4h2l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h8.7a1.5 1.5 0 0 0 1.5-1.1L21 8H6.2" />
    <circle cx="9.5" cy="20" r="1.3" />
    <circle cx="17.5" cy="20" r="1.3" />
  </svg>
);

export const MenuIcon = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M4 7h16M4 12h16M4 17h10" />
  </svg>
);

export const CloseIcon = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const SearchIcon = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m20 20-4-4" />
  </svg>
);

export const PlusIcon = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const MinusIcon = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M5 12h14" />
  </svg>
);

export const TrashIcon = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3" />
  </svg>
);

export const CheckIcon = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

export const ArrowRightIcon = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const ChevronLeftIcon = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="m15 6-6 6 6 6" />
  </svg>
);

export const ChevronRightIcon = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="m9 6 6 6-6 6" />
  </svg>
);

export const PhoneIcon = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
  </svg>
);

export const MapPinIcon = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

export const ClockIcon = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

export const LeafIcon = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15" />
    <path d="M5 19c3-4 6-7 10-9" />
  </svg>
);

export const ShieldIcon = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export const FarmerIcon = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M7 10h10M8.5 10a3.5 3.5 0 0 0 7 0" />
    <path d="M9 7.5C9 5.6 10.3 4 12 4s3 1.6 3 3.5" />
    <path d="M5 21c.8-3.5 3.6-6 7-6s6.2 2.5 7 6" />
  </svg>
);

export const TruckIcon = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M3 6h11v10H3zM14 9h4l3 3.5V16h-7" />
    <circle cx="7" cy="17.5" r="1.8" />
    <circle cx="17" cy="17.5" r="1.8" />
  </svg>
);

export const PotIcon = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M4 10h16M6 10l1 8a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-8" />
    <path d="M9 6c0-1 1-1 1-2M13 6c0-1 1-1 1-2M8 10V8h8v2" />
  </svg>
);

export const PackageIcon = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
    <path d="m4 7.5 8 4.5 8-4.5M12 12v9" />
  </svg>
);

export const RupeeIcon = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M7 5h10M7 9h10M7 5h3a4 4 0 0 1 0 8H7l7 7" />
  </svg>
);

export const GiftIcon = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13" />
    <path d="M12 7C10 3 7 4 7.5 6S12 7 12 7Zm0 0c2-4 5-3 4.5-1S12 7 12 7Z" />
  </svg>
);

export const StarIcon = (p: IconProps) => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="currentColor" aria-hidden focusable={false} {...p}>
    <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />
  </svg>
);

export const InstagramIcon = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
  </svg>
);

export const FacebookIcon = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8Z" />
  </svg>
);

export const YoutubeIcon = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
    <path d="m10 9.5 5 2.5-5 2.5v-5Z" fill="currentColor" />
  </svg>
);

/* ------------------------------------------------------------------
   Landscape line icons (mountain, forest, field, wave, sun/desert)
------------------------------------------------------------------- */
export function LandscapeIcon({ id, ...p }: IconProps & { id: LandscapeId | 'gift' }) {
  switch (id) {
    case 'kurinji':
      return (
        <svg {...stroke} {...p}>
          <path d="M2.5 19.5 9 8.5l4 6.2 2.2-3.2 6.3 8H2.5Z" />
          <path d="m7.4 11.2 1.6.9 1.4-1.1" />
        </svg>
      );
    case 'mullai':
      return (
        <svg {...stroke} {...p}>
          <path d="M8 3 3.5 11h2.5L3 16h10l-3-5h2.5L8 3Z" />
          <path d="M8 16v4.5M16.5 7.5 13.5 13h2L13 17h7.5L18 13h2l-3.5-5.5ZM16.5 17v3.5" />
        </svg>
      );
    case 'marutham':
      return (
        <svg {...stroke} {...p}>
          <path d="M12 21V8" />
          <path d="M12 13c-2.5-.8-4.3-3-4.3-6.2 2.5.8 4.3 3 4.3 6.2ZM12 10.5c2.5-.8 4.3-3 4.3-6.2-2.5.8-4.3 3-4.3 6.2Z" />
          <path d="M12 17c-2-.5-3.6-2-4-4.2M12 15.5c2-.5 3.6-2 4-4.2M3 21h18" />
        </svg>
      );
    case 'neithal':
      return (
        <svg {...stroke} {...p}>
          <path d="M2 14c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2" />
          <path d="M2 19c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2" />
          <path d="M8 9.5h8l-1.5 2h-5L8 9.5ZM12 9.5V4l3.5 4H12" />
        </svg>
      );
    case 'paalai':
      return (
        <svg {...stroke} {...p}>
          <circle cx="15.5" cy="7.5" r="3" />
          <path d="M15.5 2v1M21 7.5h-1M11 7.5h-1M19.4 3.6l-.7.7M11.6 3.6l.7.7" />
          <path d="M2 19c3.5-3.5 7.5-3.5 10-1.5 3-2.5 6.5-2.5 10 1.5" />
          <path d="M6 16.5V11M6 11c-1.5-.3-2.6.3-3 1.2M6 11c1.5-.3 2.6.3 3 1.2M6 11c-.6-1.3-.1-2.4.8-3" />
        </svg>
      );
    default:
      return <GiftIcon {...p} />;
  }
}
