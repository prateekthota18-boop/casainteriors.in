import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Lightbox from '../components/Lightbox';
import PageMeta from '../components/PageMeta';
import Reveal from '../components/Reveal';
import { PROJECT_CATEGORIES, projects } from '../data/projects';

export default function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialParam = searchParams.get('category');
  const validInitial = PROJECT_CATEGORIES.includes(initialParam) ? initialParam : 'All';

  const [activeCategory, setActiveCategory] = useState(validInitial);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    const param = searchParams.get('category');
    if (param && PROJECT_CATEGORIES.includes(param)) {
      setActiveCategory(param);
    } else if (!param) {
      setActiveCategory('All');
    }
  }, [searchParams]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setLightboxIndex(null);
    if (category === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  const handlePrev = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredProjects.length) % filteredProjects.length
    );
  };

  const handleNext = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredProjects.length
    );
  };

  return (
    <>
      <PageMeta
        title="Projects — CASA Interior Studio | Interior Design Studio"
        description="Explore selected residential design visualisations and projects by CASA Interior Studio, an interior design studio creating calm living, bedroom, kitchen, and dining spaces."
      />

      <div className="mx-auto max-w-[1320px] px-5 pt-28 pb-16 md:px-10 md:pt-32 md:pb-20 lg:px-12">
        <Reveal>
          <div className="border-b border-[#957836]/25 pb-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#957836]">
              Portfolio
            </p>
            <div className="mt-2.5 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <h1 className="font-serif text-4xl font-medium text-[#1F1A16] md:text-5xl">
                Projects
              </h1>
              <p className="max-w-md text-sm leading-relaxed text-[#4E473F]">
                Selected design visualisations and projects.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Category Filter */}
        <div
          className="mt-6 flex flex-wrap items-center gap-2.5 border-b border-[#957836]/20 pb-5"
          role="tablist"
          aria-label="Filter projects by room type"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category)}
                className={`cursor-pointer rounded-full px-5 py-2 text-xs font-medium tracking-[0.06em] transition-colors duration-200 ${
                  isActive
                    ? 'bg-[#211B16] text-[#FBF4EC]'
                    : 'border border-[#957836]/30 bg-[#FFFDF9] text-[#4E473F] hover:border-[#957836] hover:text-[#1F1A16]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Filterable Project Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <Reveal key={`${activeCategory}-${project.id}`} delay={(index % 3) * 60}>
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="group block w-full cursor-pointer overflow-hidden rounded-xl border border-[#957836]/20 bg-[#FFFDF9] text-left shadow-[0_2px_10px_rgba(31,26,22,0.03)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#957836]"
                aria-label={`View ${project.roomType} in full screen`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F2E7D8]">
                  <img
                    src={project.src}
                    alt={project.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-[#1F1A16]/70 via-transparent to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#FBF4EC]/85">
                        {project.category}
                      </p>
                      <p className="mt-0.5 font-serif text-xl font-medium text-[#FBF4EC]">
                        {project.roomType}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between px-4 py-3.5">
                  <span className="font-serif text-lg font-medium text-[#1F1A16] transition-colors group-hover:text-[#957836]">
                    {project.roomType}
                  </span>
                  <span className="text-xs font-medium text-[#957836]">
                    {project.category}
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <Lightbox
        items={filteredProjects}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </>
  );
}
