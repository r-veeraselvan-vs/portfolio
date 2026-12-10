import { Mail } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolio';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#005F73]/10 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="peacock-gradient flex h-9 w-9 items-center justify-center rounded-xl text-xs font-bold text-white">
                {PERSONAL_INFO.initials}
              </span>
              <div>
                <p className="font-display text-base font-bold text-[#073B4C]">
                  {PERSONAL_INFO.name}
                </p>
                <p className="text-xs font-medium text-[#008C95]">
                  {PERSONAL_INFO.title}
                </p>
              </div>
            </div>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#073B4C]/75 transition-colors hover:text-[#005F73]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="inline-flex items-center gap-2 rounded-xl border border-[#005F73]/15 bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-[#005F73] transition-colors hover:border-[#008C95] hover:bg-white"
          >
            <Mail className="h-3.5 w-3.5 text-[#008C95]" />
            <span>{PERSONAL_INFO.email}</span>
          </a>
        </div>

        <div className="mt-8 border-t border-[#005F73]/10 pt-6 flex flex-col items-center justify-between gap-2 text-xs text-[#073B4C]/60 sm:flex-row">
          <p>
            &copy; {currentYear} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          <p>{PERSONAL_INFO.qualification}</p>
        </div>
      </div>
    </footer>
  );
}
