import { buildWhatsAppUrl } from '../data/studio';

export default function WhatsAppButton() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message CASA Interior Studio on WhatsApp"
      className="group fixed right-4 bottom-4 z-20 flex h-12 w-12 items-center justify-center gap-2 rounded-full border border-[#957836]/50 bg-[#211B16] text-[#FBF4EC] shadow-md transition-all duration-200 hover:bg-[#957836] sm:right-6 sm:bottom-6 sm:h-auto sm:w-auto sm:px-4 sm:py-2.5 md:right-7 md:bottom-7"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 shrink-0 text-[#D2B475] transition-colors duration-200 group-hover:text-[#FBF4EC]"
        aria-hidden="true"
      >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
      <span className="hidden text-xs font-medium tracking-[0.06em] sm:inline">WhatsApp</span>
    </a>
  );
}
