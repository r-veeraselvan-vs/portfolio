import { motion } from 'framer-motion';
import { ArrowRight, Mail, Code2, Layers, Database, Building2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#F8FAFC]/80 to-white py-16 sm:py-24 lg:py-28"
    >
      {/* Subtle peacock background decorations */}
      <div
        aria-hidden="true"
        className="bg-grid-peacock pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#00B4D8]/8 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-[#005F73]/6 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#008C95]/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#005F73] shadow-xs">
              <Building2 className="h-3.5 w-3.5 text-[#008C95]" />
              <span>Currently at {PERSONAL_INFO.currentCompany.name}</span>
            </div>

            <p className="text-base font-semibold tracking-wide text-[#008C95] sm:text-lg">
              Hello, I&apos;m
            </p>
            <h1 className="mt-1.5 font-display text-4xl font-extrabold tracking-tight text-[#073B4C] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              {PERSONAL_INFO.name}
            </h1>
            <h2 className="mt-3 text-xl font-bold sm:text-2xl peacock-gradient-text">
              {PERSONAL_INFO.title}
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#073B4C]/80 sm:text-lg">
              {PERSONAL_INFO.heroIntro}
            </p>

            <p className="mt-4 border-l-2 border-[#20B2AA] pl-4 text-sm font-medium italic text-[#005F73] sm:text-base">
              &ldquo;{PERSONAL_INFO.tagline}&rdquo;
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="peacock-gradient inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#008C95] focus-visible:ring-offset-2"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[#005F73]/25 bg-white px-6 py-3.5 text-sm font-semibold text-[#005F73] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#008C95] hover:bg-[#F8FAFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#008C95] focus-visible:ring-offset-2"
              >
                <Mail className="h-4 w-4 text-[#008C95]" />
                <span>Contact Me</span>
              </a>
            </div>
          </motion.div>

          {/* Right Profile Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <div className="relative flex items-center justify-center">
              {/* Decorative Peacock Ring */}
              <div
                aria-hidden="true"
                className="peacock-gradient absolute -inset-3 rounded-full opacity-15 blur-xl"
              />
              <div className="relative rounded-full bg-gradient-to-tr from-[#005F73] via-[#008C95] to-[#20B2AA] p-1.5 shadow-xl">
                <div className="overflow-hidden rounded-full bg-white p-1.5">
                  <img
                    src={PERSONAL_INFO.profileImage}
                    alt={`${PERSONAL_INFO.name} - ${PERSONAL_INFO.title}`}
                    width={320}
                    height={320}
                    className="h-64 w-64 rounded-full object-cover object-top sm:h-76 sm:w-76"
                  />
                </div>
              </div>

              {/* Subtle Floating Tech Badges */}
              <div className="peacock-shadow absolute -left-4 top-6 hidden items-center gap-2 rounded-xl border border-[#005F73]/12 bg-white/95 px-3 py-2 text-xs font-semibold text-[#073B4C] backdrop-blur-sm sm:flex">
                <Code2 className="h-4 w-4 text-[#008C95]" />
                <span>Full-Stack Web</span>
              </div>

              <div className="peacock-shadow absolute -right-4 bottom-12 hidden items-center gap-2 rounded-xl border border-[#005F73]/12 bg-white/95 px-3 py-2 text-xs font-semibold text-[#073B4C] backdrop-blur-sm sm:flex">
                <Layers className="h-4 w-4 text-[#005F73]" />
                <span>Laravel &amp; React</span>
              </div>

              <div className="peacock-shadow absolute -bottom-3 left-8 hidden items-center gap-2 rounded-xl border border-[#005F73]/12 bg-white/95 px-3 py-2 text-xs font-semibold text-[#073B4C] backdrop-blur-sm sm:flex">
                <Database className="h-4 w-4 text-[#20B2AA]" />
                <span>MySQL &amp; Cloud</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
