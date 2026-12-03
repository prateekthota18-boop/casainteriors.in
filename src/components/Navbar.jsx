import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const headerClass =
    scrolled || menuOpen
      ? 'bg-[#FBF4EC]/98 backdrop-blur-md border-b border-[#957836]/25 shadow-[0_2px_18px_rgba(31,26,22,0.04)]'
      : 'bg-[#FBF4EC] border-b border-[#957836]/15';

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${headerClass}`}>
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 py-2.5 md:px-10 lg:px-12">
          <Link to="/" className="shrink-0 focus:outline-none" aria-label="CASA Interior Studio Home">
            <img
              src="/images/logo.jpg"
              alt="CASA Interior Studio"
              className="h-12 w-auto object-contain md:h-14"
            />
          </Link>

          <nav className="hidden items-center gap-6 xl:gap-8 lg:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative pb-1 text-[13px] font-medium tracking-[0.04em] transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#957836] ${
                    isActive
                      ? 'text-[#1F1A16] after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:bg-[#957836]'
                      : 'text-[#4E473F] hover:text-[#1F1A16]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center lg:flex">
            <Link
              to="/contact"
              className="rounded-full bg-[#211B16] px-6 py-2.5 text-xs font-medium tracking-[0.06em] text-[#FBF4EC] transition-colors duration-200 hover:bg-[#957836] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#957836]"
            >
              Book a Consultation &rarr;
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#1F1A16] transition-colors hover:bg-[#F3E8DA] hover:text-[#957836] lg:hidden"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5 stroke-[1.75]" /> : <Menu className="h-5 w-5 stroke-[1.75]" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-0 z-30 flex flex-col justify-between bg-[#FBF4EC] px-6 pt-24 pb-10 transition-opacity duration-300 lg:hidden ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <nav className="flex flex-col gap-5 border-t border-[#957836]/25 pt-7" aria-label="Mobile">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `font-serif text-3xl transition-colors ${
                  isActive ? 'text-[#957836]' : 'text-[#1F1A16] hover:text-[#957836]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-[#957836]/25 pt-6">
          <Link
            to="/contact"
            className="inline-block w-full rounded-full bg-[#211B16] py-3.5 text-center text-xs font-medium tracking-[0.08em] text-[#FBF4EC] transition-colors hover:bg-[#957836]"
          >
            Book a Consultation &rarr;
          </Link>
        </div>
      </div>
    </>
  );
}
