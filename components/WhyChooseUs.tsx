import { FarmerIcon, PackageIcon, PotIcon, RupeeIcon } from './icons';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const REASONS = [
  {
    icon: FarmerIcon,
    title: 'Sourced from Tamil Nadu farmers',
    tamil: 'உழவரிடமிருந்து நேரடியாக',
    text: 'We buy directly from farmers, tribal honey collectors and coastal families – so they earn more and you get fresher produce.',
    color: '#3E7B4F',
  },
  {
    icon: PotIcon,
    title: 'Traditional methods',
    tamil: 'பாரம்பரிய முறை',
    text: 'Marachekku wood-pressed oils, sun-dried spices, stone-ground powders and hand-churned ghee – the way our grandparents made them.',
    color: '#A0522D',
  },
  {
    icon: PackageIcon,
    title: 'Hygienic packaging',
    tamil: 'சுத்தமான பொதிவு',
    text: 'Cleaned, sorted and sealed in food-grade, airtight packs in small batches to lock in aroma and freshness.',
    color: '#2A7FA6',
  },
  {
    icon: RupeeIcon,
    title: 'Fair prices',
    tamil: 'நியாயமான விலை',
    text: 'No middlemen, no fancy markups. Honest prices for honest food – with free delivery in Chennai above ₹999.',
    color: '#D4A017',
  },
];

export default function WhyChooseUs() {
  return (
    <section aria-labelledby="why-title" className="py-16 sm:py-24">
      <div className="container">
        <SectionHeading
          id="why-title"
          tamil="ஏன் எங்களை தேர்வு செய்ய வேண்டும்?"
          eyebrow="Why choose us"
          title="Rooted in Tradition, Packed with Care"
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((r, i) => (
            <li key={r.title}>
              <Reveal delay={i * 0.08} className="h-full">
                <div className="card group h-full p-6 transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                  <span
                    className="grid h-14 w-14 place-items-center rounded-2xl text-white shadow-soft transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110"
                    style={{ backgroundColor: r.color }}
                  >
                    <r.icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-semibold leading-tight text-cream">{r.title}</h3>
                  <p lang="ta" className="mt-1 text-sm text-bronze-light">
                    {r.tamil}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-cream/75">{r.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
