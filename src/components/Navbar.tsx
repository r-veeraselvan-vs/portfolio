import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolio';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#005F73]/10 shadow-sm'
          : 'bg-white/90 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#008C95] rounded-lg"
        >
          <span className="peacock-gradient flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold tracking-wider text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
            {PERSONAL_INFO.initials}
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-[#073B4C] sm:inline-block">
            {PERSONAL_INFO.name}
          </span>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-[#073B4C]/80 transition-colors hover:bg-[#F8FAFC] hover:text-[#005F73] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#008C95]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a
            href="#contact"
            className="peacock-gradient inline-flex items-center rounded-xl px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-95 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#008C95] focus-visible:ring-offset-2"
          >
            Get in Touch
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex items-center justify-center rounded-lg p-2 text-[#073B4C] hover:bg-[#F8FAFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#008C95] md:hidden"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="border-t border-[#005F73]/10 bg-white px-4 pb-5 pt-3 shadow-lg md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-lg px-3.5 py-2.5 text-base font-medium text-[#073B4C] hover:bg-[#F8FAFC] hover:text-[#005F73]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 pt-3 border-t border-[#005F73]/10">
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="peacock-gradient block w-full rounded-xl px-4 py-2.5 text-center text-sm font-semibold text-white"
            >
              Get in Touch
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
