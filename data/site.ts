/**
 * Store-wide settings. Edit contact details, hours and links here –
 * every component reads from this one file.
 */
export const SITE = {
  name: 'Thinai Vaniga Naduvam',
  tamilName: 'திணை வணிக நடுவம்',
  meaning: 'Thinai Trade Centre',
  tagline: 'From the Five Lands of Tamil Nadu to Your Home',
  tamilTagline: 'ஐந்திணையின் சுவை, உங்கள் இல்லத்திற்கு',
  description:
    'Traditional, natural products from the five Sangam landscapes of Tamil Nadu – wild honey, millets, marachekku oils, heritage rice, karupatti and more. Order on WhatsApp with delivery across Chennai.',

  /** Set NEXT_PUBLIC_SITE_URL in Vercel once you have a domain. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://thinaivaniganaduvam.vercel.app').replace(/\/$/, ''),

  phoneDisplay: '+91 82209 83955',
  phoneE164: '+918220983955',
  /** Digits only, with country code – used for wa.me links */
  whatsappNumber: '918220983955',

  address: {
    line1: 'Mountain View Meadows',
    city: 'Chennai',
    region: 'Tamil Nadu',
    country: 'IN',
    mapQuery: 'Mountain View Meadows Chennai',
  },

  // PLACEHOLDER – update with your real store hours
  hours: [
    { days: 'Monday – Saturday', time: '9:00 AM – 8:30 PM', schema: 'Mo-Sa 09:00-20:30' },
    { days: 'Sunday', time: '10:00 AM – 2:00 PM', schema: 'Su 10:00-14:00' },
  ],

  // PLACEHOLDER – replace with your 14-digit FSSAI licence number
  fssai: 'XXXXXXXXXXXXXX',

  freeDeliveryAbove: 999,

  // PLACEHOLDER – replace '#' with your profile URLs
  social: {
    instagram: '#',
    facebook: '#',
    youtube: '#',
  },
} as const;

export const NAV_LINKS = [
  { href: '#top', label: 'Home' },
  { href: '#shop', label: 'Shop' },
  { href: '#five-lands', label: 'Five Lands' },
  { href: '#gift-box', label: 'Gift Box' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
] as const;
