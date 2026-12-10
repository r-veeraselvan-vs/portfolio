import { motion } from 'framer-motion';
import {
  Code2,
  Server,
  Database,
  Wrench,
  Cloud,
  BarChart3,
  Sparkles,
} from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolio';

const CATEGORY_ICONS: Record<SkillCategory['iconName'], typeof Code2> = {
  Code2,
  Server,
  Database,
  Wrench,
  Cloud,
  BarChart3,
  Sparkles,
};

const BADGE_STYLES: Record<SkillCategory['badgeType'], { label: string; className: string }> = {
  core: {
    label: 'Professional & Project Stack',
    className: 'bg-[#005F73]/10 text-[#005F73]',
  },
  learning: {
    label: 'Learning & Exploring',
    className: 'bg-[#00B4D8]/12 text-[#005F73]',
  },
  interest: {
    label: 'Interest Area',
    className: 'bg-[#20B2AA]/14 text-[#005F73]',
  },
};

export function Skills() {
  return (
    <section id="skills" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full bg-[#008C95]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#005F73]">
            Capabilities
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#073B4C] sm:text-4xl">
            Skills &amp; Technologies
          </h2>
          <p className="mt-3 text-base text-[#073B4C]/75">
            Organized into core development technologies, active learning tools, and personal areas of exploration.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.iconName];
            const badge = BADGE_STYLES[category.badgeType];
            const isWide = category.id === 'additional-interests';

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className={`rounded-2xl border border-[#005F73]/12 bg-[#F8FAFC]/60 p-6 transition-all hover:border-[#008C95]/30 hover:bg-white hover:shadow-md ${
                  isWide ? 'sm:col-span-2 lg:col-span-3' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="peacock-gradient flex h-10 w-10 items-center justify-center rounded-xl text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#073B4C]">
                        {category.title}
                      </h3>
                      <p className="text-xs text-[#073B4C]/65">{category.subtitle}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-3">
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badge.className}`}
                  >
                    {badge.label}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-xl border border-[#005F73]/12 bg-white px-3 py-1.5 text-xs font-semibold text-[#073B4C] shadow-2xs transition-colors hover:border-[#008C95]/40 hover:text-[#005F73]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
