import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "./useMediaQuery";

gsap.registerPlugin(ScrollTrigger);

/**
 * Shared scroll choreography used by every page.
 * Content is authored in its resting state; GSAP only hides and reveals it.
 */
export function usePageMotion<T extends HTMLElement>(scope: RefObject<T | null>) {
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    if (reducedMotion || !scope.current) {
      return;
    }

    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        const delay = Number(element.dataset.revealDelay ?? 0);
        gsap.fromTo(
          element,
          { y: 34, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1,
            delay,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 90%",
              once: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((container) => {
        const children = Array.from(container.children) as HTMLElement[];
        if (!children.length) return;

        gsap.fromTo(
          children,
          { y: 28, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: container,
              start: "top 88%",
              once: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-image-reveal]").forEach((frame) => {
        const image = frame.querySelector<HTMLElement>("img");
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: frame,
            start: "top 88%",
            once: true,
          },
        });

        timeline.fromTo(
          frame,
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.35, ease: "power4.inOut" },
        );

        if (image) {
          timeline.fromTo(
            image,
            { scale: 1.16 },
            { scale: 1, duration: 1.7, ease: "power3.out" },
            0,
          );
        }
      });

      gsap.utils.toArray<HTMLElement>("[data-line-reveal]").forEach((heading) => {
        const lines = heading.querySelectorAll<HTMLElement>(".line-inner");
        if (!lines.length) return;

        gsap.fromTo(
          lines,
          { yPercent: 112, rotate: 2 },
          {
            yPercent: 0,
            rotate: 0,
            duration: 1.25,
            stagger: 0.08,
            ease: "power4.out",
            scrollTrigger: {
              trigger: heading,
              start: "top 88%",
              once: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((element) => {
        const amount = Number(element.dataset.parallax ?? 7);
        const parent = element.closest<HTMLElement>("[data-parallax-parent]") ?? element;

        gsap.fromTo(
          element,
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: "none",
            scrollTrigger: {
              trigger: parent,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });

      ScrollTrigger.refresh();
    }, scope);

    return () => context.revert();
  }, [reducedMotion, scope]);
}
