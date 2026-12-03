import { Link } from 'react-router-dom';
import {
  Award,
  BedDouble,
  Home,
  Layers,
  Sofa,
  Sparkles,
  Users,
  Utensils,
} from 'lucide-react';
import PageMeta from '../components/PageMeta';
import Reveal from '../components/Reveal';
import ReviewGrid from '../components/ReviewGrid';
import { projects } from '../data/projects';
import { services } from '../data/services';
import { STUDIO_INFO } from '../data/studio';

const roomCategories = [
  { label: 'Living Room', icon: Sofa, to: '/projects?category=Living' },
  { label: 'Bedroom', icon: BedDouble, to: '/projects?category=Bedroom' },
  { label: 'Kitchen', icon: Utensils, to: '/projects?category=Kitchen' },
  { label: 'Dining', icon: Sparkles, to: '/projects?category=Dining' },
  { label: 'Turnkey Homes', icon: Home, to: '/services' },
];

const studioHighlights = [
  { icon: Award, label: 'Honoured at Building Bharat' },
  { icon: Layers, label: 'Tailored Space Planning' },
  { icon: Home, label: 'End-to-End Turnkey Delivery' },
  { icon: Users, label: STUDIO_INFO.instagramCommunityLine },
];

const featuredFourIds = ['living-4', 'bedroom-1', 'dining-1', 'kitchen-1'];

