'use client';

import Image from 'next/image';
import { useState } from 'react';
import { LANDSCAPES } from '@/data/landscapes';
import { SITE } from '@/data/site';
import { cn } from '@/lib/format';
import { LandscapeIcon } from './icons';
import KolamDivider from './KolamDivider';
import Reveal from './Reveal';

type Lang = 'en' | 'ta';

/** Short Tamil terrain names for the landscape chips */
const TAMIL_TERRAIN: Record<string, string> = {
  kurinji: 'மலை',
  mullai: 'காடு',
  marutham: 'வயல்',
  neithal: 'கடல்',
  paalai: 'மணல்',
};

/** Our story – the Sangam Aintinai concept and the brand's mission, in English or Tamil. */
export default function About() {
  const [lang, setLang] = useState<Lang>('en');
  const ta = lang === 'ta';

  return (
    <section id="about" aria-labelledby="about-title" className="bg-paper py-16 sm:py-24">
      <div className="container grid items-center gap-12 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="relative overflow-hidden rounded-[2rem] shadow-lift">
            <Image
              src="/images/emblem-full.jpg"
              alt={`The ${SITE.name} emblem carved in stone, showing the five Sangam landscapes with Tamil inscriptions`}
              width={1408}
              height={768}
              sizes="(max-width: 1024px) 100vw, 600px"
              className="h-auto w-full"
            />
          </div>
          <p lang={lang} className="mt-3 text-center text-sm italic text-cream/70">
            {ta
              ? 'எங்கள் சின்னம் – எங்கள் கடையைப் போலவே, ஐந்து நிலங்களும் ஒரே மையத்தில் சந்திக்கின்றன.'
              : 'Our emblem – the five landscapes meeting at one centre, just like our store.'}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p lang="ta" className="font-medium text-bronze-light">
                எங்கள் கதை
              </p>
              <p className="eyebrow mt-1">Our story</p>
            </div>

            {/* Language switch */}
            <div
              role="group"
              aria-label="Choose language for our story"
              className="inline-flex rounded-full border border-cream/20 bg-bark-light p-1 text-sm font-semibold"
            >
              {(
                [
                  { id: 'en', label: 'English' },
                  { id: 'ta', label: 'தமிழ்' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  lang={opt.id}
                  aria-pressed={lang === opt.id}
                  onClick={() => setLang(opt.id)}
                  className={cn(
                    'rounded-full px-4 py-1.5 transition',
                    lang === opt.id
                      ? 'bg-turmeric text-earth-deep shadow-soft'
                      : 'text-cream/75 hover:text-cream',
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div lang={lang} aria-live="polite">
            <h2
              id="about-title"
              className={cn(
                'mt-3 font-semibold leading-tight text-cream',
                ta ? 'font-tamil text-3xl sm:text-4xl' : 'font-display text-4xl sm:text-5xl',
              )}
            >
              {ta ? 'ஐந்து நிலங்களின் சந்தை' : 'A Marketplace of the Five Lands'}
            </h2>
            <KolamDivider align="start" className="mt-4" />

            {ta ? (
              <div className="mt-5 space-y-4 leading-loose text-cream/80">
                <p>
                  இரண்டாயிரம் ஆண்டுகளுக்கு முன்பே, தமிழ்நாட்டின் சங்கப் புலவர்கள் உலகை{' '}
                  <strong className="text-cream">ஐந்திணை</strong> வழியாக விவரித்தனர் – ஒவ்வொன்றுக்கும் தனக்கே உரிய
                  மக்கள், மலர்கள், பருவங்கள், உணவு கொண்ட ஐந்து நிலங்கள். மலைகள் தேனும் மிளகும் தந்தன; காடுகள்
                  சிறுதானியங்களும் நெய்யும் தந்தன; ஆற்றுச் சமவெளிகள் அரிசி தந்தன; கடற்கரை உப்பும் மீனும் தந்தது;
                  வறண்ட பாலை நிலமும் இனிய பனங்கருப்பட்டியைத் தந்தது.
                </p>
                <p>
                  <strong className="text-cream">{SITE.tamilName}</strong> என்றால் &ldquo;திணை வணிக மையம்&rdquo; –
                  ஐந்து நிலங்களின் சிறந்தவை அனைத்தும் ஒன்றுகூடும் இடம். மேலும் &ldquo;திணை&rdquo; என்ற சொல், நம்
                  முன்னோர் பயிரிட்ட மிகப் பழமையான தானியங்களில் ஒன்றான <em>தினை</em>யையும் நினைவூட்டுகிறது.
                </p>
                <p>
                  எங்கள் நோக்கம் எளிது: நம் தாத்தா பாட்டிகள் நம்பிய நேர்மையான, இரசாயனமற்ற உணவுகளை மீண்டும் கொண்டு
                  வருவது; எங்கள் விவசாயிகளுக்கும் உற்பத்தியாளர்களுக்கும் நியாயமான விலை தருவது; அவற்றைச் சென்னை
                  முழுவதும் உள்ள வீடுகளுக்குப் புதிதாகக் கொண்டு சேர்ப்பது.
                </p>
              </div>
            ) : (
              <div className="mt-5 space-y-4 leading-relaxed text-cream/80">
                <p>
                  Over two thousand years ago, the Sangam poets of Tamil Nadu described the world through{' '}
                  <strong className="text-cream">Aintinai</strong> – five landscapes, each with its own people,
                  flowers, seasons and food. The hills gave honey and pepper; the forests gave millets and ghee; the
                  river plains gave rice; the coast gave salt and fish; and even the dry lands gave sweet palm
                  jaggery.
                </p>
                <p>
                  <strong className="text-cream">
                    {SITE.name} (<span lang="ta">{SITE.tamilName}</span>)
                  </strong>{' '}
                  means &ldquo;Thinai Trade Centre&rdquo; – a meeting point where the best of all five lands come
                  together. And <em>thinai</em> is also foxtail millet, one of the oldest grains our ancestors grew.
                </p>
                <p>
                  Our mission is simple: bring back the honest, chemical-free foods our grandparents trusted, pay
                  our farmers and makers fairly, and deliver them fresh to homes across Chennai.
                </p>
              </div>
            )}
          </div>

          <ul className="mt-7 flex flex-wrap gap-2">
            {LANDSCAPES.map((l) => (
              <li
                key={l.id}
                className="flex items-center gap-2 rounded-full border bg-bark-light px-3 py-1.5 text-sm font-medium text-cream"
                style={{ borderColor: l.color }}
              >
                <LandscapeIcon id={l.id} className="h-4 w-4" style={{ color: l.color }} />
                <span lang="ta">{l.tamilName}</span>
                <span lang={lang} className="text-cream/60">
                  {ta ? TAMIL_TERRAIN[l.id] ?? l.tamilTerrain : l.terrain}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
