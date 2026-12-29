import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { WeboinLogo } from './WeboinBrandMarks';
import { SERVICES } from '../data/weboinData';

interface HeaderProps {
  onSelectService: (index: number) => void;
  onOpenInquiry: (preselectedService?: string) => void;
}

export function Header({ onSelectService, onOpenInquiry }: HeaderProps) {
  const [openMenu, setOpenMenu] = useState<'services' | 'portfolio' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const scrollTo = (id: string) => {
    setOpenMenu(null);
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-3 left-0 right-0 z-40 px-4 sm:px-6" ref={navRef}>
      <nav
        aria-label="Primary"
        className="animate-header-enter mx-auto flex h-[62px] max-w-[1260px] items-center justify-between gap-6 rounded-2xl bg-white/95 px-5 sm:px-7 shadow-[0_8px_30px_rgba(13,33,89,0.08)] ring-1 ring-[#E4ECFA] backdrop-blur-md"
      >
        {/* Zone 1: Brand mark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D2159] rounded"
          aria-label="Weboin Home"
        >
          <WeboinLogo className="h-[26px]" />
        </a>

        {/* Zone 2: Desktop nav links matching weboin.com */}
        <div className="hidden lg:flex items-center gap-1 text-[14px] font-medium text-[#2A3347]">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="rounded-lg bg-[#EEF2F9] px-3.5 py-2 text-[#0D2159] font-semibold whitespace-nowrap shrink-0 transition-colors hover:bg-[#E2E9F6]"
          >
            Home
          </a>

          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('about');
            }}
            className="rounded-lg px-3.5 py-2 whitespace-nowrap shrink-0 transition-colors hover:text-[#0D2159] hover:bg-[#F5F8FD]"
          >
            About
          </a>

          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'services' ? null : 'services')}
              aria-expanded={openMenu === 'services'}
              className="inline-flex items-center gap-1 rounded-lg px-3.5 py-2 whitespace-nowrap shrink-0 transition-colors hover:text-[#0D2159] hover:bg-[#F5F8FD] cursor-pointer"
            >
              Our Services
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  openMenu === 'services' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openMenu === 'services' && (
              <div className="animate-dropdown-pop absolute left-0 top-full mt-2 w-[480px] rounded-2xl bg-white p-2 shadow-[0_20px_50px_rgba(13,33,89,0.14)] ring-1 ring-[#E4ECFA]">
                <div className="grid grid-flow-col grid-cols-2 grid-rows-5 gap-x-2 gap-y-0.5">
                  {SERVICES.map((svc, idx) => (
                    <button
                      key={svc.id}
                      type="button"
                      onClick={() => {
                        onSelectService(idx);
                        scrollTo('services');
                      }}
                      className="flex items-center rounded-xl px-3 py-2 text-left text-sm text-[#1E293B] transition-colors hover:bg-[#F0F5FC] hover:text-[#0D2159] cursor-pointer"
                    >
                      <span className="font-medium">{svc.title}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'portfolio' ? null : 'portfolio')}
              aria-expanded={openMenu === 'portfolio'}
              className="inline-flex items-center gap-1 rounded-lg px-3.5 py-2 whitespace-nowrap shrink-0 transition-colors hover:text-[#0D2159] hover:bg-[#F5F8FD] cursor-pointer"
            >
              Portfolio
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  openMenu === 'portfolio' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openMenu === 'portfolio' && (
              <div className="animate-dropdown-pop absolute left-0 top-full mt-2 w-[220px] rounded-2xl bg-white p-2 shadow-[0_20px_50px_rgba(13,33,89,0.14)] ring-1 ring-[#E4ECFA]">
                <button
                  type="button"
                  onClick={() => scrollTo('customers')}
                  className="w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-[#1E293B] hover:bg-[#F0F5FC] hover:text-[#0D2159] cursor-pointer"
                >
                  Happy Customers
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo('case-studies')}
                  className="w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-[#1E293B] hover:bg-[#F0F5FC] hover:text-[#0D2159] cursor-pointer"
                >
                  Case Studies
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo('testimonials')}
                  className="w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-[#1E293B] hover:bg-[#F0F5FC] hover:text-[#0D2159] cursor-pointer"
                >
                  Client Reviews
                </button>
              </div>
            )}
          </div>

          <a
            href="#blogs"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('blogs');
            }}
            className="rounded-lg px-3.5 py-2 whitespace-nowrap shrink-0 transition-colors hover:text-[#0D2159] hover:bg-[#F5F8FD]"
          >
            Blogs
          </a>

          <button
            type="button"
            onClick={() => onOpenInquiry()}
            className="rounded-lg px-3.5 py-2 whitespace-nowrap shrink-0 transition-colors hover:text-[#0D2159] hover:bg-[#F5F8FD] cursor-pointer"
          >
            Contact
          </button>

          <a
            href="#footer"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('footer');
            }}
            className="rounded-lg px-3.5 py-2 whitespace-nowrap shrink-0 transition-colors hover:text-[#0D2159] hover:bg-[#F5F8FD]"
          >
            Careers
          </a>
        </div>

        {/* Spacer / Mobile Menu Trigger */}
        <div className="flex items-center shrink-0">
          <div className="hidden lg:block w-[110px]" aria-hidden="true" />
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-xl text-[#0D2159] hover:bg-[#F0F5FC] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="animate-dropdown-pop mx-auto mt-2 max-w-[1260px] rounded-2xl bg-white p-4 shadow-[0_20px_50px_rgba(13,33,89,0.16)] ring-1 ring-[#E4ECFA] lg:hidden">
          <div className="flex flex-col gap-1 text-[15px] font-medium text-[#1E293B]">
            <button
              type="button"
              onClick={() => scrollTo('top')}
              className="rounded-xl bg-[#EEF2F9] px-4 py-3 text-left font-semibold text-[#0D2159]"
            >
              Home
            </button>
            <button type="button" onClick={() => scrollTo('about')} className="rounded-xl px-4 py-3 text-left hover:bg-[#F5F8FD]">
              About
            </button>
            <button type="button" onClick={() => scrollTo('services')} className="rounded-xl px-4 py-3 text-left hover:bg-[#F5F8FD]">
              Our Services
            </button>
            <button type="button" onClick={() => scrollTo('case-studies')} className="rounded-xl px-4 py-3 text-left hover:bg-[#F5F8FD]">
              Portfolio
            </button>
            <button type="button" onClick={() => scrollTo('blogs')} className="rounded-xl px-4 py-3 text-left hover:bg-[#F5F8FD]">
              Blogs
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenInquiry();
              }}
              className="mt-2 rounded-xl bg-[#0D2159] px-4 py-3 text-center font-semibold text-white"
            >
              Get started
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
