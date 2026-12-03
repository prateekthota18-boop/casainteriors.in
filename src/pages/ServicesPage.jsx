import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import Reveal from '../components/Reveal';
import { processSteps, services } from '../data/services';

export default function ServicesPage() {
  return (
    <>
      <PageMeta
        title="Services — CASA Interior Studio | Interior Design Studio"
        description="Residential interior design, living and bedroom design, modular kitchens, wardrobes, lighting and false ceiling, and turnkey execution by CASA Interior Studio, an interior design studio."
      />

      <div className="mx-auto max-w-[1320px] px-5 pt-28 pb-16 md:px-10 md:pt-32 md:pb-20 lg:px-12">
        <Reveal>
          <div className="border-b border-[#957836]/25 pb-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#957836]">
              Capabilities
            </p>
            <div className="mt-2.5 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <h1 className="font-serif text-4xl font-medium text-[#1F1A16] md:text-5xl">
                Services
              </h1>
              <p className="max-w-md text-sm leading-relaxed text-[#4E473F]">
                From spatial architecture to lighting and joinery, every commission is guided with singular attention.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Alternating Left / Right Services */}
        <div className="divide-y divide-[#957836]/20">
          {services.map((service, index) => {
            const imageOnRight = index % 2 === 1;
            return (
              <Reveal key={service.number}>
                <section className="grid items-center gap-8 py-10 md:grid-cols-12 md:gap-12 md:py-12">
                  <div
                    className={`overflow-hidden rounded-2xl bg-[#F2E7D8] md:col-span-6 ${
                      imageOnRight ? 'md:order-2' : 'md:order-1'
                    }`}
                  >
                    <div className="group aspect-[16/10] overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>

                  <div
                    className={`md:col-span-6 ${
                      imageOnRight ? 'md:order-1' : 'md:order-2'
                    }`}
                  >
                    <p className="text-xs font-semibold tracking-[0.22em] text-[#957836]">
                      {service.number}
                    </p>
                    <h2 className="mt-2 font-serif text-2xl leading-tight font-medium text-[#1F1A16] md:text-3xl">
                      {service.title}
                    </h2>
                    <div className="my-4 h-px w-12 bg-[#957836]/60" />
                    <p className="text-sm leading-relaxed text-[#4E473F]">
                      {service.description}
                    </p>
                  </div>
                </section>
              </Reveal>
            );
          })}
        </div>

        {/* 4-Step Process */}
        <section className="mt-6 border-t border-[#957836]/25 pt-12">
          <Reveal>
            <div className="mb-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#957836]">
                Methodology
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#1F1A16] md:text-4xl">
                Our Process
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <Reveal key={step.number} delay={index * 70}>
                <div className="h-full rounded-xl border border-[#957836]/20 bg-[#F3E8DA] p-6">
                  <p className="text-xs font-semibold tracking-[0.2em] text-[#957836]">
                    {step.number}
                  </p>
                  <h3 className="mt-3 font-serif text-2xl font-medium text-[#1F1A16]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4E473F]">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={140}>
            <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#957836]/20 bg-[#FFFDF9] p-6 sm:flex-row sm:items-center sm:p-8">
              <p className="font-serif text-2xl font-medium text-[#1F1A16]">
                Planning a home or single-room transformation?
              </p>
              <Link
                to="/contact"
                className="shrink-0 rounded-full bg-[#211B16] px-7 py-3 text-xs font-medium tracking-[0.06em] text-[#FBF4EC] transition-colors duration-200 hover:bg-[#957836]"
              >
                Book a Consultation &rarr;
              </Link>
            </div>
          </Reveal>
        </section>
      </div>
    </>
  );
}
