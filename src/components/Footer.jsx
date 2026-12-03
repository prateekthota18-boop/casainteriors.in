import { Link } from 'react-router-dom';
import { STUDIO_INFO } from '../data/studio';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Contact', to: '/contact' },
];

export default function Footer() {
  return (
    <footer className="bg-[#211B16] text-[#FBF4EC]">
      <div className="mx-auto max-w-[1320px] px-5 py-12 md:px-10 md:py-14 lg:px-12">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-12 md:gap-8">
          <div className="sm:col-span-2 md:col-span-4">
            <Link
              to="/"
              aria-label="CASA Interior Studio"
              className="inline-block rounded-lg bg-[#FBF4EC] px-3 py-2"
            >
              <img
                src="/images/logo.jpg"
                alt="CASA Interior Studio"
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#E2D6C5]">
              Residential interior design studio focused on calm proportion, tactile materials, and spaces designed to be lived in.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D2B475]">
              Quick Links
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {quickLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[#E8DDD0] transition-colors duration-200 hover:text-[#D2B475]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D2B475]">
              Studio Contact
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E8DDD0]">
              <li>{STUDIO_INFO.phone}</li>
              <li>{STUDIO_INFO.email}</li>
              <li>{STUDIO_INFO.address}</li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D2B475]">
              Connect
            </p>
            <div className="mt-4 space-y-2.5 text-sm">
              <a
                href={STUDIO_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-col text-[#FBF4EC] transition-colors hover:text-[#D2B475]"
              >
                <span className="text-[#C8BBA9]">Instagram</span>
                <span className="font-medium">{STUDIO_INFO.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#FBF4EC]/15 pt-6 text-xs text-[#C8BBA9] sm:flex-row sm:items-center">
          <p>© 2026 CASA Interior Studio</p>
          <p className="uppercase tracking-[0.18em]">Residential Interior Design</p>
        </div>
      </div>
    </footer>
  );
}
