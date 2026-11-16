import { useRef } from "react";
import { usePageMotion } from "../hooks/usePageMotion";
import { Arrow, Asterisk, Marker } from "../components/Icons";
import { RotatingBadge } from "../components/RotatingBadge";
import { TransitionLink } from "../components/TransitionLink";
import { Marquee } from "../components/Marquee";
import { CtaSection } from "../components/CtaSection";

const principles = [
  {
    title: "Curiosity before certainty",
    body: "The first answer is rarely the interesting one. We ask more questions, follow the strange thread and stay with the problem long enough for it to reveal itself.",
  },
  {
    title: "Substance before surface",
    body: "Beautiful is table stakes. We care about what sits underneath: the clarity of the idea, the intelligence of the system and the integrity of the details.",
  },
  {
    title: "Feeling before features",
    body: "People forget specs. They remember how something made them feel. Every decision we make is measured against that very human test.",
  },
];

const process = [
  {
    number: "01",
    title: "Listen",
    description:
      "We begin by getting uncomfortable. Interviews, audits and honest conversations to understand what is actually at stake.",
  },
  {
    number: "02",
    title: "Frame",
    description:
      "The problem becomes a point of view. We define the territory, the tension and the single idea that will hold everything together.",
  },
  {
    number: "03",
    title: "Make",
    description:
      "Design and technology happen together, from the first prototype. We show the thing, not a picture of the thing.",
  },
  {
    number: "04",
    title: "Build",
    description:
      "Senior hands stay on the work. Performance, accessibility and craft are not a final pass — they are part of the build.",
  },
  {
    number: "05",
    title: "Release",
    description:
      "Launch is a beginning. We measure, learn and keep refining until the experience is as alive in the world as it was in the room.",
  },
];

const roles = [
  ["Creative direction", "03"],
  ["Design & art direction", "05"],
  ["Creative technology", "04"],
  ["Production & strategy", "02"],
];

const awards = [
  { year: "2026", title: "Site of the Year", project: "IRIS", body: "Independent Web Awards" },
  { year: "2025", title: "Digital Craft Grand Prix", project: "MONOLITH", body: "Forma Awards" },
  { year: "2025", title: "Best Data Experience", project: "ORBIT", body: "The Mirror Prize" },
  { year: "2024", title: "Identity of the Year", project: "NOCTURNE", body: "Future Forms" },
  { year: "2023", title: "Experimental Project", project: "SECOND NATURE", body: "New Media Council" },
];

const clients = [
  "Maison Iris",
  "Forma Group",
  "Orbit Foundation",
  "Nocturne Radio",
  "The Climate Archive",
  "Chroma Festival",
];

