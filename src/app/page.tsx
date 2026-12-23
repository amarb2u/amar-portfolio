import { PROFILE } from "@/data/profile";
import { FeaturedWorkSwitcher } from "@/components/FeaturedWorkSwitcher";
import { CopyEmailButton } from "@/components/CopyEmailButton";

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen">
      {/* Section 1: Opening (Taste Skill .ts-script pattern) */}
      <section className="ts-script border-b border-[#e2dfd6]">
        <h1 className="title">{PROFILE.headline}</h1>

        <nav className="menu" aria-label="Primary">
          <a href="#top" rel="home">
            {PROFILE.name}
          </a>
          <a href="#about" className="text-[#525864] hover:text-[#16181d]">
            About
          </a>
          <a href="#work" className="text-[#525864] hover:text-[#16181d]">
            Work
          </a>
          <a href="#experience" className="text-[#525864] hover:text-[#16181d]">
            Experience
          </a>
          <a href="#skills" className="text-[#525864] hover:text-[#16181d]">
            Skills
          </a>
          <a href="#contact" className="text-[#183b4e] hover:text-[#0f2938]">
            Contact
          </a>
        </nav>

        <p className="context">{PROFILE.introSummary}</p>

        {/* Inline example aligned with last line */}
        <div className="work rounded-2xl border border-[#e2dfd6] bg-white p-4 sm:p-5">
          <img
            src="/amar-pic.webp"
            alt="Amarnath B"
            className="h-64 w-full rounded-xl object-cover object-top sm:h-72"
          />
          <p className="mt-4 text-xs font-semibold text-[#183b4e]">
            {PROFILE.location}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-[#525864]">
            Bentotss · JPMorgan Chase &amp; Co. · ANZ
          </p>
          <div className="mt-4 grid grid-cols-3 gap-3 border-t border-[#e2dfd6] pt-4 text-left">
            <div>
              <span className="block text-lg font-semibold text-[#16181d]">
                54M+
              </span>
              <span className="block text-xs text-[#525864]">Chase users</span>
            </div>
            <div>
              <span className="block text-lg font-semibold text-[#16181d]">
                20+
              </span>
              <span className="block text-xs text-[#525864]">Hired</span>
            </div>
            <div>
              <span className="block text-lg font-semibold text-[#16181d]">
                15d
              </span>
              <span className="block text-xs text-[#525864]">Sold out</span>
            </div>
          </div>
        </div>

        <div className="action">
          <a href="#work" className="ts-button">
            Review featured work
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="text-sm font-semibold text-[#16181d] underline underline-offset-4 hover:text-[#183b4e]"
          >
            Email {PROFILE.email}
          </a>
        </div>
      </section>

      <main>
        {/* Section 2: About Me */}
        <section id="about" className="py-16 sm:py-20">
          <div className="mx-auto max-w-5xl px-6">
            <h2 className="ts-title text-2xl text-[#16181d] sm:text-3xl">
              About me
            </h2>
            <div className="mt-6 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
              <div className="space-y-4 text-base leading-relaxed text-[#525864]">
                {PROFILE.aboutParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {/* Section 3: What I Bring (role & scope) */}
              <div className="grid gap-4 sm:grid-cols-2">
                {PROFILE.whatIBring.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-[#e2dfd6] bg-white p-5"
                  >
                    <h3 className="text-sm font-semibold text-[#16181d]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#525864]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Featured Work (Interactive Switcher) */}
        <section
          id="work"
          className="border-y border-[#e2dfd6] bg-[#f0eee8] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-5xl px-6">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="ts-title text-2xl text-[#16181d] sm:text-3xl">
                  Featured work
                </h2>
                <p className="mt-2 text-base text-[#525864]">
                  Select a chapter to inspect the scope, design decisions, and
                  results.
                </p>
              </div>
              <a
                href={PROFILE.links.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-[#183b4e] underline underline-offset-4 hover:text-[#0f2938]"
              >
                Visit abuxstudio.com ↗
              </a>
            </div>

            <FeaturedWorkSwitcher items={PROFILE.featuredWork} />
          </div>
        </section>

        {/* Section 5: Scale & Impact */}
        <section id="impact" className="py-16 sm:py-20">
          <div className="mx-auto max-w-5xl px-6">
            <h2 className="ts-title text-2xl text-[#16181d] sm:text-3xl">
              Scale and leadership outcomes
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PROFILE.impactStats.map((stat) => (
                <div
                  key={stat.value}
                  className="rounded-xl border border-[#e2dfd6] bg-white p-6"
                >
                  <p className="ts-title text-3xl text-[#183b4e]">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#525864]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 6: Work Experience */}
        <section
          id="experience"
          className="border-y border-[#e2dfd6] bg-[#f0eee8] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-5xl px-6">
            <h2 className="ts-title text-2xl text-[#16181d] sm:text-3xl">
              Work experience
            </h2>
            <div className="mt-8 space-y-6">
              {PROFILE.experience.map((job) => (
                <article
                  key={`${job.company}-${job.role}-${job.period}`}
                  className="grid gap-4 rounded-2xl border border-[#e2dfd6] bg-white p-6 sm:p-8 lg:grid-cols-[220px_1fr] lg:gap-8"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#183b4e]">
                      {job.period}
                    </p>
                    <p className="mt-1 text-sm text-[#525864]">{job.location}</p>
                  </div>
                  <div>
                    <h3 className="ts-title text-lg text-[#16181d] sm:text-xl">
                      {job.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-semibold text-[#525864]">
                      {job.company}
                    </p>
                    {job.intro && (
                      <p className="mt-3 text-sm leading-relaxed text-[#525864]">
                        {job.intro}
                      </p>
                    )}
                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#525864]">
                      {job.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#183b4e]"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 7: Skills, Education & Certifications */}
        <section id="skills" className="py-16 sm:py-20">
          <div className="mx-auto max-w-5xl px-6">
            <h2 className="ts-title text-2xl text-[#16181d] sm:text-3xl">
              Skills, education and certifications
            </h2>

            <div className="mt-8 grid gap-6 lg:grid-cols-3">
              {/* Skills & Languages */}
              <div className="rounded-2xl border border-[#e2dfd6] bg-white p-6">
                <h3 className="ts-title text-lg text-[#16181d]">
                  Skills and languages
                </h3>

                <div className="mt-5">
                  <p className="text-xs font-semibold text-[#525864]">
                    Listed skills
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {PROFILE.skills.listed.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-[#e2dfd6] bg-[#f8f7f4] px-3 py-1 text-xs font-medium text-[#16181d]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5">
                  <p className="text-xs font-semibold text-[#525864]">
                    Core leadership areas
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {PROFILE.skills.leadership.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-[#e2dfd6] bg-[#f8f7f4] px-3 py-1 text-xs font-medium text-[#16181d]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5">
                  <p className="text-xs font-semibold text-[#525864]">
                    Languages
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {PROFILE.skills.languages.map((lang) => (
                      <span
                        key={lang}
                        className="rounded-full border border-[#e2dfd6] bg-[#f8f7f4] px-3 py-1 text-xs font-medium text-[#16181d]"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Education */}
              <div className="rounded-2xl border border-[#e2dfd6] bg-white p-6">
                <h3 className="ts-title text-lg text-[#16181d]">Education</h3>
                <ul className="mt-5 space-y-4">
                  {PROFILE.education.map((edu) => (
                    <li
                      key={edu.school}
                      className="border-b border-[#e2dfd6] pb-4 last:border-b-0 last:pb-0"
                    >
                      <p className="text-sm font-semibold text-[#16181d]">
                        {edu.school}
                      </p>
                      <p className="mt-1 text-sm text-[#525864]">
                        {edu.program}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Certifications */}
              <div className="rounded-2xl border border-[#e2dfd6] bg-white p-6">
                <h3 className="ts-title text-lg text-[#16181d]">
                  Certifications
                </h3>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#525864]">
                  {PROFILE.certifications.map((cert) => (
                    <li
                      key={cert}
                      className="border-b border-[#e2dfd6] pb-3 last:border-b-0 last:pb-0"
                    >
                      {cert}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section 8: Contact & Links */}
        <section
          id="contact"
          className="bg-[#183b4e] py-16 text-white sm:py-20"
        >
          <div className="mx-auto flex max-w-5xl flex-col justify-between gap-8 px-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="ts-title text-2xl text-white sm:text-3xl">
                Get in touch
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#dce9f0]">
                {PROFILE.availability}
              </p>
            </div>

            <div className="flex flex-col items-start gap-4">
              <div className="flex flex-wrap items-center gap-3 rounded-full border border-white/25 bg-white/10 py-2 pl-5 pr-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-sm font-semibold text-white hover:underline"
                >
                  {PROFILE.email}
                </a>
                <CopyEmailButton email={PROFILE.email} />
              </div>

              <div className="flex flex-wrap gap-5 text-sm font-semibold text-[#dce9f0]">
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white hover:underline"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white hover:underline"
                >
                  GitHub ↗
                </a>
                <a
                  href={PROFILE.links.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white hover:underline"
                >
                  abuxstudio.com ↗
                </a>
                <a
                  href={PROFILE.links.bentotss}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white hover:underline"
                >
                  bentotss.com ↗
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#102a38] py-6 text-sm text-[#b7ccd7]">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6">
          <span>
            {PROFILE.name} · {PROFILE.location}
          </span>
          <a href="#top" className="hover:text-white">
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
