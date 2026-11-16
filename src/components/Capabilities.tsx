import { useState } from "react";

const capabilities = [
  {
    title: "Strategy & Narrative",
    description:
      "We start with the uncomfortable question. What are you really trying to make people feel? From there, we find the story, the structure and the sharpest possible way in.",
    tags: ["Positioning", "Research", "Naming", "Narrative"],
  },
  {
    title: "Experience Design",
    description:
      "Digital spaces should have rhythm, tension and release. We design every interaction as part of one continuous experience — from the first frame to the last scroll.",
    tags: ["UX / UI", "Art Direction", "Design Systems", "Prototyping"],
  },
  {
    title: "Creative Technology",
    description:
      "The interesting work lives where design meets engineering. We build real-time 3D, generative systems and performance-first experiences that feel impossible in a browser.",
    tags: ["WebGL", "Creative Coding", "Frontend", "Installations"],
  },
  {
    title: "Motion & Sound",
    description:
      "Nothing in the physical world is static. We use movement and sound to give digital work a pulse — deliberate, tactile and never decoration for its own sake.",
    tags: ["Motion Systems", "3D Animation", "Sound Design", "Film"],
  },
  {
    title: "Identity in Motion",
    description:
      "A brand is not a logo. It is a behaviour. We create elastic identity systems that can move, respond and evolve without losing their centre of gravity.",
    tags: ["Brand Identity", "Type Design", "Campaigns", "Guidelines"],
  },
];

export function Capabilities() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="border-b border-line-light">
      {capabilities.map((capability, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={capability.title} className="border-t border-line-light">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
              aria-controls={`capability-${index}`}
              data-cursor={isOpen ? "Close" : "Explore"}
              className="group flex w-full items-center gap-4 py-[clamp(1.1rem,2.3vw,1.9rem)] text-left sm:gap-8"
            >
              <span className="mono-label w-7 shrink-0 pt-1 text-ink/40">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span
                className={`display flex-1 text-[clamp(1.65rem,4vw,4.25rem)] transition-all duration-500 ${
                  isOpen ? "translate-x-1" : "group-hover:translate-x-2"
                }`}
              >
                {capability.title}
              </span>
              <span
                className={`relative grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-500 sm:h-10 sm:w-10 ${
                  isOpen
                    ? "border-ink bg-ink text-paper"
                    : "border-ink/25 text-ink group-hover:border-ink"
                }`}
                aria-hidden="true"
              >
                <span className="absolute h-px w-3 bg-current" />
                <span
                  className={`absolute h-3 w-px bg-current transition-transform duration-500 ${
                    isOpen ? "scale-y-0" : "scale-y-100"
                  }`}
                />
              </span>
            </button>

            <div
              id={`capability-${index}`}
              className={`accordion-panel ${isOpen ? "is-open" : ""}`}
            >
              <div className="overflow-hidden">
                <div className="grid gap-6 pb-8 pl-11 sm:grid-cols-[1.25fr_0.75fr] sm:gap-12 sm:pl-[3.6rem] sm:pb-10">
                  <p className="max-w-2xl text-[clamp(0.95rem,1.2vw,1.1rem)] leading-[1.55] text-ink/65">
                    {capability.description}
                  </p>
                  <div className="flex flex-wrap content-start gap-2">
                    {capability.tags.map((tag) => (
                      <span
                        key={tag}
                        className="mono-small rounded-full border border-ink/20 px-3 py-1.5 text-ink/55"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
