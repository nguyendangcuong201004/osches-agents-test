import { useRef, type PointerEvent } from "react";
import { TransitionLink } from "./TransitionLink";
import { Magnetic } from "./Magnetic";
import { Arrow, Asterisk } from "./Icons";

export function CtaSection() {
  const panelRef = useRef<HTMLElement>(null);

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const panel = panelRef.current;
    if (!panel) return;
    const bounds = panel.getBoundingClientRect();
    panel.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
    panel.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
  };

  return (
    <section
      ref={panelRef}
      onPointerMove={onPointerMove}
      className="cta-panel relative overflow-hidden bg-signal text-ink"
      aria-labelledby="cta-heading"
    >
      <div className="cta-spotlight pointer-events-none absolute inset-0" />
      <Asterisk className="pointer-events-none absolute -right-[12vw] top-[5%] h-[55vw] w-[55vw] text-ink/[0.06]" />

      <div className="relative flex min-h-[92svh] flex-col justify-between edge pb-8 pt-8 sm:pb-12 sm:pt-10">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-ink" />
            <span className="mono-label">Open for selected projects</span>
          </div>
          <span className="mono-label text-ink/50">New business / 2026—27</span>
        </div>

        <div className="py-[clamp(4rem,10vh,8rem)]" data-line-reveal>
          <h2
            id="cta-heading"
            className="display-tight text-[clamp(2.65rem,10.8vw,11.5rem)]"
          >
            <span className="line-mask">
              <span className="line-inner">Let&apos;s make</span>
            </span>
            <span className="line-mask">
              <span className="line-inner">
                <span className="serif lowercase">something</span>
              </span>
            </span>
            <span className="line-mask">
              <span className="line-inner">
                unforgettable<span className="text-[0.5em] align-top">®</span>
              </span>
            </span>
          </h2>
        </div>

        <div className="grid items-end gap-9 border-t border-ink/25 pt-6 sm:grid-cols-[1fr_auto] sm:gap-10 sm:pt-8">
          <div className="grid max-w-2xl gap-6 sm:grid-cols-2">
            <p className="max-w-xs text-[clamp(0.95rem,1.2vw,1.1rem)] leading-[1.5] text-ink/70">
              Have a feeling, a question or a beautifully unreasonable idea? We&apos;d love to
              hear it.
            </p>
            <div className="flex flex-col gap-1.5 sm:justify-self-end">
              <span className="mono-label text-ink/45">Say hello</span>
              <a
                href="mailto:hello@noema.studio"
                className="link-line w-fit text-[clamp(1.1rem,1.8vw,1.5rem)] tracking-[-0.035em]"
                data-cursor="Email us"
              >
                hello@noema.studio
              </a>
            </div>
          </div>

          <Magnetic className="justify-self-start sm:justify-self-end" strength={0.22}>
            <TransitionLink
              to="/contact"
              data-cursor="Let's talk"
              aria-label="Start a project with NOEMA"
              className="group relative grid h-36 w-36 place-items-center overflow-hidden rounded-full bg-ink text-paper transition-colors duration-500 hover:text-signal sm:h-44 sm:w-44"
            >
              <span className="mono-label relative z-10 text-center leading-[1.5]">
                Start a
                <br />
                project
              </span>
              <Arrow className="absolute right-5 top-5 h-4 w-4 transition-transform duration-500 group-hover:rotate-45 sm:right-7 sm:top-7" />
              <span className="absolute inset-2 scale-90 rounded-full border border-paper/15 opacity-0 transition-all duration-700 group-hover:scale-100 group-hover:opacity-100" />
            </TransitionLink>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