export function Studio() {
  const pageRef = useRef<HTMLDivElement>(null);
  usePageMotion(pageRef);

  return (
    <div ref={pageRef}>
      <section className="relative overflow-hidden bg-ink pb-[clamp(4rem,8vw,8rem)] pt-28 text-paper sm:pt-36">
        <div className="pointer-events-none absolute inset-0 opacity-60">
          <div className="absolute inset-y-0 left-[16.666%] w-px bg-paper/[0.045]" />
          <div className="absolute inset-y-0 left-[50%] w-px bg-paper/[0.045]" />
          <div className="absolute inset-y-0 left-[83.333%] w-px bg-paper/[0.045]" />
          <div className="absolute inset-x-0 top-[30%] h-px bg-paper/[0.035]" />
        </div>

        <div className="relative edge">
          <div className="flex items-center justify-between border-b border-line-dark pb-5">
            <div className="flex items-center gap-3">
              <span className="mono-label text-paper/30">NOEMA®</span>
              <span className="h-2.5 w-px bg-paper/20" />
              <span className="mono-label">Studio / About</span>
            </div>
            <span className="mono-label text-paper/35">Los Angeles — Berlin</span>
          </div>

          <div className="grid gap-12 pb-12 pt-12 md:grid-cols-12 md:gap-8 md:pt-16">
            <div className="flex flex-col justify-between md:col-span-8">
              <div>
                <div className="mb-8 flex items-center gap-3" data-reveal>
                  <Marker className="h-2 w-2 text-signal" />
                  <span className="mono-label text-paper/45">Independent since 2016</span>
                </div>
                <h1
                  aria-label="A small studio with a large appetite for the unknown."
                  data-line-reveal
                  className="display text-[clamp(3.2rem,8.1vw,8.8rem)]"
                >
                  <span className="line-mask">
                    <span className="line-inner">A small</span>
                  </span>
                  <span className="line-mask">
                    <span className="line-inner">studio with</span>
                  </span>
                  <span className="line-mask">
                    <span className="line-inner">a large appetite</span>
                  </span>
                  <span className="line-mask">
                    <span className="line-inner">
                      <span className="serif lowercase">for the unknown.</span>
                    </span>
                  </span>
                </h1>
              </div>

              <div className="mt-14 grid gap-8 border-t border-line-dark pt-5 sm:grid-cols-2 lg:max-w-2xl">
                <p className="text-[0.95rem] leading-[1.65] text-paper/55" data-reveal>
                  We are a collective of designers, creative technologists, writers and makers.
                  Small by choice, senior by default.
                </p>
                <p className="text-[0.95rem] leading-[1.65] text-paper/55" data-reveal>
                  We believe the most memorable digital work doesn&apos;t announce itself. It
                  pulls you in, holds your attention and changes the temperature of the room.
                </p>
              </div>
            </div>

            <div className="relative md:col-span-4 md:pt-20" data-parallax-parent>
              <div className="image-frame aspect-[4/5]" data-image-reveal>
                <div className="absolute inset-[-7%]" data-parallax="5">
                  <img
                    src="/assets/images/studio-architecture.jpg"
                    alt="A bright angular building against a cloudy sky"
                    style={{ objectPosition: "62% 65%" }}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/10" />
                <span className="absolute bottom-5 right-5 mono-label text-paper/75">
                  Material study / No. 04
                </span>
                <RotatingBadge
                  id="studio-hero-badge"
                  text="HUMAN FIRST · ALWAYS CURIOUS · NOEMA STUDIO · "
                  className="absolute bottom-5 left-5 h-24 w-24 rounded-full bg-signal p-3 text-ink sm:bottom-6 sm:left-6 sm:h-32 sm:w-32"
                >
                  <Asterisk className="h-6 w-6" />
                </RotatingBadge>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative bg-paper text-ink" aria-labelledby="belief-heading">
        <div className="edge py-[clamp(5rem,10vw,10rem)]">
          <div className="mb-12 flex items-center justify-between border-b border-line-light pb-5 sm:mb-20">
            <div className="flex items-center gap-3">
              <span className="mono-label text-ink/35">(01)</span>
              <span className="mono-label">Belief</span>
            </div>
            <span className="mono-label text-ink/35">The thing behind the thing</span>
          </div>

          <h2
            id="belief-heading"
            aria-label="Most digital work asks for attention. We want to earn it."
            data-line-reveal
            className="max-w-[76rem] text-[clamp(2.4rem,5.8vw,6.4rem)] font-medium leading-[0.94] tracking-[-0.055em]"
          >
            <span className="line-mask">
              <span className="line-inner">Most digital work asks for attention.</span>
            </span>
            <span className="line-mask">
              <span className="line-inner">
                We want to <span className="serif lowercase">earn it.</span>
              </span>
            </span>
          </h2>

          <div className="mt-16 grid gap-12 border-t border-line-light pt-8 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <p className="mono-label text-ink/35" data-reveal>
                Why we exist
              </p>
              <p className="mt-5 max-w-sm text-[1rem] leading-[1.7] text-ink/60" data-reveal>
                NOEMA is named after a philosophical idea: the object of thought, before it
                becomes a word. That is where we work — in the space between what something is
                and how it is understood.
              </p>
              <p className="mt-5 max-w-sm text-[1rem] leading-[1.7] text-ink/60" data-reveal>
                We bring strategy, design and technology under one roof because the most
                interesting work happens when those disciplines refuse to sit still.
              </p>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <div className="image-frame aspect-[16/10] w-full" data-image-reveal>
                <div className="absolute inset-[-6%]" data-parallax="4">
                  <img
                    src="/assets/images/project-texture.jpg"
                    alt="A deep blue material study with fine rippling lines"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                  <span className="mono-label text-paper/75">Curiosity, visualised</span>
                </div>
              </div>
              <div className="mt-3 flex justify-between">
                <span className="mono-label text-ink/35">Material / Signal / Noise</span>
                <span className="mono-label text-ink/35">Study no. 07</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink py-[clamp(5rem,10vw,10rem)] text-paper" aria-labelledby="principles-heading">
        <div className="edge">
          <div className="flex items-center justify-between border-b border-line-dark pb-5">
            <div className="flex items-center gap-3">
              <span className="mono-label text-paper/35">(02)</span>
              <span className="mono-label">Principles</span>
            </div>
            <span className="mono-label text-paper/35">Non-negotiable</span>
          </div>

          <div className="grid gap-10 pb-14 pt-12 md:grid-cols-12 md:items-end">
            <h2 id="principles-heading" className="display text-[clamp(3rem,6.6vw,7rem)] md:col-span-7">
              A few things
              <br />
              we <span className="serif lowercase">won&apos;t</span> compromise.
            </h2>
            <p
              data-reveal
              className="max-w-sm text-[0.95rem] leading-[1.65] text-paper/50 md:col-span-4 md:col-start-9"
            >
              Not rules for the sake of rules. Just the beliefs that keep the work honest when
              the pressure is on.
            </p>
          </div>

          <div className="border-b border-line-dark">
            {principles.map((principle, index) => (
              <article
                key={principle.title}
                data-reveal
                className="group grid gap-4 border-t border-line-dark py-8 md:grid-cols-12 md:gap-8 md:py-10"
              >
                <div className="md:col-span-1">
                  <span className="mono-label text-paper/30">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="display text-[clamp(2rem,4.1vw,4.5rem)] md:col-span-6">
                  {principle.title}
                </h3>
                <p className="max-w-md text-[0.95rem] leading-[1.65] text-paper/50 md:col-span-4 md:col-start-9">
                  {principle.body}
                </p>
                <span className="hidden md:col-span-1 md:flex md:justify-end">
                  <Asterisk className="h-5 w-5 text-paper/20 transition-transform duration-700 group-hover:rotate-90 group-hover:text-signal" />
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper text-ink" aria-labelledby="process-heading">
        <div className="edge py-[clamp(5rem,10vw,10rem)]">
          <div className="flex items-center justify-between border-b border-line-light pb-5">
            <div className="flex items-center gap-3">
              <span className="mono-label text-ink/35">(03)</span>
              <span className="mono-label">Process</span>
            </div>
            <span className="mono-label text-ink/35">Five moves, no hand-offs</span>
          </div>

          <div className="grid gap-12 pt-12 lg:grid-cols-12 lg:gap-8 lg:pt-20">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <h2
                  id="process-heading"
                  className="display text-[clamp(2.9rem,5.5vw,5.8rem)]"
                >
                  From first
                  <br />
                  question to
                  <br />
                  <span className="serif lowercase">lasting feeling.</span>
                </h2>
                <p className="mt-7 max-w-sm text-[0.95rem] leading-[1.65] text-ink/55" data-reveal>
                  We keep the team small and the conversation open. You work with the people
                  making the work, not a layer in between.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <div className="border-b border-line-light">
                {process.map((step) => (
                  <div
                    key={step.number}
                    data-reveal
                    className="group grid grid-cols-[2.5rem_1fr] gap-4 border-t border-line-light py-7 sm:grid-cols-[4rem_1fr] sm:gap-6 sm:py-9"
                  >
                    <span className="mono-label pt-1.5 text-ink/35 transition-colors group-hover:text-ink">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="text-[clamp(1.7rem,3.2vw,2.75rem)] font-medium leading-none tracking-[-0.045em]">
                        <span className="relative inline-block">
                          {step.title}
                          <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-ink/30 transition-transform duration-500 group-hover:scale-x-100" />
                        </span>
                      </h3>
                      <p className="mt-3 max-w-lg text-[0.9rem] leading-[1.6] text-ink/55">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink py-[clamp(5rem,10vw,10rem)] text-paper" aria-labelledby="team-heading">
        <Asterisk className="pointer-events-none absolute -right-[10vw] top-[6%] h-[46vw] w-[46vw] text-paper/[0.035]" />
        <div className="relative edge">
          <div className="flex items-center justify-between border-b border-line-dark pb-5">
            <div className="flex items-center gap-3">
              <span className="mono-label text-paper/35">(04)</span>
              <span className="mono-label">The collective</span>
            </div>
            <span className="mono-label text-paper/35">14 humans / 02 studios / 01 team</span>
          </div>

          <div className="grid gap-12 pt-12 md:grid-cols-12 md:items-start md:gap-8 md:pt-20">
            <div className="md:col-span-7">
              <h2
                id="team-heading"
                aria-label="14 humans. Zero layers."
                data-line-reveal
                className="display text-[clamp(3rem,7vw,7.5rem)]"
              >
                <span className="line-mask">
                  <span className="line-inner">14 humans.</span>
                </span>
                <span className="line-mask">
                  <span className="line-inner">
                    <span className="serif lowercase">Zero layers.</span>
                  </span>
                </span>
              </h2>
              <p data-reveal className="mt-8 max-w-md text-[0.95rem] leading-[1.7] text-paper/55">
                We are not assembling an army. We are building a room full of people who notice
                things. The team is deliberately senior, deliberately small and deliberately
                difficult to impress.
              </p>
              <TransitionLink
                to="/contact"
                className="group mt-10 inline-flex w-fit items-center gap-3"
                data-cursor="Meet us"
              >
                <span className="mono-label">Work with us</span>
                <span className="grid h-10 w-10 place-items-center rounded-full border border-paper/25 transition-all duration-500 group-hover:rotate-45 group-hover:border-signal group-hover:bg-signal group-hover:text-ink">
                  <Arrow className="h-4 w-4" />
                </span>
              </TransitionLink>
            </div>

            <div className="md:col-span-4 md:col-start-9">
              <p className="mono-label mb-4 text-paper/35" data-reveal>
                By discipline
              </p>
              <div className="border-b border-line-dark" data-stagger>
                {roles.map(([role, count]) => (
                  <div
                    key={role}
                    className="flex items-center justify-between gap-4 border-t border-line-dark py-4"
                  >
                    <span className="text-[0.9rem] text-paper/65">{role}</span>
                    <span className="mono-label text-paper/35">{count}</span>
                  </div>
                ))}
              </div>
              <p className="mt-5 max-w-xs text-[0.8rem] leading-[1.6] text-paper/35">
                We work with a close network of photographers, sound designers, writers and
                fabricators around the world.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper text-ink" aria-labelledby="recognition-heading">
        <div className="edge py-[clamp(5rem,10vw,10rem)]">
          <div className="flex items-center justify-between border-b border-line-light pb-5">
            <div className="flex items-center gap-3">
              <span className="mono-label text-ink/35">(05)</span>
              <span className="mono-label">Recognition</span>
            </div>
            <span className="mono-label hidden text-ink/35 sm:block">A little outside validation</span>
          </div>

          <div className="grid gap-10 pb-14 pt-12 md:grid-cols-12 md:items-end">
            <h2
              id="recognition-heading"
              className="display text-[clamp(3rem,6.4vw,6.8rem)] md:col-span-7"
            >
              Nice things
              <br />
              people <span className="serif lowercase">said.</span>
            </h2>
            <p className="max-w-sm text-[0.95rem] leading-[1.65] text-ink/55 md:col-span-4 md:col-start-9" data-reveal>
              We don&apos;t do it for the trophies. But we do keep them by the door, just in case
              anyone asks.
            </p>
          </div>

          <div className="border-b border-line-light" data-reveal>
            {awards.map((award) => (
              <div
                key={`${award.year}-${award.title}`}
                className="group grid grid-cols-[3.2rem_1fr] items-baseline gap-4 border-t border-line-light py-5 transition-colors duration-300 hover:bg-ink/[0.035] sm:grid-cols-[4.5rem_1.4fr_1fr_1fr] sm:gap-6"
              >
                <span className="mono-label text-ink/35">{award.year}</span>
                <span className="text-[1rem] font-medium tracking-[-0.02em]">{award.title}</span>
                <span className="mono-label col-start-2 text-ink/45 sm:col-start-auto">
                  {award.body}
                </span>
                <span className="mono-label text-ink/30 sm:text-right">{award.project}</span>
              </div>
            ))}
          </div>

          <div className="mt-20">
            <div className="mb-6 flex items-center justify-between">
              <span className="mono-label text-ink/40">In good company</span>
              <span className="mono-label text-ink/40">Since 2016</span>
            </div>
            <Marquee
              items={clients}
              duration={40}
              reverse
              className="border-y border-line-light py-5"
              itemClassName="display text-[clamp(2.2rem,5vw,5.2rem)] text-ink/75"
              separator={<Asterisk className="h-4 w-4 text-ink/30 sm:h-5 sm:w-5" />}
            />
          </div>
        </div>
      </section>

      <CtaSection />
    </div>
  );
}
