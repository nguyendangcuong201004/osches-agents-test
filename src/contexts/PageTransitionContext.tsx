import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getLenis, scrollToTop } from "../lib/scroll";
import { useReducedMotion } from "../hooks/useMediaQuery";

interface PageTransitionContextValue {
  transitionTo: (to: string) => void;
  isTransitioning: boolean;
}

const PageTransitionContext = createContext<PageTransitionContextValue | null>(null);

export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const reducedMotion = useReducedMotion();
  const curtainRef = useRef<HTMLDivElement>(null);
  const isAnimatingRef = useRef(false);
  const previousPathRef = useRef(location.pathname);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const setTransitioning = useCallback((value: boolean) => {
    setIsTransitioning(value);
  }, []);

  useLayoutEffect(() => {
    if (curtainRef.current) {
      gsap.set(curtainRef.current, { yPercent: 100, pointerEvents: "none" });
    }
  }, []);

  useEffect(() => {
    if (previousPathRef.current !== location.pathname) {
      if (!isAnimatingRef.current) {
        scrollToTop(true);
      }
      previousPathRef.current = location.pathname;
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
  }, [location.pathname]);

  const transitionTo = useCallback(
    (to: string) => {
      if (to === location.pathname && !location.search) {
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(0, { duration: 1.4 });
        else window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      if (isAnimatingRef.current) return;

      if (reducedMotion) {
        navigate(to);
        return;
      }

      const curtain = curtainRef.current;
      if (!curtain) {
        navigate(to);
        return;
      }

      isAnimatingRef.current = true;
      setTransitioning(true);
      getLenis()?.stop();

      const word = curtain.querySelector<HTMLElement>("[data-transition-word]");
      const meta = curtain.querySelectorAll<HTMLElement>("[data-transition-meta]");
      const bar = curtain.querySelector<HTMLElement>("[data-transition-bar]");

      const timeline = gsap.timeline({
        onComplete: () => {
          isAnimatingRef.current = false;
          setTransitioning(false);
          getLenis()?.start();
          gsap.set(curtain, { yPercent: 100, pointerEvents: "none" });
          ScrollTrigger.refresh();
        },
      });

      timeline
        .set(curtain, { pointerEvents: "auto" })
        .to(curtain, { yPercent: 0, duration: 0.72, ease: "expo.inOut" })
        .fromTo(
          word,
          { yPercent: 120, rotate: 3 },
          { yPercent: 0, rotate: 0, duration: 0.7, ease: "power4.out" },
          "-=0.28",
        )
        .fromTo(
          meta,
          { autoAlpha: 0, y: 10 },
          { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.06, ease: "power2.out" },
          "<",
        )
        .fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "power2.inOut" }, "<")
        .add(() => {
          navigate(to);
          requestAnimationFrame(() => scrollToTop(true));
        }, "+=0.22")
        .to(word, { yPercent: -120, duration: 0.55, ease: "power3.in" }, "+=0.12")
        .to(meta, { autoAlpha: 0, duration: 0.25 }, "<")
        .to(curtain, { yPercent: -100, duration: 0.85, ease: "expo.inOut" }, "-=0.25");
    },
    [location.pathname, location.search, navigate, reducedMotion, setTransitioning],
  );

  return (
    <PageTransitionContext.Provider value={{ transitionTo, isTransitioning }}>
      {children}
      <div
        ref={curtainRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[700] flex translate-y-full flex-col justify-between overflow-hidden bg-paper px-[clamp(1.25rem,4.2vw,4.5rem)] py-8 text-ink"
      >
        <div className="flex items-start justify-between">
          <span data-transition-meta className="mono-label">
            NOEMA® / Studio
          </span>
          <span data-transition-meta className="mono-label text-right">
            Los Angeles
            <br />
            Berlin
          </span>
        </div>

        <div className="overflow-hidden">
          <div
            data-transition-word
            className="display-tight text-[clamp(5rem,18vw,20rem)] leading-none"
          >
            NOEMA<span className="serif text-[0.35em] align-top">®</span>
          </div>
        </div>

        <div>
          <div className="mb-5 h-px w-full origin-left overflow-hidden bg-ink/20">
            <div data-transition-bar className="h-full w-full origin-left bg-ink" />
          </div>
          <div className="flex items-end justify-between gap-6">
            <span data-transition-meta className="mono-label max-w-[16rem]">
              A creative studio for the senses
            </span>
            <span data-transition-meta className="mono-label">
              Loading next world
            </span>
          </div>
        </div>
      </div>
    </PageTransitionContext.Provider>
  );
}

export function usePageTransition() {
  const context = useContext(PageTransitionContext);
  if (!context) throw new Error("usePageTransition must be used inside PageTransitionProvider");
  return context;
}
