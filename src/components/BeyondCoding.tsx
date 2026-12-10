import { motion } from 'framer-motion';
import {
  Smartphone,
  Gamepad2,
  Palette,
  BrainCircuit,
  Cloud,
  Workflow,
  ExternalLink,
} from 'lucide-react';
import { INTERESTS, type InterestItem } from '../data/portfolio';

const INTEREST_ICONS: Record<InterestItem['iconName'], typeof Smartphone> = {
  Smartphone,
  Gamepad2,
  Palette,
  BrainCircuit,
  Cloud,
  Workflow,
};

export function BeyondCoding() {
  return (
    <section id="interests" className="bg-[#F8FAFC] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full bg-[#008C95]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#005F73]">
            Interests &amp; Personal Development
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#073B4C] sm:text-4xl">
            Beyond Coding
          </h2>
          <p className="mt-3 text-base text-[#073B4C]/75">
            Areas of curiosity and personal growth that inspire my creativity and continuous learning.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INTERESTS.map((interest, idx) => {
            const Icon = INTEREST_ICONS[interest.iconName];
            return (
              <motion.article
                key={interest.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="flex flex-col justify-between rounded-2xl border border-[#005F73]/12 bg-white p-6 peacock-shadow transition-all hover:-translate-y-1 hover:border-[#008C95]/35"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#008C95]/10 text-[#005F73]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#073B4C]">
                    {interest.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#073B4C]/80">
                    {interest.description}
                  </p>
                </div>

                {interest.featuredLink && (
                  <div className="mt-5 pt-4 border-t border-[#005F73]/8">
                    <a
                      href={interest.featuredLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#008C95] hover:text-[#005F73] hover:underline"
                    >
                      <span>{interest.featuredLink.label}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
