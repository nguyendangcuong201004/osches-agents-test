import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useExperience } from "../contexts/ExperienceContext";
import { getLenis } from "../lib/scroll";
import { usePageTransition } from "../contexts/PageTransitionContext";
import { useReducedMotion } from "../hooks/useMediaQuery";
import { Arrow } from "./Icons";
import { SoundButton } from "./SoundButton";

const navigation = [
  {
    label: "Home",
    index: "01",
    to: "/",
    note: "The studio",
    image: "/assets/images/project-chroma.jpg",
    alt: "Saturated abstract colour fields",
  },
  {
    label: "Work",
    index: "02",
    to: "/work",
    note: "Selected projects",
    image: "/assets/images/project-nocturne.jpg",
    alt: "A city street at night in neon light",
  },
  {
    label: "Studio",
    index: "03",
    to: "/studio",
    note: "Who we are",
    image: "/assets/images/studio-architecture.jpg",
    alt: "White angular architecture",
  },
  {
    label: "Contact",
    index: "04",
    to: "/contact",
    note: "Start something",
    image: "/assets/images/project-second-nature.jpg",
    alt: "Colourful ink in water",
  },
];

export function Menu() {
  const { menuOpen, closeMenu } = useExperience();
  const { transitionTo } = usePageTransition();
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const hasOpenedRef = useRef(false);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const [preview, setPreview] = useState(0);
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    if (overlayRef.current) {
      gsap.set(overlayRef.current, { yPercent: 100, visibility: "hidden", pointerEvents: "none" });
    }
  }, []);

  useEffect(() => {
    const root = overlayRef.current;
    if (!root) return;

    if (!menuOpen && !hasOpenedRef.current) return;

    timelineRef.current?.kill();
    const links = root.querySelectorAll<HTMLElement>("[data-menu-link]");
    const meta = root.querySelectorAll<HTMLElement>("[data-menu-meta]");
    const previewFrame = root.querySelector<HTMLElement>("[data-menu-preview]");
    const timeline = gsap.timeline();
    timelineRef.current = timeline;

    if (menuOpen) {
      if (!hasOpenedRef.current) {
        returnFocusRef.current =
          document.activeElement instanceof HTMLElement ? document.activeElement : null;
      }
      hasOpenedRef.current = true;
      getLenis()?.stop();

      if (reducedMotion) {
        gsap.set(root, { visibility: "visible", pointerEvents: "auto", yPercent: 0 });
        gsap.set([...links, ...meta, previewFrame], { clearProps: "all" });
      } else {
        gsap.set(root, { visibility: "visible", pointerEvents: "auto", yPercent: 100 });
        timeline
          .to(root, { yPercent: 0, duration: 0.9, ease: "expo.inOut" })
          .fromTo(
            links,
            { yPercent: 118, rotate: 2 },
            { yPercent: 0, rotate: 0, duration: 0.85, stagger: 0.065, ease: "power4.out" },
            "-=0.55",
          )
          .fromTo(
            meta,
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.55, stagger: 0.06, ease: "power2.out" },
            "-=0.6",
          )
          .fromTo(
            previewFrame,
            { autoAlpha: 0, scale: 0.94, rotate: 2 },
            { autoAlpha: 1, scale: 1, rotate: -2.5, duration: 0.9, ease: "power3.out" },
            "-=0.75",
          );
      }

      closeButtonRef.current?.focus({ preventScroll: true });
    } else if (reducedMotion) {
      gsap.set(root, { yPercent: 100, visibility: "hidden", pointerEvents: "none" });
      getLenis()?.start();
      returnFocusRef.current?.focus({ preventScroll: true });
    } else {
      timeline
        .to(root, { yPercent: -100, duration: 0.75, ease: "expo.inOut" })
        .set(root, { visibility: "hidden", pointerEvents: "none" })
        .add(() => returnFocusRef.current?.focus({ preventScroll: true }));
      getLenis()?.start();
    }

    return () => {
      timeline.kill();
    };
  }, [menuOpen, reducedMotion]);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
        return;
      }

      if (event.key !== "Tab" || !overlayRef.current) return;
      const focusable = Array.from(
        overlayRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);

      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [closeMenu, menuOpen]);

  useEffect(() => {
    return () => {
      getLenis()?.start();
    };
  }, []);

  const goFromMenu = (to: string) => {
    closeMenu();
    window.setTimeout(() => transitionTo(to), 40);
  };

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-hidden={!menuOpen}
      aria-label="Main menu"
      className="invisible fixed inset-0 z-[500] overflow-y-auto overscroll-contain bg-ink text-paper"
      data-lenis-prevent
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.055]">
        <div className="absolute inset-y-0 left-[12%] w-px bg-paper" />
        <div className="absolute inset-y-0 right-[12%] w-px bg-paper" />
        <div className="absolute inset-x-0 top-[22%] h-px bg-paper" />
        <div className="absolute inset-x-0 bottom-[22%] h-px bg-paper" />
      </div>

      <div className="relative flex min-h-svh flex-col edge pb-5 pt-4 sm:pb-8 sm:pt-6">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => goFromMenu("/")}
            className="font-sans text-[1.15rem] font-semibold uppercase leading-none tracking-[-0.06em] sm:text-[1.35rem]"
            data-menu-meta
            aria-label="NOEMA — home"
          >
            NOEMA<span className="serif ml-0.5 align-top text-[0.65rem]">®</span>
          </button>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeMenu}
            className="group flex items-center gap-3"
            aria-label="Close menu"
            data-cursor="Close"
            data-menu-meta
          >
            <span className="mono-label hidden sm:inline">Close</span>
            <span className="grid h-9 w-9 place-items-center rounded-full border border-paper/25 transition-colors duration-300 group-hover:border-signal group-hover:bg-signal group-hover:text-ink">
              <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" aria-hidden="true">
                <path d="M2 2L14 14M14 2L2 14" stroke="currentColor" strokeWidth="1.1" />
              </svg>
            </span>
          </button>
        </div>

        <div className="grid flex-1 items-center gap-10 py-8 sm:gap-12 sm:py-12 md:grid-cols-12 md:py-10">
          <nav aria-label="Main navigation" className="md:col-span-7">
            <p className="mono-label mb-5 text-paper/40 sm:mb-7" data-menu-meta>
              Navigate the studio
            </p>
            <ul>
              {navigation.map((item, index) => (
                <li key={item.label} className="border-b border-paper/15 first:border-t">
                  <button
                    type="button"
                    onClick={() => goFromMenu(item.to)}
                    onMouseEnter={() => setPreview(index)}
                    onFocus={() => setPreview(index)}
                    data-cursor={`Go ${item.label}`}
                    data-menu-link
                    aria-label={`${item.label} — ${item.note}`}
                    className="group grid w-full grid-cols-[2rem_1fr_auto] items-center gap-3 py-[clamp(0.55rem,1.8vh,1.5rem)] text-left sm:grid-cols-[3.2rem_1fr_auto]"
                  >
                    <span className="mono-label self-start pt-[0.6rem] text-paper/35 transition-colors group-hover:text-signal sm:pt-2">
                      {item.index}
                    </span>
                    <span className="display text-[clamp(2.35rem,7.2vw,7.2rem)] leading-[0.82] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 group-hover:text-signal">
                      {item.label}
                    </span>
                    <span className="grid h-8 w-8 place-items-center rounded-full border border-paper/15 transition-all duration-500 group-hover:rotate-45 group-hover:border-signal group-hover:bg-signal group-hover:text-ink sm:h-11 sm:w-11">
                      <Arrow className="h-3 w-3 sm:h-4 sm:w-4" />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden md:col-span-5 md:flex md:justify-end">
            <div className="w-full max-w-[22rem]">
              <div className="mb-3 flex items-center justify-between">
                <span className="mono-label text-paper/40" data-menu-meta>
                  {String(preview + 1).padStart(2, "0")} / 04
                </span>
                <span className="mono-label text-paper/40" data-menu-meta>
                  {navigation[preview].note}
                </span>
              </div>

              <div
                data-menu-preview
                className="relative aspect-[4/5] w-full overflow-hidden bg-[#171716]"
              >
                {navigation.map((item, index) => (
                  <img
                    key={item.label}
                    src={item.image}
                    alt={item.alt}
                    className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      preview === index
                        ? "scale-100 opacity-100"
                        : "scale-[1.04] opacity-0"
                    }`}
                  />
                ))}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <span className="mono-label text-paper/85">{navigation[preview].label}</span>
                  <span className="mono-label text-paper/55">NOEMA®</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between" data-menu-meta>
                <span className="mono-label text-paper/35">Built for the curious</span>
                <span className="h-1.5 w-1.5 rounded-full bg-signal" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-auto pt-4">
          <div className="mb-4 h-px w-full bg-paper/15 sm:mb-5" />
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-5">
            <div data-menu-meta className="flex flex-col gap-1.5">
              <span className="mono-label hidden text-paper/35 sm:inline">New business</span>
              <a
                href="mailto:hello@noema.studio"
                className="link-line w-fit font-sans text-[clamp(1.05rem,2vw,1.5rem)] tracking-[-0.035em]"
              >
                hello@noema.studio
              </a>
            </div>

            <div data-menu-meta className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="mono-label link-line text-paper/65 hover:text-paper"
              >
                Instagram
              </a>
              <a
                href="https://www.are.na/"
                target="_blank"
                rel="noreferrer"
                className="mono-label link-line text-paper/65 hover:text-paper"
              >
                Are.na
              </a>
              <a
                href="https://vimeo.com/"
                target="_blank"
                rel="noreferrer"
                className="mono-label link-line text-paper/65 hover:text-paper"
              >
                Vimeo
              </a>
              <SoundButton className="text-paper" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
