import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { buildWhatsAppUrl, STUDIO_INFO } from '../data/studio';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Contact', to: '/contact' },
];

export default function Footer() {
  const telHref = `tel:${STUDIO_INFO.phone.replace(/[^\d+]/g, '')}`;

  return (
    <footer className="border-t-2 border-[#957836]/55 bg-[#211B16] text-[#FBF4EC]">
      <div className="mx-auto max-w-[1320px] px-5 pt-9 pb-8 md:px-10 md:py-11 lg:px-12">
        {/* Top Cream Brand Bar (keeps logo.jpg seamless with no small sticker box) */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl bg-[#FBF4EC] px-5 py-4 text-[#1F1A16] sm:flex-row sm:items-center sm:px-7 sm:py-5">
          <div className="flex items-center gap-4 sm:gap-5">
            <Link to="/" aria-label="CASA Interior Studio" className="shrink-0">
              <img
                src="/images/logo.jpg"
                alt="CASA Interior Studio"
                className="h-12 w-auto object-contain sm:h-14"
              />
            </Link>
            <p className="max-w-sm text-[13px] leading-relaxed text-[#4A433B] sm:text-sm">
              Residential interior design studio focused on calm proportion, tactile materials, and spaces designed to be lived in.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#211B16] px-6 py-3 text-xs font-medium tracking-[0.06em] text-[#FBF4EC] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#957836] sm:w-auto"
          >
            <span>Book a Consultation</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        {/* Dark Espresso Structured Info Card */}
        <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-6 rounded-2xl border border-[#D2B475]/20 bg-[#2A221C] p-5 sm:p-7 md:grid-cols-12 md:gap-8">
          <div className="col-span-1 md:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D2B475]">
              Quick Links
            </p>
            <ul className="mt-3.5 grid grid-cols-1 gap-y-2 text-[13.5px] sm:grid-cols-2 sm:gap-x-4 sm:gap-y-2.5">
              {quickLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="font-medium text-[#F5ECE0] transition-colors duration-200 hover:text-[#D2B475]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 md:order-3 md:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D2B475]">
              Connect
            </p>
            <div className="mt-3.5 space-y-2.5 text-[13.5px]">
              <a
                href={STUDIO_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-1 font-medium text-[#F5ECE0] transition-colors hover:text-[#D2B475]"
              >
                <span className="truncate">{STUDIO_INFO.instagramHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#D2B475]" aria-hidden="true" />
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="block font-medium text-[#D9CBB8] transition-colors hover:text-[#D2B475]"
              >
                WhatsApp Studio &rarr;
              </a>
              <p className="text-xs text-[#BFB09B]">
                {STUDIO_INFO.instagramCommunityLine}
              </p>
            </div>
          </div>

          <div className="col-span-2 border-t border-[#D2B475]/15 pt-5 md:order-2 md:col-span-5 md:border-t-0 md:border-x md:border-[#D2B475]/15 md:px-8 md:pt-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D2B475]">
              Studio Contact
            </p>
            <ul className="mt-3.5 space-y-2.5 text-[13.5px] text-[#F5ECE0]">
              <li>
                <a
                  href={telHref}
                  className="inline-flex items-center gap-2.5 font-medium transition-colors hover:text-[#D2B475]"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#D2B475]" aria-hidden="true" />
                  <span>{STUDIO_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="inline-flex items-center gap-2.5 font-medium break-all transition-colors hover:text-[#D2B475]"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#D2B475]" aria-hidden="true" />
                  <span>{STUDIO_INFO.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-[#D9CBB8]">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D2B475]" aria-hidden="true" />
                <span>{STUDIO_INFO.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar (padded clear of floating WhatsApp button) */}
        <div className="mt-6 flex flex-col items-start justify-between gap-2 pr-14 text-xs text-[#BFB09B] sm:flex-row sm:items-center sm:pr-36">
          <p className="font-medium text-[#F5ECE0]">© 2026 CASA Interior Studio</p>
          <p className="uppercase tracking-[0.16em]">Residential Interior Design</p>
        </div>
      </div>
    </footer>
  );
}
