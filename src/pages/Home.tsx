import { lazy, Suspense, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { TransitionLink } from "../components/TransitionLink";
import { useExperience } from "../contexts/ExperienceContext";
import { useReducedMotion } from "../hooks/useMediaQuery";
import { usePageMotion } from "../hooks/usePageMotion";
import { projects } from "../data/projects";
import { ProjectCard } from "../components/ProjectCard";
import { Arrow, Asterisk, Marker } from "../components/Icons";
import { Capabilities } from "../components/Capabilities";
import { Marquee } from "../components/Marquee";
import { RotatingBadge } from "../components/RotatingBadge";
import { CtaSection } from "../components/CtaSection";

const ChromeObject = lazy(() =>
  import("../components/ChromeObject").then((module) => ({ default: module.ChromeObject })),
);

const featuredProjects = projects.filter((project) => project.featured);
const clients = [
  "Maison Iris",
  "Forma Group",
  "Orbit Foundation",
  "Nocturne Radio",
  "The Climate Archive",
  "Chroma Festival",
  "Slowform",
  "New Atlas",
];

export function Home() {
  const pageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const { ready } = useExperience();
  const reducedMotion = useReducedMotion();

  usePageMotion(pageRef);

  useLayoutEffect(() => {
    if (!ready || !heroRef.current) return;
    if (reducedMotion) return;

    const context = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: "power4.out" } });

      intro
        .fromTo(
          "[data-hero-line] .line-inner",
          { yPercent: 116, rotate: 2.5 },
          { yPercent: 0, rotate: 0, duration: 1.3, stagger: 0.1 },
        )
        .fromTo(
          "[data-hero-fade]",
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.07 },
          "-=0.85",
        )
        .fromTo(
          "[data-hero-visual]",
          { autoAlpha: 0, scale: 0.91 },
          { autoAlpha: 1, scale: 1, duration: 1.7, ease: "power3.out" },
          0.15,
        )
        .fromTo(
          "[data-hero-line-rule]",
          { scaleX: 0 },
          { scaleX: 1, duration: 1.2, ease: "expo.inOut" },
          0.7,
        );

      gsap.to("[data-hero-title]", {
        yPercent: 16,
        autoAlpha: 0.22,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to("[data-hero-visual]", {
        yPercent: 16,
        scale: 1.06,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to("[data-hero-grid]", {
        yPercent: 7,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, heroRef);

    return () => {
      context.revert();
    };
  }, [ready, reducedMotion]);

  return (
    <div ref={pageRef}>
      <section
        ref={heroRef}
        className="relative min-h-[100svh] overflow-hidden bg-ink text-paper"
        aria-labelledby="hero-heading"
      >
        <div className="absolute inset-0" data-hero-grid>
          <div className="hero-glow absolute inset-0" />
          <div className="absolute inset-y-0 left-[25%] w-px bg-paper/[0.055]" />
          <div className="absolute inset-y-0 left-[50%] w-px bg-paper/[0.055]" />
          <div className="absolute inset-y-0 left-[75%] w-px bg-paper/[0.055]" />
          <div className="absolute inset-x-0 top-[33%] h-px bg-paper/[0.04]" />
          <div className="absolute inset-x-0 top-[66%] h-px bg-paper/[0.04]" />
        </div>

        <div
          data-hero-visual
          className="absolute left-1/2 top-[8%] h-[70vh] w-[118vw] -translate-x-1/2 sm:top-[3%] sm:h-[86vh] sm:w-[88vw] md:left-auto md:right-[-5vw] md:top-[-5vh] md:h-[112vh] md:w-[72vw] md:translate-x-0 lg:w-[64vw]"
        >
          <Suspense fallback={<div className="webgl-fallback h-full w-full" />}>
            <ChromeObject />
          </Suspense>
        </div>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/55 via-transparent to-transparent" />

        <div className="relative z-10 flex min-h-[100svh] flex-col justify-between edge pb-5 pt-24 sm:pb-7 sm:pt-28 md:pt-32">
          <div className="flex items-start justify-between gap-5">
            <div data-hero-fade className="flex items-center gap-3">
              <Marker className="h-2.5 w-2.5 text-signal" />
              <span className="mono-label text-paper/55">
                Independent creative studio
                <span className="ml-2 hidden text-paper/30 sm:inline">Est. 2016</span>
              </span>
            </div>
          </div>

          <div className="mt-auto">
            <div className="grid gap-8 pt-[clamp(5rem,20vh,15rem)] lg:grid-cols-12 lg:items-end">
              <div data-hero-title className="lg:col-span-9">
                <div className="mb-4 h-px w-full origin-left bg-paper/20" data-hero-line-rule />
                <h1
                  id="hero-heading"
                  aria-label="We make the unseen felt."
                  className="hero-heading display-tight"
                >
                  <span className="line-mask" data-hero-line>
                    <span className="line-inner">We make</span>
                  </span>
                  <span className="line-mask" data-hero-line>
                    <span className="line-inner serif lowercase">the unseen</span>
                  </span>
                  <span className="line-mask" data-hero-line>
                    <span className="line-inner">
                      felt<span className="text-signal">.</span>
                    </span>
                  </span>
                </h1>
              </div>

              <div className="flex flex-col gap-5 pb-2 lg:col-span-3 lg:items-end lg:text-right">
                <p
                  data-hero-fade
                  className="max-w-[20rem] text-[clamp(0.9rem,1.1vw,1.05rem)] leading-[1.55] text-paper/75 [text-shadow:0_1px_24px_rgba(0,0,0,0.65)]"
                >
                  An independent studio turning ambitious ideas into digital experiences you
                  can feel.
                </p>
                <TransitionLink
                  to="/work"
                  data-hero-fade
                  data-cursor="See the work"
                  className="group inline-flex items-center gap-3"
                >
                  <span className="mono-label">See selected work</span>
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-paper/25 transition-all duration-500 group-hover:rotate-45 group-hover:border-signal group-hover:bg-signal group-hover:text-ink">
                    <Arrow className="h-3.5 w-3.5" />
                  </span>
                </TransitionLink>
              </div>
            </div>

            <div
              data-hero-fade
              className="mt-6 grid gap-5 border-t border-line-dark pt-4 sm:mt-9 sm:grid-cols-3 sm:gap-8"
            >
              <div className="flex items-center gap-2.5">
                <span className="scroll-mark" aria-hidden="true">
                  <span className="scroll-mark__line" />
                </span>
                <span className="mono-label text-paper/45">Scroll to explore</span>
              </div>
              <div className="hidden gap-12 sm:flex sm:justify-center">
                <span className="mono-label text-paper/35">34°05′N 118°15′W</span>
                <span className="mono-label hidden text-paper/35 md:inline">Volume 01 / 2026</span>
              </div>
              <div className="hidden justify-end sm:flex">
                <span className="mono-label text-paper/35">Creative direction, design & technology</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-paper text-ink" aria-labelledby="ethos-heading">
        <div className="absolute inset-x-0 top-0 h-px bg-ink/10" />
        <div className="edge py-[clamp(5rem,10vw,10rem)]">
          <div className="mb-14 flex items-center justify-between sm:mb-20">
            <div className="flex items-center gap-3">
              <span className="mono-label text-ink/35">(01)</span>
              <span className="mono-label">Ethos</span>
            </div>
            <span className="mono-label hidden text-ink/35 sm:block">The object of thought</span>
          </div>

          <div className="grid gap-14 lg:grid-cols-12">
            <div className="hidden lg:col-span-2 lg:block">
              <p className="mono-label sticky top-28 text-ink/40">
                Noema (n.)
                <br />
                the object of
                <br />
                thought.
              </p>
            </div>

            <div className="lg:col-span-10">
              <h2
                id="ethos-heading"
                aria-label="We turn bold ideas into digital worlds that you can feel."
                data-line-reveal
                className="max-w-[62rem] text-[clamp(2.4rem,5.75vw,6.35rem)] font-medium leading-[0.94] tracking-[-0.055em]"
              >
                <span className="line-mask">
                  <span className="line-inner">We turn bold ideas into</span>
                </span>
                <span className="line-mask">
                  <span className="line-inner">
                    digital worlds that you can <span className="serif lowercase">feel.</span>
                  </span>
                </span>
              </h2>

              <div className="mt-14 grid gap-8 border-t border-line-light pt-7 sm:grid-cols-2 lg:mt-20 lg:ml-auto lg:max-w-2xl">
                <p data-reveal className="text-[0.95rem] leading-[1.65] text-ink/60">
                  NOEMA is a small independent studio working where story, design and technology
                  meet. We partner with people who have something real to say — and help them say
                  it in a way no one has felt before.
                </p>
                <div data-reveal className="flex flex-col items-start gap-4">
                  <p className="text-[0.95rem] leading-[1.65] text-ink/60">
                    From first question to final pixel, we stay curious, hands-on and honest.
                    Because the best work happens when ego leaves the room.
                  </p>
                  <TransitionLink
                    to="/studio"
                    className="link-line mono-label mt-1 inline-flex items-center gap-2"
                    data-cursor="About us"
                  >
                    Inside the studio <Arrow className="h-3 w-3" />
                  </TransitionLink>
                </div>
              </div>

              <div
                data-stagger
                className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-line-light pt-6 sm:grid-cols-4 lg:mt-24"
              >
                {[
                  ["10+", "Years in motion"],
                  ["40+", "Awards & honours"],
                  ["14", "Humans, not teams"],
                  ["01", "Shared obsession"],
                ].map(([value, label]) => (
                  <div key={label} className="border-l border-line-light pl-4 first:border-l-0 first:pl-0 sm:first:border-l sm:first:pl-4">
                    <span className="display block text-[clamp(2.2rem,3.8vw,4rem)] leading-none">
                      {value}
                    </span>
                    <span className="mono-label mt-3 block text-ink/40">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative bg-ink pb-[clamp(5rem,10vw,10rem)] pt-[clamp(5rem,9vw,9rem)] text-paper" aria-labelledby="work-heading">
        <div className="edge">
          <div className="flex items-center justify-between border-b border-line-dark pb-5">
            <div className="flex items-center gap-3">
              <span className="mono-label text-paper/35">(02)</span>
              <span className="mono-label">Selected work</span>
            </div>
            <span className="mono-label text-paper/35">2023 — 2026</span>
          </div>

          <div className="mt-10 grid gap-8 pb-14 sm:mt-14 md:grid-cols-12 md:items-end md:pb-20">
            <h2
              id="work-heading"
              aria-label="Selected worlds."
              data-line-reveal
              className="display text-[clamp(3.3rem,8.6vw,9rem)] md:col-span-7"
            >
              <span className="line-mask">
                <span className="line-inner">Selected</span>
              </span>
              <span className="line-mask">
                <span className="line-inner">
                  <span className="serif lowercase">worlds</span>
                  <span className="text-signal">.</span>
                </span>
              </span>
            </h2>
            <p
              data-reveal
              className="max-w-sm text-[0.95rem] leading-[1.6] text-paper/50 md:col-span-3 md:col-start-9 md:pb-2"
            >
              A few places we&apos;ve built, things we&apos;ve broken and stories we&apos;ve made
              impossible to ignore.
            </p>
            <div className="md:col-span-2 md:flex md:justify-end md:pb-2">
              <TransitionLink
                to="/work"
                className="group inline-flex items-center gap-3"
                data-cursor="All projects"
              >
                <span className="mono-label">All work</span>
                <span className="grid h-9 w-9 place-items-center rounded-full border border-paper/25 transition-all duration-500 group-hover:rotate-45 group-hover:border-signal group-hover:bg-signal group-hover:text-ink">
                  <Arrow className="h-3.5 w-3.5" />
                </span>
              </TransitionLink>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-x-6 gap-y-16 md:grid-cols-12 md:gap-y-24">
            <div className="md:col-span-7">
              <ProjectCard project={featuredProjects[0]} aspect="4 / 5" priority />
            </div>
            <div className="md:col-span-4 md:col-start-9 md:mt-[18vh]">
              <ProjectCard project={featuredProjects[1]} aspect="3 / 4" />
            </div>
            <div className="md:col-span-5 md:-mt-[2vh]">
              <ProjectCard project={featuredProjects[2]} aspect="4 / 5" />
            </div>
            <div className="md:col-span-6 md:col-start-7 md:mt-[12vh]">
              <ProjectCard project={featuredProjects[3]} aspect="4 / 3" />
            </div>
          </div>

          <div className="mt-20 flex justify-center sm:mt-32">
            <TransitionLink
              to="/work"
              className="group flex items-center gap-4 rounded-full border border-paper/20 px-7 py-4 transition-colors duration-500 hover:border-signal hover:bg-signal hover:text-ink"
              data-cursor="View all"
            >
              <span className="mono-label">Explore every project</span>
              <span className="mono-label text-paper/35 transition-colors group-hover:text-ink/50">
                {String(projects.length).padStart(2, "0")}
              </span>
              <Arrow className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
            </TransitionLink>
          </div>
        </div>
      </section>

      <section className="relative bg-paper text-ink" aria-labelledby="method-heading">
        <div className="edge py-[clamp(5rem,10vw,10rem)]">
          <div className="mb-12 flex items-center justify-between border-b border-line-light pb-5 sm:mb-20">
            <div className="flex items-center gap-3">
              <span className="mono-label text-ink/35">(03)</span>
              <span className="mono-label">Capabilities</span>
            </div>
            <span className="mono-label text-ink/35">What we do / how we do it</span>
          </div>

          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <h2
                  id="method-heading"
                  className="display text-[clamp(2.9rem,5.8vw,6rem)]"
                >
                  The method
                  <br />
                  <span className="serif lowercase">to the</span>
                  <br />
                  madness.
                </h2>
                <p className="mt-7 max-w-sm text-[0.95rem] leading-[1.65] text-ink/55" data-reveal>
                  No two projects are the same. The intent behind them is. We move between
                  disciplines as one senior team, without hand-offs or black boxes.
                </p>
                <TransitionLink
                  to="/studio"
                  className="link-line mono-label mt-8 inline-flex items-center gap-2"
                  data-cursor="Our approach"
                  data-reveal
                >
                  More about the studio <Arrow className="h-3 w-3" />
                </TransitionLink>
              </div>
            </div>

            <div className="lg:col-span-8" data-reveal>
              <Capabilities />
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink pb-[clamp(5rem,10vw,10rem)] pt-[clamp(5rem,9vw,9rem)] text-paper" aria-labelledby="studio-heading">
        <div className="edge">
          <div className="flex items-center justify-between border-b border-line-dark pb-5">
            <div className="flex items-center gap-3">
              <span className="mono-label text-paper/35">(04)</span>
              <span className="mono-label">The studio</span>
            </div>
            <span className="mono-label text-paper/35">Los Angeles / Berlin</span>
          </div>

          <div className="grid gap-12 pt-12 md:grid-cols-12 md:gap-8 md:pt-20">
            <div className="flex flex-col justify-between md:col-span-5">
              <div>
                <h2
                  id="studio-heading"
                  aria-label="Small by design. Global by nature."
                  data-line-reveal
                  className="display text-[clamp(3rem,6.8vw,7.2rem)]"
                >
                  <span className="line-mask">
                    <span className="line-inner">Small by</span>
                  </span>
                  <span className="line-mask">
                    <span className="line-inner">design.</span>
                  </span>
                  <span className="line-mask">
                    <span className="line-inner serif lowercase">Global by</span>
                  </span>
                  <span className="line-mask">
                    <span className="line-inner">nature.</span>
                  </span>
                </h2>
                <p data-reveal className="mt-8 max-w-md text-[0.98rem] leading-[1.65] text-paper/55">
                  We are designers, creative technologists and producers spread across two
                  studios and too many time zones. We work close, think wide and stay involved
                  from the first sketch to the final deployment.
                </p>
              </div>

              <div data-stagger className="mt-12 grid grid-cols-2 gap-5 border-t border-line-dark pt-5">
                {[
                  ["14", "Humans"],
                  ["02", "Studios"],
                  ["10+", "Years"],
                  ["∞", "Curiosity"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <span className="display block text-[clamp(2rem,3.6vw,3.5rem)] leading-none">
                      {value}
                    </span>
                    <span className="mono-label mt-2 block text-paper/35">{label}</span>
                  </div>
                ))}
              </div>

              <TransitionLink
                to="/studio"
                className="group mt-10 inline-flex w-fit items-center gap-3"
                data-cursor="Meet the studio"
              >
                <span className="mono-label">Inside NOEMA</span>
                <span className="grid h-10 w-10 place-items-center rounded-full border border-paper/25 transition-all duration-500 group-hover:rotate-45 group-hover:border-signal group-hover:bg-signal group-hover:text-ink">
                  <Arrow className="h-4 w-4" />
                </span>
              </TransitionLink>
            </div>

            <div className="md:col-span-6 md:col-start-7" data-parallax-parent>
              <div className="image-frame aspect-[4/5] w-full" data-image-reveal>
                <div className="absolute inset-[-8%]" data-parallax="6">
                  <img
                    src="/assets/images/studio-architecture.jpg"
                    alt="Angular white architecture cut against a pale sky"
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: "68% 72%" }}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                  <span className="mono-label text-paper/75">Somewhere between the lines</span>
                </div>
                <RotatingBadge
                  id="studio-badge"
                  text="SMALL TEAM · BIG FEELINGS · NOEMA STUDIO · "
                  className="absolute right-4 top-5 h-24 w-24 text-paper sm:right-5 sm:top-5 sm:h-32 sm:w-32"
                >
                  <Asterisk className="h-6 w-6 text-signal" />
                </RotatingBadge>
              </div>
              <div className="mt-3 flex justify-between">
                <span className="mono-label text-paper/35">Fig. 01 — The space between</span>
                <span className="mono-label text-paper/35">Echo Park, 2025</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper text-ink" aria-labelledby="voices-heading">
        <div className="edge pb-[clamp(4rem,8vw,8rem)] pt-[clamp(5rem,10vw,10rem)]">
          <div className="mb-12 flex items-center justify-between border-b border-line-light pb-5 sm:mb-20">
            <div className="flex items-center gap-3">
              <span className="mono-label text-ink/35">(05)</span>
              <span className="mono-label">From the field</span>
            </div>
            <span className="mono-label text-ink/35">Kind words, no strings</span>
          </div>

          <div className="grid gap-12 lg:grid-cols-12">
            <div className="hidden lg:col-span-2 lg:flex lg:items-start">
              <Asterisk className="h-12 w-12 text-ink/25" />
            </div>
            <div className="lg:col-span-10">
              <blockquote
                id="voices-heading"
                aria-label="They understood that architecture is not a picture. It is a sequence of feelings."
                data-line-reveal
                className="max-w-[70rem] text-[clamp(2rem,4.6vw,5rem)] font-medium leading-[1.02] tracking-[-0.055em]"
              >
                <span className="line-mask">
                  <span className="line-inner">
                    &ldquo;They understood that architecture is not a picture.
                  </span>
                </span>
                <span className="line-mask">
                  <span className="line-inner">
                    It is a <span className="serif lowercase">sequence of feelings.</span>&rdquo;
                  </span>
                </span>
              </blockquote>
              <div data-reveal className="mt-8 flex items-center justify-between gap-5 border-t border-line-light pt-4">
                <div className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-ink" />
                  <span className="mono-label text-ink/55">Jonas Reiter — Partner, Forma Group</span>
                </div>
                <TransitionLink
                  to="/work/monolith"
                  className="mono-label link-line hidden items-center gap-2 sm:inline-flex"
                  data-cursor="Read case study"
                >
                  Read the case <Arrow className="h-3 w-3" />
                </TransitionLink>
              </div>
            </div>
          </div>

          <div className="mt-24 border-t border-line-light pt-8 sm:mt-32">
            <div className="mb-7 flex items-center justify-between">
              <span className="mono-label text-ink/40">In good company</span>
              <span className="mono-label text-ink/40">Clients & collaborators</span>
            </div>
            <Marquee
              items={clients}
              duration={38}
              className="border-y border-line-light py-5"
              itemClassName="display text-[clamp(2.3rem,5.2vw,5.5rem)] text-ink/75"
              separator={<Asterisk className="h-4 w-4 text-ink/30 sm:h-5 sm:w-5" />}
            />
          </div>
        </div>
      </section>

      <CtaSection />
    </div>
  );
}
