import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { projects, categories, type ProjectCategory } from "../data/projects";
import { ProjectCard } from "../components/ProjectCard";
import { CtaSection } from "../components/CtaSection";
import { usePageMotion } from "../hooks/usePageMotion";
import { useReducedMotion } from "../hooks/useMediaQuery";
import { Arrow, Asterisk, Marker } from "../components/Icons";
import { TransitionLink } from "../components/TransitionLink";

type ActiveCategory = "All" | ProjectCategory;

const cardLayouts = [
  { container: "lg:col-span-7", aspect: "4 / 3" },
  {
    container: "sm:mt-[10vh] lg:col-span-4 lg:col-start-9 lg:mt-[16vh]",
    aspect: "4 / 5",
  },
  { container: "lg:col-span-5 lg:mt-[2vh]", aspect: "4 / 5" },
  {
    container: "sm:mt-[10vh] lg:col-span-5 lg:col-start-8 lg:mt-[12vh]",
    aspect: "4 / 3",
  },
  { container: "lg:col-span-4 lg:-mt-[2vh]", aspect: "4 / 5" },
  {
    container: "sm:mt-[10vh] lg:col-span-6 lg:col-start-7 lg:mt-[10vh]",
    aspect: "4 / 3",
  },
];

export function Work() {
  const pageRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<ActiveCategory>("All");

  usePageMotion(pageRef);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  useLayoutEffect(() => {
    if (reducedMotion || !gridRef.current) return;
    const context = gsap.context(() => {
      gsap.fromTo(
        "[data-work-card]",
        { autoAlpha: 0, y: 34 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.075,
          ease: "power3.out",
        },
      );
    }, gridRef);

    return () => context.revert();
  }, [activeCategory, reducedMotion]);

  return (
    <div ref={pageRef}>
      <section className="relative overflow-hidden bg-ink pb-[clamp(3rem,6vw,6rem)] pt-28 text-paper sm:pt-36">
        <div className="pointer-events-none absolute inset-0 opacity-50">
          <div className="absolute inset-y-0 left-[25%] w-px bg-paper/[0.045]" />
          <div className="absolute inset-y-0 left-[50%] w-px bg-paper/[0.045]" />
          <div className="absolute inset-y-0 left-[75%] w-px bg-paper/[0.045]" />
        </div>

        <div className="relative edge">
          <div className="flex items-center justify-between border-b border-line-dark pb-5">
            <div className="flex items-center gap-3">
              <span className="mono-label text-paper/30">NOEMA®</span>
              <span className="h-2.5 w-px bg-paper/20" />
              <span className="mono-label">Index / Work</span>
            </div>
            <span className="mono-label text-paper/35">
              {String(projects.length).padStart(2, "0")} projects
            </span>
          </div>

          <div className="grid gap-10 pb-6 pt-14 md:grid-cols-12 md:items-end md:pt-20">
            <div className="md:col-span-9">
              <h1
                data-line-reveal
                className="display-tight text-[clamp(5rem,17vw,18rem)]"
              >
                <span className="line-mask">
                  <span className="line-inner">
                    Work<span className="text-signal">.</span>
                  </span>
                </span>
              </h1>
            </div>
            <div className="md:col-span-3 md:pb-3" data-reveal>
              <p className="max-w-xs text-[0.95rem] leading-[1.6] text-paper/55">
                A record of worlds built, questions asked and rules gently broken. Made with
                people who care what things feel like.
              </p>
              <div className="mt-6 flex items-center gap-2">
                <Marker className="h-2 w-2 text-signal" />
                <span className="mono-label text-paper/35">Selected 2023 — 2026</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-5 border-t border-line-dark pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={activeCategory === category}
                  data-cursor="Filter"
                  className={`mono-label border-b pb-1 transition-colors duration-300 ${
                    activeCategory === category
                      ? "border-signal text-paper"
                      : "border-transparent text-paper/35 hover:text-paper/75"
                  }`}
                >
                  {category}
                  <sup className="ml-1 text-[0.65em] text-paper/30">
                    {category === "All"
                      ? projects.length
                      : projects.filter((project) => project.category === category).length}
                  </sup>
                </button>
              ))}
            </div>
            <span className="mono-label hidden text-paper/25 sm:block">
              Select a discipline to filter
            </span>
          </div>
        </div>
      </section>

      <section className="bg-ink pb-[clamp(5rem,10vw,10rem)] text-paper">
        <div className="edge">
          <div
            ref={gridRef}
            className="grid grid-cols-1 gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-y-20"
          >
            {filteredProjects.map((project, index) => {
              const layout = cardLayouts[index % cardLayouts.length];
              return (
                <div key={project.slug} data-work-card className={layout.container}>
                  <ProjectCard
                    project={project}
                    aspect={layout.aspect}
                    revealImage={false}
                    priority={index < 2}
                  />
                </div>
              );
            })}
          </div>

          <div className="mt-20 flex flex-col items-center justify-between gap-6 border-t border-line-dark pt-6 sm:mt-28 sm:flex-row">
            <div className="flex items-center gap-3" aria-live="polite">
              <Asterisk className="h-5 w-5 text-signal" />
              <p className="mono-label text-paper/40">
                {String(filteredProjects.length).padStart(2, "0")} of{" "}
                {String(projects.length).padStart(2, "0")} projects shown
              </p>
            </div>
            <TransitionLink
              to="/contact"
              className="group flex items-center gap-3"
              data-cursor="Start a project"
            >
              <span className="mono-label">Your project could be next</span>
              <span className="grid h-9 w-9 place-items-center rounded-full border border-paper/25 transition-all duration-500 group-hover:rotate-45 group-hover:border-signal group-hover:bg-signal group-hover:text-ink">
                <Arrow className="h-3.5 w-3.5" />
              </span>
            </TransitionLink>
          </div>
        </div>
      </section>

      <CtaSection />
    </div>
  );
}
