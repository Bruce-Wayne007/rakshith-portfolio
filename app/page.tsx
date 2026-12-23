import Image from "next/image";
import {
  ArrowDownRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Code2,
  Mail,
  MapPin,
} from "lucide-react";
import { portfolioData } from "@/content/data";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { EventPhotoGallery } from "@/components/EventPhotoGallery";
import { Reveal } from "@/components/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";

function isValidExternalUrl(url: string): boolean {
  return url.trim().startsWith("http://") || url.trim().startsWith("https://");
}

function isRealEmail(email: string): boolean {
  return email.includes("@") && !email.includes("[TODO]");
}

export default function HomePage() {
  const { nav, hero, builds, learning, events, about, contact, footer } =
    portfolioData;

  const visibleProjects = builds.projects.filter(
    (project) => project.enabled !== false
  );

  return (
    <div className="relative z-10 min-h-screen bg-transparent text-[#F5F5F5]">
      <Navbar nav={nav} />

      <main id="main-content">
        {/* 01 HERO */}
        <section
          id="hero"
          aria-labelledby="hero-heading"
          className="relative overflow-hidden border-b border-neutral-800/80"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E10600]/60 to-transparent"
          />

          <div className="mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#FF524C]">
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-6 bg-[#E10600]"
                  />
                  {hero.eyebrow}
                </p>

                <h1
                  id="hero-heading"
                  className="font-display mt-5 text-6xl leading-[0.94] tracking-wide text-white sm:text-7xl lg:text-8xl"
                >
                  {hero.name}
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
                  {hero.pitch}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={hero.primaryCta.href}
                    className="inline-flex items-center gap-2 rounded bg-[#E10600] px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors duration-150 hover:bg-[#B80500]"
                  >
                    <span>{hero.primaryCta.label}</span>
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href={hero.secondaryCta.href}
                    className="inline-flex items-center gap-2 rounded border border-neutral-600 bg-[#141414] px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors duration-150 hover:border-white hover:bg-neutral-900"
                  >
                    <span>{hero.secondaryCta.label}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative mx-auto max-w-sm lg:ml-auto lg:mr-0">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-2 rounded-xl border border-[#E10600]/40"
                  />
                  <div className="relative overflow-hidden rounded-lg border border-neutral-800 bg-[#141414]">
                    <div
                      aria-hidden="true"
                      className="h-1 w-full bg-[#E10600]"
                    />
                    <Image
                      src={hero.portrait.src}
                      alt={hero.portrait.alt}
                      width={hero.portrait.width}
                      height={hero.portrait.height}
                      priority
                      sizes="(max-width: 1024px) 90vw, 384px"
                      className="aspect-[1367/1538] h-auto w-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 ${
                hero.stats.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"
              }`}
              aria-label="Key profile metrics"
            >
              {hero.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border border-neutral-800 bg-[#141414] p-5 transition-colors duration-200 hover:border-neutral-700"
                >
                  <div
                    aria-hidden="true"
                    className="mb-3 h-0.5 w-8 bg-[#E10600]"
                  />
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    {stat.label}
                  </p>
                  <p className="font-display mt-1.5 text-3xl leading-none tracking-wide text-white">
                    {stat.value}
                  </p>
                  {stat.note && (
                    <p className="mt-2 text-xs leading-relaxed text-neutral-300">
                      {stat.note}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 02 BUILDS */}
        <section
          id="builds"
          aria-labelledby="builds-heading"
          className="border-b border-neutral-800/80 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              number={builds.sectionNumber}
              title={builds.title}
              subtitle={builds.subtitle}
              headingId="builds-heading"
            />

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visibleProjects.map((project, index) => (
                <Reveal key={project.id} delay={index * 0.05} className="h-full">
                  <ProjectCard project={project} index={index} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 03 INTERNSHIP & LEARNING */}
        <section
          id="learning"
          aria-labelledby="learning-heading"
          className="border-b border-neutral-800/80 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              number={learning.sectionNumber}
              title={learning.title}
              subtitle={learning.subtitle}
              headingId="learning-heading"
            />

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <div className="mb-5 flex items-center gap-2.5">
                  <Briefcase
                    className="h-4 w-4 text-[#FF524C]"
                    aria-hidden="true"
                  />
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-300">
                    Internship Timeline
                  </h3>
                </div>

                <ol className="relative space-y-6 border-l border-neutral-800 pl-6">
                  {learning.internships.map((item) => (
                    <li
                      key={item.id}
                      className="relative rounded-lg border border-neutral-800 bg-[#141414] p-6"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-[#0D0D0D] bg-[#E10600]"
                      />

                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-display text-2xl tracking-wide text-white sm:text-3xl">
                          {item.organization}
                        </h4>
                        <span className="font-mono text-xs text-[#FF524C]">
                          {item.period}
                        </span>
                      </div>

                      <p className="mt-1 text-sm font-medium text-neutral-200">
                        {item.role} · {item.location}
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-neutral-300">
                        {item.summary}
                      </p>

                      <ul className="mt-4 space-y-2 border-t border-neutral-800 pt-4 text-sm text-neutral-300">
                        {item.highlights.map((highlight) => (
                          <li key={highlight} className="flex gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#E10600]"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              </Reveal>

              <Reveal delay={0.08} className="lg:col-span-5">
                <div className="mb-5 flex items-center gap-2.5">
                  <Award
                    className="h-4 w-4 text-[#FF524C]"
                    aria-hidden="true"
                  />
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-300">
                    Certifications
                  </h3>
                </div>

                <div className="space-y-4">
                  {learning.certifications.map((cert) => {
                    const hasCredential = isValidExternalUrl(cert.credentialUrl);
                    return (
                      <article
                        key={cert.id}
                        className="rounded-lg border border-neutral-800 bg-[#141414] p-5 transition-colors duration-200 hover:border-[#E10600]/70"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="font-mono text-xs uppercase tracking-wider text-[#FF524C]">
                              {cert.issuer}
                            </p>
                            <h4 className="font-display mt-1 text-2xl tracking-wide text-white">
                              {cert.title}
                            </h4>
                          </div>
                          <span className="shrink-0 font-mono text-xs text-neutral-400">
                            {cert.date}
                          </span>
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                          {cert.note}
                        </p>

                        {hasCredential && (
                          <div className="mt-4">
                            <a
                              href={cert.credentialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white underline decoration-[#E10600] underline-offset-4 hover:text-[#FF524C]"
                            >
                              <span>Verify credential</span>
                              <ArrowUpRight
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </a>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 04 EVENTS & TEAMWORK */}
        <section
          id="events"
          aria-labelledby="events-heading"
          className="border-b border-neutral-800/80 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              number={events.sectionNumber}
              title={events.title}
              subtitle={events.subtitle}
              headingId="events-heading"
            />

            <div
              className={`grid grid-cols-1 gap-6 md:grid-cols-2 ${
                events.items.length >= 3 ? "lg:grid-cols-3" : ""
              }`}
            >
              {events.items.map((eventItem, index) => {
                const photos =
                  eventItem.images && eventItem.images.length > 0
                    ? eventItem.images
                    : [{ src: eventItem.imageSrc, alt: eventItem.imageAlt }];
                const imageSizes =
                  events.items.length >= 3
                    ? "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    : "(max-width: 768px) 100vw, 50vw";

                return (
                  <Reveal key={eventItem.id} delay={index * 0.06} className="h-full">
                    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-neutral-800 bg-[#141414] transition-colors duration-200 hover:border-[#E10600]/70">
                      <EventPhotoGallery
                        title={eventItem.title}
                        photos={photos}
                        sizes={imageSizes}
                      />

                      <div className="flex flex-1 flex-col p-6">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="font-display text-3xl tracking-wide text-white">
                            {eventItem.title}
                          </h3>
                          <span className="font-mono text-xs text-[#FF524C]">
                            {eventItem.date}
                          </span>
                        </div>

                        <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                          {eventItem.role}
                        </p>

                        <p className="mt-4 flex-1 text-sm leading-relaxed text-neutral-200">
                          {eventItem.summary}
                        </p>

                        <p className="mt-4 border-t border-neutral-800 pt-3 text-xs text-neutral-400">
                          {eventItem.caption}
                        </p>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 05 ABOUT */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="border-b border-neutral-800/80 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              number={about.sectionNumber}
              title={about.title}
              subtitle={about.subtitle}
              headingId="about-heading"
            />

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <Reveal className="space-y-5 lg:col-span-6">
                {about.story.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-base leading-relaxed text-neutral-200"
                  >
                    {paragraph}
                  </p>
                ))}

                <div className="rounded-lg border border-neutral-800 border-l-4 border-l-[#E10600] bg-[#141414] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#FF524C]">
                    Current Focus
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-white">
                    {about.lookingFor}
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.08} className="space-y-4 lg:col-span-6">
                {about.skills.map((group) => (
                  <div
                    key={group.category}
                    className="rounded-lg border border-neutral-800 bg-[#141414] p-5"
                  >
                    <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF524C]">
                      {group.category}
                    </h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <li
                          key={skill}
                          className="rounded border border-neutral-800 bg-[#0D0D0D] px-3 py-1.5 text-xs font-medium text-neutral-200"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </Reveal>
            </div>
          </div>
        </section>

        {/* 06 CONTACT */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              number={contact.sectionNumber}
              title={contact.title}
              subtitle={contact.subtitle}
              headingId="contact-heading"
            />

            <Reveal>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="rounded-lg border border-neutral-800 bg-[#141414] p-6 sm:p-8 lg:col-span-7">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FF524C]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Direct Email</span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-b border-neutral-800 pb-6">
                    {isRealEmail(contact.email) ? (
                      <a
                        href={`mailto:${contact.email}`}
                        className="font-display text-2xl tracking-wide text-white underline decoration-[#E10600] underline-offset-4 hover:text-[#FF524C] sm:text-3xl"
                      >
                        {contact.email}
                      </a>
                    ) : (
                      <p className="font-mono text-base text-white sm:text-lg">
                        {contact.email}
                      </p>
                    )}

                    <CopyEmailButton email={contact.email} />
                  </div>

                  <div className="mt-6 space-y-2 text-sm text-neutral-300">
                    <p className="flex items-center gap-2">
                      <MapPin
                        className="h-4 w-4 shrink-0 text-[#FF524C]"
                        aria-hidden="true"
                      />
                      <span>{contact.location}</span>
                    </p>
                    <p className="text-neutral-300">
                      {contact.availabilityNote}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-4 lg:col-span-5">
                  <div className="flex-1 rounded-lg border border-neutral-800 bg-[#141414] p-6 transition-colors hover:border-[#E10600]/70">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                        <svg
                          className="h-4 w-4 text-[#FF524C]"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                        </svg>
                        LinkedIn
                      </span>
                      {isValidExternalUrl(contact.linkedinUrl) && (
                        <ArrowUpRight
                          className="h-4 w-4 text-neutral-400"
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    {isValidExternalUrl(contact.linkedinUrl) ? (
                      <a
                        href={contact.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 block text-base font-medium text-white underline decoration-[#E10600] underline-offset-4 hover:text-[#FF524C]"
                      >
                        {contact.linkedinLabel}
                      </a>
                    ) : (
                      <p className="mt-3 font-mono text-sm text-neutral-300">
                        {contact.linkedinLabel}
                      </p>
                    )}
                  </div>

                  <div className="flex-1 rounded-lg border border-neutral-800 bg-[#141414] p-6 transition-colors hover:border-[#E10600]/70">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                        <Code2
                          className="h-4 w-4 text-[#FF524C]"
                          aria-hidden="true"
                        />
                        GitHub
                      </span>
                      {isValidExternalUrl(contact.githubUrl) && (
                        <ArrowUpRight
                          className="h-4 w-4 text-neutral-400"
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    {isValidExternalUrl(contact.githubUrl) ? (
                      <a
                        href={contact.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 block text-base font-medium text-white underline decoration-[#E10600] underline-offset-4 hover:text-[#FF524C]"
                      >
                        {contact.githubLabel}
                      </a>
                    ) : (
                      <p className="mt-3 font-mono text-sm text-neutral-300">
                        {contact.githubLabel}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-neutral-800/80 bg-[#0D0D0D]/75 py-8 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-4 text-xs text-neutral-400 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>
            © {footer.year} {footer.copyrightName}
          </p>
          <p>{footer.note}</p>
        </div>
      </footer>
    </div>
  );
}
