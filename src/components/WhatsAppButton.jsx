import { buildWhatsAppUrl } from '../data/studio';

export default function WhatsAppButton() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message CASA Interior Studio on WhatsApp"
      className="group fixed right-4 bottom-4 z-20 flex h-12 w-12 items-center justify-center gap-2 rounded-full border border-[#D2B475]/75 bg-[#211B16] text-[#FBF4EC] shadow-[0_4px_18px_rgba(0,0,0,0.28)] transition-all duration-200 hover:bg-[#957836] sm:right-6 sm:bottom-6 sm:h-auto sm:w-auto sm:px-4 sm:py-2.5 md:right-7 md:bottom-7"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-5 w-5 shrink-0 text-[#D2B475] transition-colors duration-200 group-hover:text-[#FBF4EC] sm:h-4 sm:w-4"
        aria-hidden="true"
      >
        <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.141 5.266-1.375c1.469.797 3.109 1.219 4.766 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.453 1.344-2 1.422-.516.078-1.156.109-1.875-.125-.438-.141-.984-.328-1.703-.641-2.984-1.297-4.938-4.313-5.094-4.516-.141-.203-1.219-1.625-1.219-3.094 0-1.469.766-2.188 1.047-2.484.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.531.25.609.859 2.109.938 2.266.078.156.125.344.031.547-.109.203-.156.328-.313.516-.156.188-.328.406-.469.547-.156.156-.328.328-.141.641.188.313.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.609 1.609.313.156.5.125.688-.078.188-.203.781-.906.984-1.219.203-.313.406-.266.688-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
      </svg>
      <span className="hidden text-xs font-medium tracking-[0.06em] sm:inline">WhatsApp</span>
    </a>
  );
}
