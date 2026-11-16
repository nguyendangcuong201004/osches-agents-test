interface ArrowProps {
  className?: string;
  direction?: "up-right" | "right" | "down" | "up" | "down-left";
}

export function Arrow({ className = "", direction = "up-right" }: ArrowProps) {
  const rotation = {
    "up-right": 0,
    right: 45,
    down: 135,
    up: -45,
    "down-left": 180,
  }[direction];

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      <path d="M5 19L19 5" stroke="currentColor" strokeWidth="1.25" />
      <path d="M8 5H19V16" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

export function Asterisk({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path d="M12 2V22" stroke="currentColor" strokeWidth="1" />
      <path d="M3.34 7L20.66 17" stroke="currentColor" strokeWidth="1" />
      <path d="M20.66 7L3.34 17" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function Marker({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <circle cx="8" cy="8" r="3" fill="currentColor" />
      <circle cx="8" cy="8" r="7.5" stroke="currentColor" strokeOpacity="0.35" />
    </svg>
  );
}
