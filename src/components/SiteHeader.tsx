import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useExperience } from "../contexts/ExperienceContext";
import { useReducedMotion } from "../hooks/useMediaQuery";
import { useCurrentTime } from "../lib/smoothScroll";
import { TransitionLink } from "./TransitionLink";
import { SoundButton } from "./SoundButton";
import { Marker } from "./Icons";

export function SiteHeader() {
  const { ready, menuOpen, openMenu } = useExperience();
  const headerRef = useRef<HTMLElement>(null);
  const animatedRef = useRef(false);
  const reducedMotion = useReducedMotion();
  const [hidden, setHidden] = useState(false);
  const losAngelesTime = useCurrentTime("America/Los_Angeles");

  useLayoutEffect(() => {
    const header = headerRef.current;
    if (!header || !ready || animatedRef.current) return;
    animatedRef.current = true;

    if (reducedMotion) return;
    const context = gsap.context(() => {
      gsap.fromTo(
        "[data-header-item]",
        { y: -18, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          delay: 0.15,
        },
      );
    }, header);

    return () => context.revert();
  }, [ready, reducedMotion]);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      ticking = false;
      if (menuOpen) return;
      const currentY = window.scrollY;
      const delta = currentY - lastY;

      if (currentY < 90) {
        setHidden(false);
      } else if (Math.abs(delta) > 6) {
        setHidden(delta > 0);
      }

      lastY = currentY;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-[150] mix-blend-difference transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        menuOpen ? "pointer-events-none opacity-0" : "opacity-100"
      } ${hidden && !menuOpen ? "-translate-y-full" : "translate-y-0"}`}
    >
      <div className="flex items-center justify-between edge py-5 text-paper sm:py-6">
        <TransitionLink
          to="/"
          aria-label="NOEMA — home"
          data-header-item
          className="group inline-flex items-baseline gap-0.5"
        >
          <span className="font-sans text-[1.15rem] font-semibold uppercase leading-none tracking-[-0.06em] sm:text-[1.35rem]">
            NOEMA
          </span>
          <span className="serif text-[0.65rem] leading-none">®</span>
        </TransitionLink>

        <div
          data-header-item
          className="mono-label pointer-events-none absolute left-1/2 hidden -translate-x-1/2 items-center gap-2 text-paper/70 lg:flex"
        >
          <Marker className="h-2 w-2 text-signal" />
          <span>Independent creative studio — LA / BERLIN</span>
          <span className="ml-1 text-paper/40">{losAngelesTime} PST</span>
        </div>

        <div data-header-item className="flex items-center gap-5 sm:gap-7">
          <SoundButton />
          <button
            type="button"
            onClick={openMenu}
            aria-expanded={menuOpen}
            aria-label="Open menu"
            data-cursor="Open menu"
            className="group flex items-center gap-2.5 py-1"
          >
            <span className="mono-label hidden sm:inline">Menu</span>
            <span aria-hidden="true" className="flex w-4 flex-col items-end gap-[3px]">
              <span className="h-px w-full bg-current transition-all duration-300 group-hover:w-2/3" />
              <span className="h-px w-full bg-current transition-all duration-300 group-hover:w-full" />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
