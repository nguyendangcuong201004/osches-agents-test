import type { Project } from "../data/projects";
import { TransitionLink } from "./TransitionLink";
import { Arrow } from "./Icons";

interface ProjectCardProps {
  project: Project;
  aspect?: string;
  className?: string;
  priority?: boolean;
  revealImage?: boolean;
}

export function ProjectCard({
  project,
  aspect = "4 / 3",
  className = "",
  priority = false,
  revealImage = true,
}: ProjectCardProps) {
  return (
    <TransitionLink
      to={`/work/${project.slug}`}
      className={`group block ${className}`}
      data-cursor="View project"
      aria-label={`${project.title} — ${project.tagline}`}
    >
      <div
        className="image-frame"
        style={{ aspectRatio: aspect }}
        data-image-reveal={revealImage ? "" : undefined}
      >
        <img
          src={project.cover}
          alt={project.coverAlt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          style={{ objectPosition: project.coverPosition ?? "center" }}
          className="transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-ink/5 opacity-60 transition-opacity duration-700 group-hover:opacity-20" />

        <div className="absolute inset-x-4 top-4 flex items-center justify-between sm:inset-x-5 sm:top-5">
          <span className="glass-panel px-2.5 py-1.5 text-paper/75">
            <span className="mono-small">{project.category}</span>
          </span>
          <span className="glass-panel px-2.5 py-1.5 text-paper/75">
            <span className="mono-small">{project.year}</span>
          </span>
        </div>

        <span className="absolute bottom-4 right-4 grid h-11 w-11 translate-y-2 place-items-center rounded-full border border-paper/35 bg-ink/20 text-paper opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:bottom-5 sm:right-5 sm:h-14 sm:w-14">
          <Arrow className="h-4 w-4 sm:h-5 sm:w-5" />
        </span>
      </div>

      <div className="mt-4 border-t border-line-dark pt-3">
        <div className="flex items-center justify-between gap-4 text-paper/45">
          <div className="flex min-w-0 items-center gap-3">
            <span className="mono-label">{project.number}</span>
            <span className="h-2.5 w-px shrink-0 bg-paper/20" />
            <span className="mono-label truncate">{project.client}</span>
          </div>
          <span className="mono-label shrink-0 text-right text-paper/35">{project.sector}</span>
        </div>
        <h3 className="display mt-2 flex items-baseline gap-2 text-[clamp(2.2rem,3.8vw,4.75rem)]">
          {project.title}
          <span className="project-title-arrow inline-block shrink-0 text-[0.32em] text-paper/40">
            <Arrow className="h-[1em] w-[1em]" />
          </span>
        </h3>
        <p className="mt-2 max-w-md text-[0.85rem] leading-relaxed text-paper/55">
          {project.tagline}
        </p>
      </div>
    </TransitionLink>
  );
}