export default function HomePage() {
  const featuredProjects = featuredFourIds
    .map((id) => projects.find((item) => item.id === id))
    .filter(Boolean);

  return (
    <>
      <PageMeta
        title="CASA Interior Studio — Quiet Luxury Interior Design Studio"
        description="CASA Interior Studio is a residential interior design studio crafting calm, timeless homes designed to be lived in."
      />

      {/* Split Editorial Hero + Floating Room Category Strip */}
      <section className="mx-auto max-w-[1320px] px-5 pt-22 pb-8 sm:pt-24 md:px-10 md:pt-28 lg:px-12">
        <div className="grid items-center gap-5 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-0">
          <div className="order-1 lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:self-end">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#957836]">
              CASA Interior Studio
            </p>

            <h1 className="mt-3 font-serif text-[2.15rem] leading-[1.1] font-medium text-[#1F1A16] sm:text-5xl lg:text-[3.4rem]">
              Spaces Designed To Be Lived In.
            </h1>
          </div>

          <div className="order-2 lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2">
            <div className="overflow-hidden rounded-2xl bg-[#F2E7D8] shadow-[0_10px_32px_rgba(31,26,22,0.08)]">
              <img
                src="/images/living-3.jpg"
                alt="Minimal luxury living room designed by CASA Interior Studio"
                fetchPriority="high"
                decoding="async"
                className="aspect-[16/10] w-full object-cover object-center"
              />
            </div>
          </div>

          <div className="order-3 lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:self-start lg:pt-4">
            <p className="max-w-md text-[14.5px] leading-relaxed text-[#4A433B] sm:text-[15px]">
              Quiet luxury residential interiors shaped by calm proportion, warm timber, natural stone, and thoughtful everyday functionality.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3 lg:mt-6">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-full bg-[#211B16] px-6 py-2.5 text-xs font-medium tracking-[0.06em] text-[#FBF4EC] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#957836] sm:px-7 sm:py-3"
              >
                <span>View Projects</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link
                to="/contact"
                className="rounded-full border border-[#957836]/60 px-5 py-2.5 text-xs font-medium tracking-[0.06em] text-[#1F1A16] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#957836] hover:bg-[#F2E7D8] sm:px-6 sm:py-3"
              >
                Book Consultation
              </Link>
            </div>
          </div>
        </div>

        {/* Floating Room Quick-Links Bar */}
        <div className="relative z-10 mx-auto mt-6 max-w-5xl rounded-xl border border-[#957836]/20 bg-[#FFFDF9] px-3 py-3 shadow-[0_8px_28px_rgba(31,26,22,0.07)] sm:px-6 sm:py-3.5 lg:-mt-8">
          <div className="grid grid-cols-2 gap-1 divide-[#957836]/20 sm:grid-cols-5 sm:gap-0 sm:divide-x">
            {roomCategories.map((item, idx) => {
              const Icon = item.icon;
              const isLast = idx === roomCategories.length - 1;
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`group flex flex-col items-center justify-center gap-1.5 rounded-lg px-2 py-2.5 text-center transition-colors duration-200 hover:bg-[#FBF4EC] ${
                    isLast
                      ? 'col-span-2 border-t border-[#957836]/15 pt-3 sm:col-span-1 sm:border-t-0 sm:pt-2.5'
                      : ''
                  }`}
                >
                  <Icon
                    className="h-5 w-5 stroke-[1.5] text-[#4A433B] transition-colors group-hover:text-[#957836]"
                    aria-hidden="true"
                  />
                  <span className="text-[13px] font-medium text-[#1F1A16] transition-colors group-hover:text-[#957836]">
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Featured Projects (4-Column Compact Gallery) */}
      <section className="mx-auto max-w-[1320px] px-5 py-10 md:px-10 md:py-12 lg:px-12">
        <Reveal>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-serif text-2xl font-medium text-[#1F1A16] md:text-3xl">
              Our Featured Projects
            </h2>
            <Link
              to="/projects"
              className="text-[13px] font-medium tracking-[0.04em] text-[#1F1A16] transition-colors hover:text-[#957836]"
            >
              View All Projects &rarr;
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.id} delay={index * 60}>
              <Link
                to={`/projects?category=${encodeURIComponent(project.category)}`}
                className="group block overflow-hidden rounded-xl border border-[#957836]/20 bg-[#FFFDF9] shadow-[0_2px_12px_rgba(31,26,22,0.03)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#957836]/45"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#F2E7D8]">
                  <img
                    src={project.src}
                    alt={project.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex items-center justify-between px-4 py-3.5">
                  <span className="font-serif text-[17px] font-medium text-[#1F1A16] transition-colors group-hover:text-[#957836]">
                    {project.roomType}
                  </span>
                  <span className="text-xs font-medium text-[#957836]">
                    {project.category}
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* About CASA + Studio Highlights 3-Column Split */}
      <section className="mx-auto max-w-[1320px] px-5 py-8 md:px-10 md:py-12 lg:px-12">
        <Reveal>
          <div className="grid items-center gap-7 rounded-2xl border border-[#957836]/20 bg-[#F4EAD9]/75 p-5 sm:p-7 lg:grid-cols-12 lg:gap-8 lg:p-8">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl bg-[#E8DAC6]">
                <img
                  src="/images/living-5.jpg"
                  alt="Bespoke living room interior with marble coffee table and warm armchairs"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#957836]">
                About CASA
              </p>
              <h2 className="mt-2 font-serif text-2xl leading-tight font-medium text-[#1F1A16] md:text-[2rem]">
                Creating Calm Spaces for Better Living
              </h2>
              <p className="mt-3 text-[14.5px] leading-[1.65] text-[#4A433B]">
                CASA Interior Studio crafts warm, balanced residences—uniting architectural layout, custom joinery, and thoughtful lighting into timeless homes.
              </p>
              <div className="mt-5">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#211B16] px-6 py-2.5 text-xs font-medium tracking-[0.06em] text-[#FBF4EC] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#957836]"
                >
                  <span>Read Studio Story</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>

            <div className="border-t border-[#957836]/20 pt-5 lg:col-span-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7">
              <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {studioHighlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.label} className="flex items-start gap-3">
                      <Icon
                        className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.6] text-[#957836]"
                        aria-hidden="true"
                      />
                      <span className="text-[13.5px] font-medium leading-snug text-[#1F1A16]">
                        {item.label}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Our Services (Compact 6-Card Grid, No Icons) */}
      <section className="mx-auto max-w-[1320px] px-5 py-8 md:px-10 md:py-12 lg:px-12">
        <Reveal>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-serif text-2xl font-medium text-[#1F1A16] md:text-3xl">
              Our Services
            </h2>
            <Link
              to="/services"
              className="text-[13px] font-medium tracking-[0.04em] text-[#1F1A16] transition-colors hover:text-[#957836]"
            >
              Explore All Services &rarr;
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.number} delay={index * 45}>
              <Link
                to="/services"
                className="group flex h-full flex-col justify-start rounded-xl border border-[#957836]/20 bg-[#F3E8DA] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#957836]/55 hover:bg-[#EFE1CE]"
              >
                <span className="text-xs font-semibold tracking-[0.2em] text-[#957836]">
                  {service.number}
                </span>
                <h3 className="mt-2 font-serif text-xl font-medium text-[#1F1A16] transition-colors group-hover:text-[#7A6028]">
                  {service.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.6] text-[#4A433B]">
                  {service.shortLine}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Warm Bronze Banner Strip */}
      <section className="mx-auto max-w-[1320px] px-5 py-6 md:px-10 md:py-8 lg:px-12">
        <Reveal>
          <div className="grid items-center overflow-hidden rounded-2xl bg-gradient-to-r from-[#7F643D] via-[#94774B] to-[#AC8F63] text-[#FBF4EC] md:grid-cols-12">
            <div className="p-7 sm:p-9 md:col-span-7 md:p-10">
              <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F4E6CE]">
                <span>Honoured at Building Bharat</span>
                <span aria-hidden="true">&middot;</span>
                <a
                  href={STUDIO_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {STUDIO_INFO.instagramCommunityLine}
                </a>
              </div>

              <h2 className="mt-3 font-serif text-3xl leading-tight font-medium text-[#FBF4EC] md:text-4xl">
                Start Your Residential Interior Project
              </h2>
              <p className="mt-2.5 max-w-lg text-[14.5px] leading-relaxed text-[#F5EAD8]">
                From spatial layouts and custom modular kitchens to complete turnkey execution tailored to your home.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#211B16] px-7 py-3 text-xs font-medium tracking-[0.06em] text-[#FBF4EC] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#14100D]"
                >
                  <span>Start a Project</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
                <Link
                  to="/about"
                  className="rounded-full border border-[#FBF4EC]/55 px-6 py-3 text-xs font-medium tracking-[0.06em] text-[#FBF4EC] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FBF4EC] hover:text-[#211B16]"
                >
                  View Recognition
                </Link>
              </div>
            </div>

            <div className="h-56 min-h-[220px] md:col-span-5 md:h-full md:min-h-[280px]">
              <img
                src="/images/living-1.jpg"
                alt="Contemporary living room with sculpted ring lighting"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </Reveal>
      </section>

      {/* What Our Clients Say (Infinite Moving Marquee) */}
      <section className="mx-auto max-w-[1320px] px-5 pt-8 pb-14 md:px-10 md:pt-12 md:pb-16 lg:px-12">
        <Reveal>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-serif text-2xl font-medium text-[#1F1A16] md:text-3xl">
              What Our Clients Say
            </h2>
            <Link
              to="/reviews"
              className="text-[13px] font-medium tracking-[0.04em] text-[#1F1A16] transition-colors hover:text-[#957836]"
            >
              All Reviews &rarr;
            </Link>
          </div>
        </Reveal>

        <ReviewGrid />
      </section>
    </>
  );
}
