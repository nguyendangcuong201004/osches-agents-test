import type { CSSProperties, ReactNode } from "react";

interface MarqueeProps {
  items: string[];
  duration?: number;
  reverse?: boolean;
  className?: string;
  itemClassName?: string;
  separator?: ReactNode;
}

export function Marquee({
  items,
  duration = 32,
  reverse = false,
  className = "",
  itemClassName = "",
  separator = "✳",
}: MarqueeProps) {
  const style = { "--marquee-duration": `${duration}s` } as CSSProperties;

  return (
    <div className={`marquee-paused overflow-hidden ${className}`} aria-label={items.join(", ")}>
      <div className={`marquee-track ${reverse ? "marquee-reverse" : ""}`} style={style}>
        {[0, 1].map((group) => (
          <div className="flex shrink-0 items-center" aria-hidden={group === 1} key={group}>
            {items.map((item, index) => (
              <div key={`${item}-${index}`} className={`flex shrink-0 items-center ${itemClassName}`}>
                <span>{item}</span>
                <span className="mx-[clamp(1rem,2.2vw,2.5rem)] text-[0.5em] opacity-50">{separator}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
