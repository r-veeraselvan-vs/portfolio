import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileSpreadsheet,
  LayoutGrid,
  Ticket,
  CalendarCheck,
  Store,
  Gamepad2,
  ExternalLink,
  Play,
  ChevronDown,
  ChevronUp,
  Building2,
  Layers,
  Sparkles,
} from 'lucide-react';
import {
  INFOVENZ_PROJECTS,
  FEATURED_PERSONAL_PROJECT,
  PREVIOUS_PROJECTS,
  PERSONAL_INFO,
  type InfovenzProject,
} from '../data/portfolio';

const INFOVENZ_ICONS: Record<InfovenzProject['iconName'], typeof FileSpreadsheet> = {
  FileSpreadsheet,
  LayoutGrid,
  Ticket,
  CalendarCheck,
  Store,
};

export function Projects() {
  const [showAllPrevious, setShowAllPrevious] = useState(false);
  const visiblePrevious = showAllPrevious ? PREVIOUS_PROJECTS : PREVIOUS_PROJECTS.slice(0, 6);

  return (
    <section id="projects" className="bg-[#F8FAFC] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <span className="inline-block rounded-full bg-[#008C95]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#005F73]">
            Portfolio Showcase
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#073B4C] sm:text-4xl">
            Featured Projects
          </h2>
          <p className="mt-3 text-base text-[#073B4C]/75">
            Current enterprise software suites at {PERSONAL_INFO.currentCompany.name}, my featured personal browser gaming project, and previous client work.
          </p>
        </div>

        {/* 1. Current Company Projects — Infovenz Software Solutions */}
        <div className="mt-12">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="peacock-gradient flex h-9 w-9 items-center justify-center rounded-xl text-white">
                <Building2 className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-[#073B4C]">
                  {PERSONAL_INFO.currentCompany.name} Projects
                </h3>
                <p className="text-xs font-medium text-[#008C95]">
                  {PERSONAL_INFO.currentCompany.period}
                </p>
              </div>
            </div>
            <a
              href={PERSONAL_INFO.currentCompany.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#005F73]/20 bg-white px-3.5 py-2 text-xs font-semibold text-[#005F73] transition-colors hover:border-[#008C95] hover:bg-[#F8FAFC]"
            >
              <span>Visit Infovenz</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {INFOVENZ_PROJECTS.map((project, idx) => {
              const Icon = INFOVENZ_ICONS[project.iconName];
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="group peacock-shadow flex flex-col justify-between rounded-2xl border border-[#005F73]/12 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#008C95]/35"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="peacock-gradient flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="rounded-full bg-[#008C95]/10 px-3 py-1 text-[11px] font-semibold text-[#005F73]">
                        {project.category}
                      </span>
                    </div>

                    <h4 className="mt-5 font-display text-xl font-bold text-[#073B4C] group-hover:text-[#005F73]">
                      {project.name}
                    </h4>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#073B4C]/80">
                      {project.description}
                    </p>

                    <div className="mt-4 rounded-xl bg-[#F8FAFC] p-3 border border-[#005F73]/8">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#008C95]">
                        Contribution
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#073B4C]/80">
                        {project.contribution}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2 pt-3 border-t border-[#005F73]/8">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#005F73]/12 bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#005F73]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* 2. Special Featured Personal Project — Neon Arcade */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-16 overflow-hidden rounded-3xl border border-[#008C95]/25 bg-white peacock-shadow"
        >
          <div className="grid items-stretch lg:grid-cols-12">
            {/* Left Details */}
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="peacock-gradient inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold text-white">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{FEATURED_PERSONAL_PROJECT.badge}</span>
                  </span>
                  <span className="rounded-full border border-[#008C95]/25 bg-[#F8FAFC] px-3 py-1 text-xs font-semibold text-[#005F73]">
                    {FEATURED_PERSONAL_PROJECT.category}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#073B4C]">
                  {FEATURED_PERSONAL_PROJECT.name}
                </h3>

                <p className="mt-3 text-base leading-relaxed text-[#073B4C]/80">
                  {FEATURED_PERSONAL_PROJECT.description}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {FEATURED_PERSONAL_PROJECT.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#073B4C]/80"
                    >
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#20B2AA]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={FEATURED_PERSONAL_PROJECT.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="peacock-gradient inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#008C95] focus-visible:ring-offset-2"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>Play Games</span>
                </a>
                <a
                  href={FEATURED_PERSONAL_PROJECT.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#005F73]/25 bg-white px-5 py-3 text-sm font-semibold text-[#005F73] transition-all hover:-translate-y-0.5 hover:border-[#008C95] hover:bg-[#F8FAFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#008C95] focus-visible:ring-offset-2"
                >
                  <span>Live Website</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Right Visual Preview (No iframe — clean custom arcade showcase) */}
            <div className="relative flex flex-col justify-between bg-gradient-to-br from-[#073B4C] via-[#005F73] to-[#008C95] p-7 text-white sm:p-10 lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-15"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.45) 1px, transparent 0)',
                  backgroundSize: '20px 20px',
                }}
              />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#20B2AA]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#00B4D8]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/60" />
                  </div>
                  <span className="rounded-md bg-white/10 px-2.5 py-1 font-mono text-[11px] text-white/90">
                    workers.dev
                  </span>
                </div>

                <div className="mt-6 flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20 shadow-inner">
                    <Gamepad2 className="h-9 w-9 text-[#00B4D8]" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#20B2AA]">
                      Browser Arcade
                    </p>
                    <p className="font-display text-2xl font-bold text-white">
                      NEON ARCADE
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {FEATURED_PERSONAL_PROJECT.arcadeGamesPreview.map((item) => (
                    <div
                      key={item.title}
                      className="flex items-center justify-between rounded-xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-xs"
                    >
                      <div>
                        <p className="text-sm font-semibold text-white">{item.title}</p>
                        <p className="text-xs text-white/75">{item.subtitle}</p>
                      </div>
                      <Play className="h-4 w-4 text-[#20B2AA]" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative mt-6 pt-4 border-t border-white/15 flex items-center justify-between text-xs text-white/80">
                <span>Opens in new browser tab</span>
                <span className="font-mono text-[#00B4D8]">HTTPS Live</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 3. Previous Client & Academic Projects (ThulirSoft + B.Tech) */}
        <div className="mt-16">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#005F73]/10 text-[#005F73]">
                <Layers className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-[#073B4C]">
                  Previous Client &amp; Academic Projects
                </h3>
                <p className="text-xs text-[#073B4C]/70">
                  {PERSONAL_INFO.previousCompany.name} ({PERSONAL_INFO.previousCompany.period}) &amp; B.Tech Project
                </p>
              </div>
            </div>

            <span className="rounded-full border border-[#005F73]/15 bg-white px-3.5 py-1 text-xs font-semibold text-[#005F73]">
              {PREVIOUS_PROJECTS.length} Projects
            </span>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePrevious.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-2xl border border-[#005F73]/12 bg-white p-5 transition-all hover:border-[#008C95]/30 hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-display text-base font-bold text-[#073B4C]">
                      {project.name}
                    </h4>
                    <span className="shrink-0 rounded-md bg-[#F8FAFC] px-2 py-0.5 text-[11px] font-medium text-[#008C95] border border-[#005F73]/10">
                      {project.period}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-[#005F73]">
                    {project.role} • {project.category}
                  </p>

                  <ul className="mt-3.5 space-y-1.5">
                    {project.modules.map((mod) => (
                      <li
                        key={mod}
                        className="flex items-start gap-2 text-xs text-[#073B4C]/80"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#008C95]" />
                        <span>{mod}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-[#005F73]/8">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-[#005F73]/6 px-2 py-0.5 text-[11px] font-semibold text-[#005F73]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {PREVIOUS_PROJECTS.length > 6 && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setShowAllPrevious((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-xl border border-[#005F73]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#005F73] shadow-xs transition-all hover:border-[#008C95] hover:bg-[#F8FAFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#008C95]"
              >
                {showAllPrevious ? (
                  <>
                    <span>Show Fewer Projects</span>
                    <ChevronUp className="h-4 w-4" />
                  </>
                ) : (
                  <>
                    <span>View All {PREVIOUS_PROJECTS.length} Previous Projects</span>
                    <ChevronDown className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
