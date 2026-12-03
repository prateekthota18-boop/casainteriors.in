import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function Lightbox({ items, activeIndex, onClose, onPrev, onNext }) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrev();
      if (event.key === 'ArrowRight') onNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen) return null;

  const current = items[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${current.roomType} image viewer`}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#1A1917]/96 px-4 py-6 text-[#FBF4EC] md:px-10 md:py-8"
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#FBF4EC]/75">
          {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#FBF4EC]/25 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FBF4EC] transition-colors hover:border-[#957836] hover:text-[#957836]"
        >
          <span>Close</span>
          <X className="h-3.5 w-3.5 stroke-[1.75]" />
        </button>
      </div>

      <div
        className="relative mx-auto flex max-h-[76vh] w-full max-w-6xl items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous project image"
          className="absolute left-3 z-10 hidden h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#FBF4EC]/30 bg-[#1A1917]/80 text-[#FBF4EC] transition-colors hover:border-[#957836] hover:text-[#957836] md:flex xl:-left-14"
        >
          <ChevronLeft className="h-5 w-5 stroke-[1.5]" />
        </button>

        <img
          src={current.src}
          alt={current.alt}
          className="max-h-[72vh] w-auto max-w-full rounded-lg object-contain"
        />

        <button
          type="button"
          onClick={onNext}
          aria-label="Next project image"
          className="absolute right-3 z-10 hidden h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#FBF4EC]/30 bg-[#1A1917]/80 text-[#FBF4EC] transition-colors hover:border-[#957836] hover:text-[#957836] md:flex xl:-right-14"
        >
          <ChevronRight className="h-5 w-5 stroke-[1.5]" />
        </button>
      </div>

      <div
        className="mx-auto flex w-full max-w-6xl items-center justify-between border-t border-[#FBF4EC]/15 pt-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <p className="font-serif text-2xl font-medium text-[#FBF4EC]">{current.roomType}</p>
          <p className="mt-0.5 text-[11px] uppercase tracking-[0.2em] text-[#D2B475]">
            {current.category}
          </p>
        </div>
        <div className="flex items-center gap-2.5 md:hidden">
          <button
            type="button"
            onClick={onPrev}
            className="rounded-full border border-[#FBF4EC]/30 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em]"
          >
            Prev
          </button>
          <button
            type="button"
            onClick={onNext}
            className="rounded-full border border-[#FBF4EC]/30 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em]"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
