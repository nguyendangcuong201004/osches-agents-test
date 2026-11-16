import { useRef } from "react";
import { useParams } from "react-router-dom";
import { getNextProject, getProject, projects } from "../data/projects";
import { usePageMotion } from "../hooks/usePageMotion";
import { TransitionLink } from "../components/TransitionLink";
import { Arrow, Asterisk, Marker } from "../components/Icons";
import { NotFound } from "./NotFound";
import { RotatingBadge } from "../components/RotatingBadge";

export function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);
  const pageRef = useRef<HTMLDivElement>(null);
  usePageMotion(pageRef);

  if (!project) return <NotFound />;

  const nextProject = getNextProject(project.slug);
  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const titleWords = project.title.split(" ");

  return (
    <div ref={pageRef}>
      <section
        style={{ backgroundColor: project.accent, color: project.accentInk }}
        className="relative overflow-hidden pt-28 sm:pt-36"
        aria-labelledby="project-heading"
      >
        <div className="pointer-events-none absolute inset-0 opacity-20">
          <div className="absolute inset-y-0 left-[25%] w-px bg-current" />
          <div className="absolute inset-y-0 left-[50%] w-px bg-current" />
          <div className="absolute inset-y-0 left-[75%] w-px bg-current" />
        </div>

        <div className="relative edge">
          <div className="flex items-center justify-between border-b border-current/25 pb-5">
            <TransitionLink
              to="/work"
              className="group flex items-center gap-2.5"
              data-cursor="All work"
            >
              <span className="grid h-7 w-7 place-items-center rounded-full border border-current/25 transition-transform duration-500 group-hover:-translate-x-1">
                <Arrow className="h-3 w-3" direction="down-left" />
              </span>
              <span className="mono-label">All work</span>
            </TransitionLink>
            <div className="flex items-center gap-4">
              <span className="mono-label opacity-50">
                Project {project.number} / {String(projects.length).padStart(2, "0")}
              </span>
              <span className="h-2.5 w-px bg-current/30" />
              <span className="mono-label">{project.category}</span>
            </div>
          </div>

          <div className="grid gap-8 pb-8 pt-10 md:grid-cols-12 md:items-end md:pt-14">
            <h1
              id="project-heading"
              aria-label={project.title}
              data-line-reveal
              className="display-tight text-[clamp(3.6rem,14.5vw,15rem)] md:col-span-9"
            >
              {titleWords.map((word) => (
                <span key={word} className="line-mask">
                  <span className="line-inner">{word}</span>
                </span>
              ))}
            </h1>
            <div className="flex flex-col gap-5 md:col-span-3 md:items-end md:pb-3 md:text-right">
              <p className="serif max-w-[15rem] text-[clamp(1.3rem,2.2vw,2rem)] leading-[1.1]">
                {project.tagline}
              </p>
              <div className="flex items-center gap-2">
                <Marker className="h-1.5 w-1.5" />
                <span className="mono-label opacity-55">
                  {project.year} — {project.sector}
                </span>
              </div>
            </div>
          </div>

          <div className="grid gap-6 pb-10 md:grid-cols-12 md:items-start">
            <p className="max-w-xl text-[0.95rem] leading-[1.65] opacity-65 md:col-span-5">
              {project.summary}
            </p>
            <div className="flex flex-wrap gap-2 md:col-span-5 md:col-start-8 md:justify-end">
              {project.services.slice(0, 3).map((service) => (
                <span key={service} className="mono-small rounded-full border border-current/25 px-3 py-1.5 opacity-65">
                  {service}
                </span>
              ))}
            </div>
          </div>

          <div className="relative -mx-[clamp(1.25rem,4.2vw,4.5rem)]">
            <div className="image-frame aspect-[4/5] max-h-[86svh] w-full sm:aspect-[16/10]" data-image-reveal>
              <img
                src={project.cover}
                alt={project.coverAlt}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover"
                style={{ objectPosition: project.coverPosition ?? "center" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent" />
              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between sm:inset-x-6 sm:bottom-6">
                <span className="mono-label text-paper/80">Hero image / {project.client}</span>
                <RotatingBadge
                  id={`project-badge-${project.slug}`}
                  text={`${project.title.toUpperCase()} · NOEMA STUDIO · ${project.year} · `}
                  className="absolute bottom-0 right-0 h-24 w-24 rounded-full bg-ink/55 p-3 text-paper backdrop-blur-md sm:h-32 sm:w-32"
                >
                  <Asterisk className="h-5 w-5 text-signal" />
                </RotatingBadge>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink py-[clamp(5rem,10vw,10rem)] text-paper" aria-labelledby="overview-heading">
        <div className="edge">
          <div className="flex items-center justify-between border-b border-line-dark pb-5">
            <div className="flex items-center gap-3">
              <span className="mono-label text-paper/35">(01)</span>
              <span className="mono-label">Overview</span>
            </div>
            <span className="mono-label text-paper/35">The premise</span>
          </div>

          <div className="grid gap-12 pt-12 md:grid-cols-12 md:gap-8 md:pt-20">
            <h2
              id="overview-heading"
              data-line-reveal
              className="text-[clamp(1.9rem,3.8vw,4.1rem)] font-medium leading-[1.08] tracking-[-0.05em] md:col-span-8"
            >
              <span className="line-mask">
                <span className="line-inner">{project.intro}</span>
              </span>
            </h2>

            <div className="md:col-span-3 md:col-start-10">
              <dl className="border-b border-line-dark">
                {[
                  ["Client", project.client],
                  ["Year", project.year],
                  ["Sector", project.sector],
                  ["Services", project.services.slice(0, 3).join(", ")],
                ].map(([label, value]) => (
                  <div key={label} className="grid grid-cols-[5rem_1fr] gap-3 border-t border-line-dark py-3">
                    <dt className="mono-label pt-0.5 text-paper/30">{label}</dt>
                    <dd className="text-[0.85rem] leading-[1.45] text-paper/65">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.services.map((service) => (
                  <span key={service} className="mono-small rounded-full border border-paper/15 px-2.5 py-1 text-paper/40">
                    {service}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-16 grid gap-10 border-t border-line-dark pt-10 md:mt-24 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-3">
              <span className="mono-label text-paper/35">The brief</span>
            </div>
            <div className="md:col-span-5">
              <h3 className="text-[clamp(1.4rem,2.2vw,2rem)] leading-[1.15] tracking-[-0.035em]">
                The challenge
              </h3>
              <p className="mt-4 text-[0.95rem] leading-[1.7] text-paper/55" data-reveal>
                {project.challenge}
              </p>
            </div>
            <div className="md:col-span-4">
              <h3 className="text-[clamp(1.4rem,2.2vw,2rem)] leading-[1.15] tracking-[-0.035em]">
                The approach
              </h3>
              <p className="mt-4 text-[0.95rem] leading-[1.7] text-paper/55" data-reveal>
                {project.approach}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        className="relative overflow-hidden py-[clamp(1rem,2vw,2rem)]"
        style={{ backgroundColor: project.accent, color: project.accentInk }}
        aria-label="Project visual study"
      >
        <div className="image-frame aspect-[4/5] w-full sm:aspect-[21/9]">
          <div className="absolute inset-[-5%]" data-parallax="4">
            <img
              src={project.secondary}
              alt={project.secondaryAlt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent" />
          <div className="absolute inset-x-4 bottom-4 flex items-end justify-between sm:inset-x-6 sm:bottom-6">
            <span className="mono-label text-paper/80">Art direction / Frame {project.number}.A</span>
            <span className="mono-label text-paper/60">{project.client}</span>
          </div>
        </div>
      </section>

      <section className="bg-ink py-[clamp(5rem,10vw,10rem)] text-paper">
        <div className="edge">
          <div className="grid gap-12 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-7" data-parallax-parent>
              <div className="image-frame aspect-[4/5]" data-image-reveal>
                <div className="absolute inset-[-6%]" data-parallax="5">
                  <img
                    src={project.detail}
                    alt={project.detailAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 mono-label text-paper/80">
                  Detail / Frame {project.number}.B
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between md:col-span-4 md:col-start-9">
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <span className="mono-label text-paper/35">(02)</span>
                  <span className="mono-label">Outcome</span>
                </div>
                <h2
                  data-line-reveal
                  className="text-[clamp(2.2rem,3.9vw,4rem)] font-medium leading-[1.02] tracking-[-0.05em]"
                >
                  <span className="line-mask">
                    <span className="line-inner">Made to</span>
                  </span>
                  <span className="line-mask">
                    <span className="line-inner">
                      <span className="serif lowercase">move things.</span>
                    </span>
                  </span>
                </h2>
                <p className="mt-6 text-[0.95rem] leading-[1.7] text-paper/55" data-reveal>
                  {project.outcome}
                </p>
              </div>

              <div className="mt-12 border-t border-line-dark pt-5" data-stagger>
                {project.stats.map((stat) => (
                  <div key={stat.label} className="flex items-baseline justify-between gap-4 border-b border-line-dark py-4">
                    <span className="display text-[clamp(1.8rem,3vw,2.75rem)] leading-none" style={{ color: project.accent }}>
                      {stat.value}
                    </span>
                    <span className="mono-label max-w-[10rem] text-right text-paper/40">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-16 grid gap-8 border-t border-line-dark pt-8 md:mt-24 md:grid-cols-12">
            <div className="md:col-span-3">
              <span className="mono-label text-paper/35">Selected credits</span>
            </div>
            <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2 md:col-span-8 md:col-start-5 lg:grid-cols-4">
              {project.credits.map((credit) => (
                <div key={credit.role}>
                  <p className="mono-small text-paper/30">{credit.role}</p>
                  <p className="mt-1 text-[0.9rem] text-paper/65">{credit.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        style={{ backgroundColor: project.accent, color: project.accentInk }}
        className="relative overflow-hidden py-[clamp(5rem,10vw,10rem)]"
        aria-labelledby="project-quote"
      >
        <Asterisk className="pointer-events-none absolute -right-[8vw] top-[-8vw] h-[38vw] w-[38vw] opacity-[0.08]" />
        <div className="relative edge">
          <div className="mb-12 flex items-center justify-between border-b border-current/25 pb-5">
            <div className="flex items-center gap-3">
              <span className="mono-label opacity-45">(03)</span>
              <span className="mono-label">In their words</span>
            </div>
            <span className="mono-label opacity-45">{project.client}</span>
          </div>

          <blockquote
            id="project-quote"
            data-line-reveal
            className="max-w-[72rem] text-[clamp(2.1rem,5vw,5.4rem)] font-medium leading-[1.01] tracking-[-0.055em]"
          >
            <span className="line-mask">
              <span className="line-inner">&ldquo;{project.quote.text}&rdquo;</span>
            </span>
          </blockquote>
          <div className="mt-8 flex items-center justify-between gap-5 border-t border-current/25 pt-4">
            <div className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              <span className="mono-label opacity-60">
                {project.quote.author} — {project.quote.role}
              </span>
            </div>
            <span className="mono-label hidden opacity-40 sm:block">NOEMA® / {project.year}</span>
          </div>
        </div>
      </section>

      <section className="bg-ink text-paper">
        <TransitionLink
          to={`/work/${nextProject.slug}`}
          className="group relative block min-h-[78svh] overflow-hidden"
          data-cursor="Next project"
          aria-label={`Next project — ${nextProject.title}`}
        >
          <img
            src={nextProject.cover}
            alt={nextProject.coverAlt}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover opacity-55 transition-all duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035] group-hover:opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/20 to-ink/85" />

          <div className="relative flex min-h-[78svh] flex-col justify-between edge py-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                <span className="mono-label text-paper/55">Next project</span>
              </div>
              <span className="mono-label text-paper/45">
                {nextProject.number} / {String(projects.length).padStart(2, "0")}
              </span>
            </div>

            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mono-label mb-4 text-paper/45">{nextProject.category}</p>
                <h2 className="display-tight text-[clamp(3.4rem,11vw,11rem)]">
                  {nextProject.title.split(" ").map((word) => (
                    <span key={word} className="block leading-[0.78]">
                      {word}
                    </span>
                  ))}
                </h2>
              </div>
              <span className="flex items-center gap-4 self-start sm:self-end">
                <span className="mono-label text-paper/45">View project</span>
                <span className="grid h-16 w-16 place-items-center rounded-full border border-paper/30 transition-all duration-500 group-hover:rotate-45 group-hover:border-signal group-hover:bg-signal group-hover:text-ink sm:h-20 sm:w-20">
                  <Arrow className="h-6 w-6 sm:h-7 sm:w-7" />
                </span>
              </span>
            </div>
          </div>
        </TransitionLink>
      </section>

      <div className="bg-ink text-paper">
        <div className="edge flex items-center justify-between border-t border-line-dark py-5">
          <span className="mono-label text-paper/30">
            {project.slug} / Case study {String(currentIndex + 1).padStart(2, "0")}
          </span>
          <TransitionLink to="/work" className="mono-label link-line text-paper/50 hover:text-paper">
            Back to all work
          </TransitionLink>
        </div>
      </div>
    </div>
  );
}
