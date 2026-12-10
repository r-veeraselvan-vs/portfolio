import { motion } from 'framer-motion';
import { Mail, Phone, Building2, ExternalLink, Send } from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS, type SocialLink } from '../data/portfolio';

function SocialIcon({ id }: { id: SocialLink['id'] }) {
  switch (id) {
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case 'x':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H8v3h2.4v8h3.1z" />
        </svg>
      );
    case 'snapchat':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
          <path d="M12 3c-2.8 0-4.8 2-4.8 4.9 0 1.1.2 2.2.2 2.7-.5.2-1.1.1-1.5 0-.4-.1-.8.2-.7.6.1.5.7.8 1.4 1 .2.1.4.3.2.7-.6 1.5-1.8 2.4-3.1 2.8-.4.1-.5.6-.1.8.8.4 1.8.6 2.5.8.2.1.3.4.4.8.1.4.4.6.8.5.7-.2 1.6-.2 2.3.2.7.4 1.5.8 2.4.8s1.7-.4 2.4-.8c.7-.4 1.6-.4 2.3-.2.4.1.7-.1.8-.5.1-.4.2-.7.4-.8.7-.2 1.7-.4 2.5-.8.4-.2.3-.7-.1-.8-1.3-.4-2.5-1.3-3.1-2.8-.2-.4 0-.6.2-.7.7-.2 1.3-.5 1.4-1 .1-.4-.3-.7-.7-.6-.4.1-1 .2-1.5 0 0-.5.2-1.6.2-2.7C16.8 5 14.8 3 12 3z" />
        </svg>
      );
  }
}

export function Contact() {
  return (
    <section id="contact" className="bg-[#F8FAFC] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="overflow-hidden rounded-3xl border border-[#008C95]/20 bg-white peacock-shadow"
        >
          <div className="grid lg:grid-cols-12">
            {/* Left Callout */}
            <div className="peacock-gradient flex flex-col justify-between p-8 text-white sm:p-10 lg:col-span-5">
              <div>
                <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                  Get In Touch
                </span>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight">
                  Let&apos;s Connect
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                  Whether you&apos;re looking for a full-stack web developer, discussing a collaboration, or connecting professionally, feel free to reach out directly via email or phone.
                </p>
              </div>

              <div className="mt-8">
                <a
                  href={`mailto:${PERSONAL_INFO.email}?subject=Portfolio%20Inquiry`}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#005F73] shadow-sm transition-all hover:bg-[#F8FAFC] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Send className="h-4 w-4" />
                  <span>Send an Email</span>
                </a>
              </div>
            </div>

            {/* Right Contact Details */}
            <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-7">
              <h3 className="font-display text-xl font-bold text-[#073B4C]">
                Direct Contact Details
              </h3>
              <p className="mt-1.5 text-sm text-[#073B4C]/70">
                Available through email, phone, or my current organization&apos;s website.
              </p>

              <div className="mt-6 space-y-4">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="group flex items-center gap-4 rounded-2xl border border-[#005F73]/12 bg-[#F8FAFC] p-4 transition-all hover:border-[#008C95]/40 hover:bg-white hover:shadow-sm"
                >
                  <div className="peacock-gradient flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#008C95]">
                      Email Address
                    </p>
                    <p className="truncate text-sm font-semibold text-[#073B4C] group-hover:text-[#005F73] sm:text-base">
                      {PERSONAL_INFO.email}
                    </p>
                  </div>
                </a>

                <a
                  href={PERSONAL_INFO.phoneHref}
                  className="group flex items-center gap-4 rounded-2xl border border-[#005F73]/12 bg-[#F8FAFC] p-4 transition-all hover:border-[#008C95]/40 hover:bg-white hover:shadow-sm"
                >
                  <div className="peacock-gradient flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#008C95]">
                      Phone Number
                    </p>
                    <p className="text-sm font-semibold text-[#073B4C] group-hover:text-[#005F73] sm:text-base">
                      {PERSONAL_INFO.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={PERSONAL_INFO.currentCompany.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-[#005F73]/12 bg-[#F8FAFC] p-4 transition-all hover:border-[#008C95]/40 hover:bg-white hover:shadow-sm"
                >
                  <div className="peacock-gradient flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#008C95]">
                      Current Company
                    </p>
                    <p className="flex items-center gap-1.5 text-sm font-semibold text-[#073B4C] group-hover:text-[#005F73] sm:text-base">
                      <span>{PERSONAL_INFO.currentCompany.name}</span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#008C95]" />
                    </p>
                  </div>
                </a>
              </div>

              <div className="mt-6 pt-6 border-t border-[#005F73]/10">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#008C95]">
                  Social Profiles
                </p>
                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-2.5 rounded-xl border border-[#005F73]/12 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-semibold text-[#073B4C] transition-all hover:border-[#008C95]/40 hover:bg-white hover:text-[#005F73] hover:shadow-xs"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#008C95]/10 text-[#005F73] transition-colors group-hover:bg-[#005F73] group-hover:text-white">
                        <SocialIcon id={social.id} />
                      </span>
                      <span className="truncate">{social.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
