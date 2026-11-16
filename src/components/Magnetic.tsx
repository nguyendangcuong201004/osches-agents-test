import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useFinePointer, useReducedMotion } from "../hooks/useMediaQuery";

interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export function Magnetic({ children, className = "", strength = 0.28 }: MagneticProps) {
  const elementRef = useRef<HTMLSpanElement>(null);
  const finePointer = useFinePointer();
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const element = elementRef.current;
    if (!element || !finePointer || reducedMotion) return;

    const xTo = gsap.quickTo(element, "x", { duration: 0.65, ease: "power3.out" });
    const yTo = gsap.quickTo(element, "y", { duration: 0.65, ease: "power3.out" });

    const onMove = (event: MouseEvent) => {
      const bounds = element.getBoundingClientRect();
      const x = event.clientX - (bounds.left + bounds.width / 2);
      const y = event.clientY - (bounds.top + bounds.height / 2);
      xTo(x * strength);
      yTo(y * strength);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    element.addEventListener("mousemove", onMove);
    element.addEventListener("mouseleave", onLeave);

    return () => {
      element.removeEventListener("mousemove", onMove);
      element.removeEventListener("mouseleave", onLeave);
      gsap.killTweensOf(element);
    };
  }, [finePointer, reducedMotion, strength]);

  return (
    <span ref={elementRef} className={`magnetic ${className}`}>
      {children}
    </span>
  );
}
