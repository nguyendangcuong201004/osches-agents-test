import { useSound } from "../contexts/SoundContext";

export function SoundButton({ className = "" }: { className?: string }) {
  const { soundOn, toggleSound, supported } = useSound();

  if (!supported) return null;

  return (
    <button
      type="button"
      onClick={toggleSound}
      aria-pressed={soundOn}
      aria-label={soundOn ? "Turn ambient sound off" : "Turn ambient sound on"}
      data-cursor={soundOn ? "Mute" : "Listen"}
      className={`group flex items-center gap-2.5 ${className}`}
    >
      <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
        {[0, 1, 2, 3].map((bar) => (
          <span
            key={bar}
            className={`sound-bar ${soundOn ? "is-playing" : ""}`}
            style={{
              height: `${[45, 100, 70, 30][bar]}%`,
              animationDelay: `${bar * 0.12}s`,
            }}
          />
        ))}
      </span>
      <span className="mono-label hidden lg:inline">Sound {soundOn ? "on" : "off"}</span>
    </button>
  );
}
