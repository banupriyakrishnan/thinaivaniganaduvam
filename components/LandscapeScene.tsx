import type { ReactElement } from 'react';
import type { LandscapeId } from '@/data/landscapes';

/**
 * Flat, stone-relief style illustrations of each Sangam landscape.
 * Pure SVG (no gradients/ids) so many copies can sit on one page safely.
 * Used on the Five Lands cards and as the fallback when a product photo
 * fails to load.
 */
export default function LandscapeScene({
  id,
  className,
  title,
}: {
  id: LandscapeId | 'gift';
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 200 120"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {SCENES[id]}
    </svg>
  );
}

const SCENES: Record<LandscapeId | 'gift', ReactElement> = {
  /* Kurinji – misty blue mountains, kurinji flowers, honeycomb */
  kurinji: (
    <>
      <rect width="200" height="120" fill="#DDE7F1" />
      <rect y="55" width="200" height="65" fill="#C7D6E6" />
      <circle cx="160" cy="26" r="11" fill="#FFF7DE" />
      <path d="M0 92 45 38l22 26 38-42 46 55 24-24 25 22v45H0Z" fill="#8FA9C5" />
      <path d="M105 22 93 36l7-2 5 6 6-7 7 3Z" fill="#fff" />
      <path d="M45 38 37 48l6-1 4 4 4-6Z" fill="#fff" opacity=".85" />
      <path d="M0 100c35-15 75-6 115-11s65 4 85 0v31H0Z" fill="#6A8CAF" />
      <path d="M0 108c40-8 80 2 120-3s60-2 80 0v15H0Z" fill="#4F6F90" />
      <g fill="#8E6CC0">
        <circle cx="24" cy="104" r="3" />
        <circle cx="31" cy="100" r="2.4" />
        <circle cx="38" cy="106" r="2.8" />
        <circle cx="150" cy="106" r="2.6" />
        <circle cx="158" cy="101" r="3" />
        <circle cx="166" cy="107" r="2.4" />
      </g>
      <g fill="#D4A017" opacity=".9">
        <path d="m92 102 5-3 5 3v6l-5 3-5-3Z" />
        <path d="m102 102 5-3 5 3v6l-5 3-5-3Z" opacity=".8" />
      </g>
    </>
  ),

  /* Mullai – forest, jasmine (mullai) flowers */
  mullai: (
    <>
      <rect width="200" height="120" fill="#E1EEDB" />
      <circle cx="35" cy="24" r="10" fill="#FFF5D6" />
      <path d="M0 80c40-22 80-22 120-8s60 4 80-4v52H0Z" fill="#9CC292" />
      <path d="M0 95c45-14 100-8 140-2s45-4 60-6v33H0Z" fill="#5E9A68" />
      <g fill="#5C4033">
        <rect x="47" y="70" width="4" height="22" />
        <rect x="97" y="62" width="5" height="28" />
        <rect x="148" y="72" width="4" height="20" />
      </g>
      <g fill="#3E7B4F">
        <circle cx="49" cy="62" r="15" />
        <circle cx="99" cy="50" r="20" />
        <circle cx="150" cy="63" r="14" />
      </g>
      <g fill="#2F6440">
        <circle cx="58" cy="67" r="9" />
        <circle cx="111" cy="58" r="11" />
        <circle cx="141" cy="68" r="8" />
      </g>
      <g fill="#fff">
        <circle cx="20" cy="108" r="2.4" />
        <circle cx="28" cy="104" r="2" />
        <circle cx="76" cy="110" r="2.2" />
        <circle cx="128" cy="107" r="2.4" />
        <circle cx="176" cy="104" r="2.2" />
        <circle cx="184" cy="110" r="2" />
      </g>
    </>
  ),

  /* Marutham – paddy fields, river, sun */
  marutham: (
    <>
      <rect width="200" height="120" fill="#F6ECC4" />
      <circle cx="150" cy="30" r="14" fill="#F3C94E" />
      <path d="M0 62c50-10 110-8 200 0v58H0Z" fill="#B9C861" />
      <path d="M0 74c60-8 120-6 200 4v42H0Z" fill="#9BAE3C" />
      <path d="M0 90c60-6 130-2 200 8v22H0Z" fill="#7E9230" />
      <path d="M118 120c-6-18 12-30 40-40s40-14 42-18v10c-6 6-20 10-38 17s-30 14-26 31Z" fill="#7FB7D6" />
      <g stroke="#5C6E22" strokeWidth="1.4" strokeLinecap="round" fill="none">
        <path d="M10 104c0-8 2-14 6-18M18 106c0-8 2-14 6-18M26 104c0-8 2-14 6-18M40 106c0-8 2-14 6-18M48 104c0-8 2-14 6-18M62 106c0-8 2-14 6-18M70 104c0-8 2-14 6-18M84 106c0-8 2-14 6-18" />
      </g>
      <g fill="#D4A017">
        <ellipse cx="17" cy="86" rx="1.8" ry="3" />
        <ellipse cx="33" cy="86" rx="1.8" ry="3" />
        <ellipse cx="47" cy="88" rx="1.8" ry="3" />
        <ellipse cx="69" cy="88" rx="1.8" ry="3" />
        <ellipse cx="91" cy="88" rx="1.8" ry="3" />
      </g>
    </>
  ),

  /* Neithal – sea, waves, fishing boat */
  neithal: (
    <>
      <rect width="200" height="120" fill="#DCEEF5" />
      <circle cx="40" cy="30" r="12" fill="#FFF1C9" />
      <path d="M0 62h200v58H0Z" fill="#4C9DC2" />
      <path d="M0 74c15-6 25 6 40 0s25 6 40 0 25 6 40 0 25 6 40 0 25 6 40 0v46H0Z" fill="#2A7FA6" />
      <path d="M0 92c15-6 25 6 40 0s25 6 40 0 25 6 40 0 25 6 40 0 25 6 40 0v28H0Z" fill="#1F6587" />
      <g stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity=".75">
        <path d="M14 84c6-3 10 0 14-1M70 100c6-3 10 0 14-1M140 86c6-3 10 0 14-1M170 104c6-3 10 0 14-1" />
      </g>
      <path d="M112 68h36l-6 8h-24Z" fill="#5C4033" />
      <path d="M128 68V40l14 24h-14" fill="#FAF5EC" />
      <rect x="127" y="38" width="2" height="30" fill="#3B2920" />
      <path d="M0 112c40-6 70 2 100-2s70-6 100 0v10H0Z" fill="#E9D3A6" />
    </>
  ),

  /* Paalai – sand dunes, blazing sun, palmyra tree */
  paalai: (
    <>
      <rect width="200" height="120" fill="#F8E4C6" />
      <circle cx="140" cy="38" r="20" fill="#EDA659" />
      <circle cx="140" cy="38" r="28" fill="#EDA659" opacity=".25" />
      <path d="M0 78c40-18 80-14 110 0s60 4 90-6v48H0Z" fill="#DDA06A" />
      <path d="M0 96c50-16 100-8 140 2s40-2 60-6v28H0Z" fill="#C97B3A" />
      <path d="M0 110c60-8 120-4 200 2v8H0Z" fill="#A9612A" />
      <rect x="48" y="44" width="3.5" height="50" fill="#5C4033" />
      <g fill="#6E7F3A">
        <path d="M50 46c-10-8-22-6-28 0 10-2 18 0 28 0Z" />
        <path d="M50 46c10-8 22-6 28 0-10-2-18 0-28 0Z" />
        <path d="M50 46c-6-10-16-14-24-12 9 2 16 6 24 12Z" />
        <path d="M50 46c6-10 16-14 24-12-9 2-16 6-24 12Z" />
        <path d="M50 46c0-10-4-16-8-20 6 4 8 10 8 20Z" />
      </g>
      <g fill="#7A4A23" opacity=".6">
        <path d="M160 100c2-6 6-6 8 0Z" />
        <path d="M172 102c2-5 5-5 7 0Z" />
      </g>
    </>
  ),

  /* Gift – all five colours in one box */
  gift: (
    <>
      <rect width="200" height="120" fill="#F7E7B4" />
      <rect x="0" y="96" width="40" height="24" fill="#6A8CAF" />
      <rect x="40" y="96" width="40" height="24" fill="#3E7B4F" />
      <rect x="80" y="96" width="40" height="24" fill="#9BAE3C" />
      <rect x="120" y="96" width="40" height="24" fill="#2A7FA6" />
      <rect x="160" y="96" width="40" height="24" fill="#C97B3A" />
      <rect x="62" y="44" width="76" height="52" rx="3" fill="#A0522D" />
      <rect x="56" y="34" width="88" height="14" rx="3" fill="#5C4033" />
      <rect x="96" y="34" width="8" height="62" fill="#D4A017" />
      <path d="M100 34c-10-14-24-10-20-2s20 2 20 2Zm0 0c10-14 24-10 20-2s-20 2-20 2Z" fill="#D4A017" />
    </>
  ),
};
