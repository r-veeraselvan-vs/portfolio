import { motion } from 'framer-motion';
import { Briefcase, ExternalLink, CheckCircle2, Compass } from 'lucide-react';
import { EXPERIENCES, CONTINUOUS_LEARNING } from '../data/portfolio';

export function Experience() {
  return (
    <section id="experience" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full bg-[#008C95]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#005F73]">
            Career Journey
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#073B4C] sm:text-4xl">
            Professional Experience
          </h2>
          <p className="mt-3 text-base text-[#073B4C]/75">
            Building production web applications, client platforms, and modern software suites since November 2022.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative mt-12 space-y-8 before:absolute before:left-5 before:top-3 before:bottom-3 before:w-0.5 before:bg-gradient-to-b before:from-[#005F73] before:via-[#008C95] before:to-[#20B2AA]/30 sm:before:left-6">
          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative pl-14 sm:pl-16"
            >
              {/* Timeline Node */}
              <div
                className={`absolute left-1.5 top-5 flex h-8 w-8 items-center justify-center rounded-full border-4 border-white shadow-sm sm:left-2 ${
                  exp.isCurrent
                    ? 'peacock-gradient text-white'
                    : 'bg-[#F8FAFC] text-[#005F73] ring-2 ring-[#008C95]/30'
                }`}
              >
                <Briefcase className="h-3.5 w-3.5" />
              </div>

              <div
                className={`rounded-2xl border p-6 transition-all sm:p-7 ${
                  exp.isCurrent
                    ? 'peacock-shadow border-[#008C95]/30 bg-gradient-to-br from-white to-[#F8FAFC]'
                    : 'border-[#005F73]/12 bg-white hover:border-[#008C95]/25'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-xl font-bold text-[#073B4C]">
                        {exp.company}
                      </h3>
                      {exp.isCurrent ? (
                        <span className="peacock-gradient inline-flex items-center rounded-full px-3 py-0.5 text-xs font-semibold text-white">
                          Current Role
                        </span>
                      ) : (
                        <span className="inline-flex items-center rounded-full bg-[#F8FAFC] px-3 py-0.5 text-xs font-medium text-[#073B4C]/70 border border-[#005F73]/10">
                          Previous Experience
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-base font-semibold text-[#008C95]">
                      {exp.role}
                      {exp.location ? ` • ${exp.location}` : ''}
                    </p>
                  </div>

                  <div className="flex flex-col items-start sm:items-end gap-1.5">
                    <span className="rounded-lg bg-[#005F73]/8 px-3 py-1 text-xs font-semibold text-[#005F73]">
                      {exp.period}
                    </span>
                    {exp.companyUrl && (
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#008C95] hover:text-[#005F73] hover:underline"
                      >
                        <span>{exp.companyUrl.replace('https://', '').replace(/\/$/, '')}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#073B4C]/80 sm:text-base">
                  {exp.summary}
                </p>

                <ul className="mt-4 space-y-2">
                  {exp.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#073B4C]/80"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#20B2AA]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Continuous Learning & Technology Exploration */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mt-14 rounded-3xl border border-[#008C95]/20 bg-[#F8FAFC] p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="peacock-gradient flex h-11 w-11 items-center justify-center rounded-xl text-white">
                <Compass className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-[#073B4C]">
                  Continuous Learning &amp; Technology Exploration
                </h3>
                <p className="text-sm text-[#073B4C]/70">
                  Additional learning and technical development areas explored during current employment
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {CONTINUOUS_LEARNING.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-[#005F73]/12 bg-white p-5 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-display text-lg font-bold text-[#005F73]">
                    {item.name}
                  </h4>
                  <span className="rounded-full bg-[#20B2AA]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#005F73]">
                    Exploring
                  </span>
                </div>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#008C95]">
                  {item.category}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#073B4C]/80">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
