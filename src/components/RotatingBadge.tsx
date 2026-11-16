import type { ReactNode } from "react";

interface RotatingBadgeProps {
  text: string;
  children?: ReactNode;
  className?: string;
  id?: string;
}

export function RotatingBadge({ text, children, className = "", id = "badge-path" }: RotatingBadgeProps) {
  return (
    <div className={`grid place-items-center ${className}`} aria-hidden="true">
      <svg viewBox="0 0 120 120" className="rotate-slow h-full w-full">
        <defs>
          <path id={id} d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" fill="none" />
        </defs>
        <text className="fill-current font-mono text-[8px] uppercase tracking-[0.16em]">
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 grid place-items-center">{children}</div>
    </div>
  );
}
