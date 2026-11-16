import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useExperience } from "../contexts/ExperienceContext";
import { useReducedMotion } from "../hooks/useMediaQuery";
import { getLenis } from "../lib/scroll";

const INTRO_KEY = "noema-intro-seen";

function introAlreadySeen() {
  try {
    return sessionStorage.getItem(INTRO_KEY) === "true";
  } catch {
    return false;
  }
}

export function Preloader() {
  const { setReady } = useExperience();
  const reducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    return !introAlreadySeen();
  });
  const finishedRef = useRef(false);

  useEffect(() => {
    if (!visible) return;

    const html = document.documentElement;
    const previousOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    getLenis()?.stop();

    return () => {
      html.style.overflow = previousOverflow;
      getLenis()?.start();
    };
  }, [visible]);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;

    try {
      sessionStorage.setItem(INTRO_KEY, "true");
    } catch {
      /* Storage can be unavailable in private browsing. */
    }

    setReady(true);
    setVisible(false);
    getLenis()?.start();
  }, [setReady]);

  const skip = () => {
    timelineRef.current?.kill();
    const root = rootRef.current;
    if (root) {
      gsap.to(root, {
        autoAlpha: 0,
        duration: 0.35,
        ease: "power2.out",
        onComplete: finish,
      });
    } else {
      finish();
    }
  };

  useLayoutEffect(() => {
    if (!visible) {
      setReady(true);
      return;
    }

    if (reducedMotion) {
      finish();
      return;
    }

    getLenis()?.stop();
    const root = rootRef.current;
    if (!root) return;

    let cancelled = false;
    let timeline: gsap.core.Timeline | null = null;

    const start = () => {
      if (cancelled) return;

      const wordLines = root.querySelectorAll<HTMLElement>("[data-intro-line] .line-inner");
      const meta = root.querySelectorAll<HTMLElement>("[data-intro-meta]");
      const progressBar = root.querySelector<HTMLElement>("[data-intro-progress]");
      const counter = { value: 0 };

      gsap.set(wordLines, { yPercent: 118, rotate: 3 });
      gsap.set(meta, { autoAlpha: 0, y: 12 });
      gsap.set(progressBar, { scaleX: 0, transformOrigin: "left center" });

      timeline = gsap.timeline({
        onComplete: finish,
      });
      timelineRef.current = timeline;

      timeline
        .to(wordLines, {
          yPercent: 0,
          rotate: 0,
          duration: 0.8,
          stagger: 0.06,
          ease: "power4.out",
        })
        .to(
          meta,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.05,
            ease: "power2.out",
          },
          "-=0.5",
        )
        .to(
          counter,
          {
            value: 100,
            duration: 1.05,
            ease: "power2.inOut",
            onUpdate: () => {
              if (counterRef.current) {
                counterRef.current.textContent = String(Math.round(counter.value)).padStart(3, "0");
              }
            },
          },
          "-=0.15",
        )
        .to(progressBar, { scaleX: 1, duration: 1.05, ease: "power2.inOut" }, "<")
        .to(
          root.querySelectorAll<HTMLElement>("[data-intro-ui]"),
          { autoAlpha: 0, y: -14, duration: 0.3, stagger: 0.03, ease: "power2.in" },
          "+=0.1",
        )
        .to(
          root.querySelector("[data-intro-content]"),
          { yPercent: -7, duration: 0.4, ease: "power2.in" },
          "<",
        )
        .add(() => setReady(true))
        .to(
          root,
          {
            clipPath: "inset(0% 0% 100% 0%)",
            duration: 0.9,
            ease: "expo.inOut",
          },
          "-=0.2",
        );
    };

    const fontTimeout = new Promise<void>((resolve) => {
      window.setTimeout(resolve, 450);
    });

    Promise.race([document.fonts.ready, fontTimeout]).then(start);

    return () => {
      cancelled = true;
      timeline?.kill();
      getLenis()?.start();
    };
  }, [finish, reducedMotion, setReady, visible]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[800] overflow-hidden bg-paper text-ink"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      role="status"
      aria-live="polite"
      aria-label="Loading NOEMA studio"
    >
      <div
        data-intro-content
        className="flex h-full flex-col justify-between edge pb-6 pt-6 sm:pb-8 sm:pt-8"
      >
        <div className="flex items-start justify-between">
          <div data-intro-meta className="mono-label">
            NOEMA®
            <span className="ml-4 hidden text-ink/50 sm:inline">Independent creative studio</span>
          </div>
          <button
            type="button"
            onClick={skip}
            className="mono-label pointer-events-auto relative z-10 hidden text-ink/55 transition-colors hover:text-ink sm:block"
            data-cursor="Skip"
          >
            Skip intro
          </button>
        </div>

        <div className="flex flex-1 items-center">
          <div className="w-full">
            <div
              data-intro-line
              className="display-tight text-[clamp(5rem,20vw,21rem)] leading-[0.73]"
            >
              <span className="line-mask">
                <span className="line-inner">
                  NOEMA<span className="serif align-top text-[0.26em]">®</span>
                </span>
              </span>
            </div>
            <div className="mt-8 flex items-end justify-between gap-6 sm:mt-12">
              <p data-intro-meta className="mono-label max-w-[13rem] text-ink/55 sm:max-w-none">
                A creative studio
                <br />
                for the senses.
              </p>
              <p data-intro-meta className="mono-label hidden max-w-[14rem] text-right text-ink/55 md:block">
                Creative direction, design
                <br />
                and technology in motion.
              </p>
            </div>
          </div>
        </div>

        <div>
          <div className="h-px w-full bg-ink/15">
            <div data-intro-progress className="h-full w-full origin-left bg-ink" />
          </div>
          <div className="mt-4 flex items-end justify-between gap-5 sm:mt-5">
            <div data-intro-meta className="mono-label text-ink/55">
              Los Angeles — Berlin
              <span className="ml-4 inline-flex items-center gap-1.5 text-ink">
                <span className="h-1 w-1 rounded-full bg-ember" />
                Loading now
              </span>
            </div>
            <div data-intro-ui className="font-mono text-[clamp(1.8rem,3vw,3.2rem)] leading-none tracking-[-0.08em]">
              <span ref={counterRef}>000</span>
              <span className="ml-1 text-[0.28em] tracking-normal text-ink/40">%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
