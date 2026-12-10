import { motion } from 'framer-motion';
import { GraduationCap, Award } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';

export function Education() {
  return (
    <section id="education" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full bg-[#008C95]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#005F73]">
            Academic Background
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#073B4C] sm:text-4xl">
            Education
          </h2>
          <p className="mt-3 text-base text-[#073B4C]/75">
            Formal academic qualifications in Information Technology and higher secondary studies.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {EDUCATION.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="flex flex-col justify-between rounded-2xl border border-[#005F73]/12 bg-[#F8FAFC]/70 p-6 transition-all hover:border-[#008C95]/30 hover:bg-white hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="peacock-gradient flex h-10 w-10 items-center justify-center rounded-xl text-white">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <span className="rounded-lg bg-[#005F73]/8 px-2.5 py-1 text-xs font-semibold text-[#005F73]">
                    {edu.period}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-[#073B4C]">
                  {edu.degree}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#073B4C]/80">
                  {edu.institution}
                </p>
              </div>

              <div className="mt-5 flex items-center gap-2 pt-3 border-t border-[#005F73]/10 text-sm font-semibold text-[#008C95]">
                <Award className="h-4 w-4" />
                <span>{edu.score}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
