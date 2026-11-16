import { useRef } from "react";
import { usePageMotion } from "../hooks/usePageMotion";
import { TransitionLink } from "../components/TransitionLink";
import { Arrow } from "../components/Icons";

export function NotFound() {
  const pageRef = useRef<HTMLDivElement>(null);
  usePageMotion(pageRef);

  return (
    <div ref={pageRef} className="bg-ink text-paper">
      <section className="flex min-h-svh flex-col justify-between edge pb-8 pt-28 sm:pt-36">
        <div className="flex items-center justify-between border-b border-line-dark pb-5">
          <span className="mono-label text-paper/35">NOEMA® / Error</span>
          <span className="mono-label text-paper/35">404</span>
        </div>

        <div className="py-20">
          <p className="mono-label mb-6 text-paper/40" data-reveal>
            This one got away
          </p>
          <h1
            data-line-reveal
            aria-label="Off the map."
            className="display-tight text-[clamp(4.8rem,17vw,18rem)]"
          >
            <span className="line-mask">
              <span className="line-inner">Off the</span>
            </span>
            <span className="line-mask">
              <span className="line-inner">
                map<span className="text-signal">.</span>
              </span>
            </span>
          </h1>
          <div className="mt-10 grid gap-8 border-t border-line-dark pt-5 sm:grid-cols-2">
            <p className="max-w-sm text-[0.95rem] leading-[1.65] text-paper/50" data-reveal>
              The page you were looking for has moved, vanished or never existed in the first
              place. These things happen.
            </p>
            <div className="sm:flex sm:justify-end" data-reveal>
              <TransitionLink
                to="/"
                className="group inline-flex items-center gap-3"
                data-cursor="Back home"
              >
                <span className="mono-label">Return to the studio</span>
                <span className="grid h-10 w-10 place-items-center rounded-full border border-paper/25 transition-all duration-500 group-hover:rotate-45 group-hover:border-signal group-hover:bg-signal group-hover:text-ink">
                  <Arrow className="h-4 w-4" />
                </span>
              </TransitionLink>
            </div>
          </div>
        </div>

        <div className="flex items-end justify-between border-t border-line-dark pt-4">
          <span className="mono-label text-paper/30">Nothing to see here</span>
          <span className="mono-label text-paper/30">Los Angeles / Berlin</span>
        </div>
      </section>
    </div>
  );
}
