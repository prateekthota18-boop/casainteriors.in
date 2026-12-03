import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import Reveal from '../components/Reveal';
import ReviewGrid from '../components/ReviewGrid';

export default function ReviewsPage() {
  return (
    <>
      <PageMeta
        title="Reviews — CASA Interior Studio | Interior Design Studio"
        description="Client reflections and experiences with CASA Interior Studio, an interior design studio crafting calm residential interiors."
      />

      <div className="mx-auto max-w-[1320px] px-5 pt-28 pb-16 md:px-10 md:pt-32 md:pb-20 lg:px-12">
        <Reveal>
          <div className="border-b border-[#957836]/25 pb-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#957836]">
              Testimonials
            </p>
            <div className="mt-2.5 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <h1 className="font-serif text-4xl font-medium text-[#1F1A16] md:text-5xl">
                Words from Clients
              </h1>
              <p className="max-w-md text-sm leading-relaxed text-[#4E473F]">
                Reflections from homeowners whose residences we have had the privilege to shape.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 md:mt-12">
          <ReviewGrid />
        </div>

        <Reveal delay={100}>
          <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#957836]/20 bg-[#FFFDF9] p-6 sm:flex-row sm:items-center sm:p-8">
            <p className="font-serif text-2xl font-medium text-[#1F1A16]">
              Ready to begin your own space?
            </p>
            <Link
              to="/contact"
              className="shrink-0 rounded-full bg-[#211B16] px-7 py-3 text-xs font-medium tracking-[0.06em] text-[#FBF4EC] transition-colors duration-200 hover:bg-[#957836]"
            >
              Book a Consultation &rarr;
            </Link>
          </div>
        </Reveal>
      </div>
    </>
  );
}
