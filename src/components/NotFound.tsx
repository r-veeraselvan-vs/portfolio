import { ArrowLeft } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

export function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] px-4 text-center">
      <span className="peacock-gradient mb-6 flex h-14 w-14 items-center justify-center rounded-2xl text-lg font-bold text-white shadow-md">
        {PERSONAL_INFO.initials}
      </span>
      <p className="text-sm font-semibold uppercase tracking-widest text-[#008C95]">
        404 — Page Not Found
      </p>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#073B4C] sm:text-4xl">
        This page could not be found
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#073B4C]/75">
        The link you followed may be outdated or incorrect. Return to the main portfolio to explore projects, experience, and contact details.
      </p>
      <a
        href="/"
        className="peacock-gradient mt-7 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-md transition-all hover:opacity-95"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Portfolio</span>
      </a>
    </div>
  );
}
