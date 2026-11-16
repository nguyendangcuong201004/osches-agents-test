import { useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import gsap from "gsap";
import { useExperience } from "../contexts/ExperienceContext";
import { useFinePointer, useReducedMotion } from "../hooks/useMediaQuery";

export function CustomCursor() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);
  const finePointer = useFinePointer();
  const reducedMotion = useReducedMotion();
  const { menuOpen } = useExperience();
  const location = useLocation();

  useLayoutEffect(() => {
    setActive(false);
    setLabel("");
  }, [menuOpen, location.pathname]);

  useLayoutEffect(() => {
    if (!finePointer || reducedMotion) return;
    document.documentElement.classList.add("has-custom-cursor");
    return () => document.documentElement.classList.remove("has-custom-cursor");
  }, [finePointer, reducedMotion]);

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper || !finePointer || reducedMotion) return;

    gsap.set(wrapper, { xPercent: -50, yPercent: -50, x: -100, y: -100 });
    const xTo = gsap.quickTo(wrapper, "x", { duration: 0.38, ease: "power3.out" });
    const yTo = gsap.quickTo(wrapper, "y", { duration: 0.38, ease: "power3.out" });

    const onMove = (event: PointerEvent) => {
      xTo(event.clientX);
      yTo(event.clientY);
      setVisible(true);

      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
      if (target) {
        setActive(true);
        setLabel(target.dataset.cursor ?? "Open");
      } else {
        setActive(false);
        setLabel("");
      }
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);
    const resetActive = () => {
      setActive(false);
      setLabel("");
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", resetActive, { passive: true });
    window.addEventListener("scroll", resetActive, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", resetActive);
      window.removeEventListener("scroll", resetActive);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
      gsap.killTweensOf(wrapper);
    };
  }, [finePointer, reducedMotion]);

  if (!finePointer || reducedMotion) return null;

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[900] hidden md:block ${visible ? "" : "opacity-0"}`}
    >
      <div className={`custom-cursor ${active ? "is-active" : ""}`}>
        <span className="custom-cursor__label">{label}</span>
        <span className="custom-cursor__dot" />
      </div>
    </div>
  );
}
