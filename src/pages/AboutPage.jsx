import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import Reveal from '../components/Reveal';
import { STUDIO_INFO } from '../data/studio';

const philosophyStatements = [
  {
    number: '01',
    statement: 'Proportion before ornament.',
    detail:
      'A room feels calm when circulation, daylight, and sightlines are resolved before a single finish is chosen.',
  },
  {
    number: '02',
    statement: 'Honest, tactile materials.',
    detail:
      'Natural stone, warm timber, soft linen, and brushed bronze patina gracefully and reward everyday touch.',
  },
  {
    number: '03',
    statement: 'Spaces meant to be lived in.',
    detail:
      'Every surface and storage detail is designed for real routines—never staged solely for a photograph.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageMeta
        title="About — CASA Interior Studio | Interior Design Studio"
        description="Learn about CASA Interior Studio, an interior design studio recognized at Building Bharat and dedicated to quiet luxury residential spaces."
      />

      <div className="mx-auto max-w-[1320px] px-5 pt-28 pb-14 md:px-10 md:pt-32 md:pb-16 lg:px-12">
        {/* Page Header */}
        <Reveal>
          <div className="border-b border-[#957836]/25 pb-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#957836]">
              About the Studio
            </p>
            <div className="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <h1 className="font-serif text-4xl font-medium text-[#1F1A16] md:text-5xl">
                CASA Interior Studio
              </h1>
              <p className="max-w-md text-[15px] leading-relaxed text-[#4A433B]">
                An Ahmedabad-based residential interior design studio crafting calm, enduring homes.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Studio Story (Balanced 2-Column Visual + Editorial Copy) */}
        <section className="py-8 md:py-10">
          <Reveal>
            <div className="grid items-center gap-7 rounded-2xl border border-[#957836]/20 bg-[#FFFDF9] p-5 sm:p-7 md:grid-cols-12 md:gap-9 lg:p-8">
              <div className="md:col-span-5">
                <div className="overflow-hidden rounded-xl bg-[#F2E7D8]">
                  <img
                    src="/images/living-2.jpg"
                    alt="Open-plan living and dining interior designed by CASA Interior Studio"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </div>

              <div className="md:col-span-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#957836]">
                  Studio Story
                </p>
                <h2 className="mt-2 font-serif text-2xl leading-[1.3] font-medium text-[#1F1A16] md:text-3xl">
                  Architecture, craft, and quiet warmth under one roof.
                </h2>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#4A433B]">
                  Founded in Ahmedabad, CASA Interior Studio is a residential interior design studio shaped by quiet luxury—combining architectural clarity, bespoke carpentry, and warm natural textures for modern Indian homes.
                </p>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#4A433B]">
                  Serving families across Ahmedabad, Gandhinagar, and beyond, our practice pairs disciplined spatial planning with a community of {STUDIO_INFO.instagramCommunityLine}, guiding every apartment and villa from concept sketch to turnkey handover.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Design Philosophy */}
        <section className="py-6 md:py-8">
          <Reveal>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#957836]">
                  Approach
                </p>
                <h2 className="mt-1.5 font-serif text-2xl font-medium text-[#1F1A16] md:text-3xl">
                  Design Philosophy
                </h2>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-3">
            {philosophyStatements.map((item, index) => (
              <Reveal key={item.number} delay={index * 60}>
                <div className="flex h-full flex-col justify-start rounded-xl border border-[#957836]/20 bg-[#F3E8DA] p-6">
                  <span className="text-xs font-semibold tracking-[0.2em] text-[#957836]">
                    {item.number}
                  </span>
                  <h3 className="mt-2.5 font-serif text-2xl font-medium text-[#1F1A16]">
                    {item.statement}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#4A433B]">
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Recognition Section */}
        <section className="py-6 md:py-8">
          <Reveal>
            <div className="grid items-center gap-7 rounded-2xl border border-[#957836]/20 bg-[#FFFDF9] p-5 sm:p-7 md:grid-cols-12 md:gap-10 lg:p-8">
              <div className="md:col-span-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#957836]">
                  Recognition
                </p>
                <h2 className="mt-2 font-serif text-3xl leading-tight font-medium text-[#1F1A16]">
                  Honoured at Building Bharat
                </h2>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#4A433B]">
                  CASA Interior Studio was recognised on the Building Bharat stage for our residential interior design practice and commitment to thoughtful craftsmanship.
                </p>
                {/* Confirm exact Building Bharat award category/title before final launch if needed. */}
                <div className="mt-5 flex flex-wrap gap-2.5">
                  <span className="rounded-full border border-[#957836]/30 bg-[#FBF4EC] px-3.5 py-1.5 text-xs font-medium text-[#1F1A16]">
                    Residential Interiors
                  </span>
                  <span className="rounded-full border border-[#957836]/30 bg-[#FBF4EC] px-3.5 py-1.5 text-xs font-medium text-[#1F1A16]">
                    Turnkey Execution
                  </span>
                </div>
              </div>

              <div className="md:col-span-7">
                <figure>
                  <div className="overflow-hidden rounded-xl bg-[#F2E7D8]">
                    <img
                      src="/images/award.jpg"
                      alt="Award presentation on stage at Building Bharat"
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                  </div>
                  {/* Confirm exact award name in Building Bharat recognition caption before final launch */}
                  <figcaption className="mt-3 text-xs font-medium uppercase tracking-[0.16em] text-[#4A433B]">
                    Honoured at Building Bharat
                  </figcaption>
                </figure>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Principal Designer Section (compact unified horizontal card) */}
        <section className="pt-6 md:pt-8">
          <Reveal>
            <div className="grid items-center gap-7 rounded-2xl border border-[#957836]/25 bg-[#F4EAD9]/75 p-6 sm:p-8 md:grid-cols-12 md:gap-10">
              <div className="flex items-center gap-5 md:col-span-4">
                <img
                  src="/images/founder.jpg"
                  alt="Founder and Principal Designer of CASA Interior Studio"
                  className="h-24 w-24 shrink-0 rounded-full border-2 border-[#957836]/60 object-cover object-center shadow-sm"
                />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#957836]">
                    Founder &amp; Principal Designer
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-medium text-[#1F1A16] md:text-3xl">
                    {STUDIO_INFO.founderName}
                  </h2>
                </div>
              </div>

              <div className="border-t border-[#957836]/20 pt-5 md:col-span-8 md:border-t-0 md:border-l md:pt-0 md:pl-8 lg:flex lg:items-center lg:justify-between lg:gap-8">
                <p className="max-w-xl text-[15px] leading-[1.7] text-[#4A433B]">
                  Leading creative direction at CASA Interior Studio, {STUDIO_INFO.founderName} oversees spatial planning, material curation, and turnkey execution—bringing disciplined architectural proportion and quiet warmth to every residence.
                </p>
                <Link
                  to="/contact"
                  className="mt-4 inline-flex shrink-0 items-center gap-2 rounded-full bg-[#211B16] px-6 py-3 text-xs font-medium tracking-[0.06em] text-[#FBF4EC] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#957836] lg:mt-0"
                >
                  <span>Work With Us</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </section>
      </div>
    </>
  );
}
