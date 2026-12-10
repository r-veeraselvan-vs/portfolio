import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Building2, Sparkles } from 'lucide-react';
import { ABOUT_INFO, PERSONAL_INFO } from '../data/portfolio';

const HIGHLIGHT_ICONS = [GraduationCap, Briefcase, Building2, Sparkles];

export function About() {
  return (
    <section id="about" className="bg-[#F8FAFC] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="grid items-center gap-12 lg:grid-cols-12"
        >
          {/* Portrait & Quick Card */}
          <div className="lg:col-span-4">
            <div className="peacock-shadow overflow-hidden rounded-3xl border border-[#005F73]/12 bg-white p-6 text-center">
              <div className="mx-auto mb-5 h-44 w-44 overflow-hidden rounded-2xl border-2 border-[#008C95]/20 bg-[#F8FAFC]">
                <img
                  src={PERSONAL_INFO.profileImage}
                  alt={PERSONAL_INFO.name}
                  loading="lazy"
                  width={176}
                  height={176}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <h3 className="font-display text-lg font-bold text-[#073B4C]">
                {PERSONAL_INFO.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#008C95]">
                {PERSONAL_INFO.qualification}
              </p>
              <p className="mt-2 text-xs text-[#073B4C]/70">
                {PERSONAL_INFO.title} • {PERSONAL_INFO.currentCompany.name}
              </p>
            </div>
          </div>

          {/* About Narrative */}
          <div className="lg:col-span-8">
            <span className="inline-block rounded-full bg-[#008C95]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#005F73]">
              About Me
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#073B4C] sm:text-4xl">
              {ABOUT_INFO.heading}
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#073B4C]/80">
              {ABOUT_INFO.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {ABOUT_INFO.highlights.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-3.5 rounded-2xl border border-[#005F73]/10 bg-white p-4 shadow-xs"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#008C95]/10 text-[#005F73]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-[#073B4C]/60">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-[#073B4C]">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
